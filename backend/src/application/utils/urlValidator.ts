import { promises as dnsPromises } from 'dns';
import net from 'net';

/**
 * Comprueba si una dirección IP pertenece a un rango privado, de bucle de retorno (loopback) o reservado.
 */
function isPrivateIp(ip: string): boolean {
  // Validación para IPv4
  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);
    
    // Loopback: 127.0.0.0/8 (127.0.0.1 - 127.255.255.255)
    if (parts[0] === 127) return true;
    
    // Redes Privadas (RFC 1918): 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16
    if (parts[0] === 10) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    
    // Link-local: 169.254.0.0/16 (ej. metadatos de AWS/GCP)
    if (parts[0] === 169 && parts[1] === 254) return true;
    
    // Dirección no especificada: 0.0.0.0
    if (parts[0] === 0) return true;
    
    return false;
  }
  
  // Validación para IPv6
  if (net.isIPv6(ip)) {
    const normalized = ip.toLowerCase();
    
    // Loopback (::1) o No especificada (::)
    if (
      normalized === '::1' || 
      normalized === '::' || 
      normalized === '0:0:0:0:0:0:0:1' || 
      normalized === '0:0:0:0:0:0:0:0'
    ) {
      return true;
    }
    
    // Direcciones locales únicas (fc00::/7) e IPs locales de enlace (fe80::/10)
    if (normalized.startsWith('fc00') || normalized.startsWith('fd00') || normalized.startsWith('fe80')) {
      return true;
    }
    
    // IPv4 mapeada a IPv6 (ej. ::ffff:127.0.0.1)
    if (normalized.startsWith('::ffff:')) {
      const ipv4Part = ip.substring(7);
      return isPrivateIp(ipv4Part);
    }
  }
  
  return false;
}

/**
 * Valida que una URL sea segura para realizar peticiones desde el servidor.
 * Lanza un error si detecta riesgos de SSRF.
 */
export async function validateSafeUrl(urlStr: string): Promise<string> {
  let parsed: URL;
  try {
    parsed = new URL(urlStr);
  } catch {
    throw new Error('URL inválida');
  }
  
  // 1. Validar protocolo de manera estricta
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Solo se permiten protocolos HTTP y HTTPS');
  }
  
  const hostname = parsed.hostname;
  
  // 2. Bloquear cadenas de host locales comunes de forma rápida
  if (hostname === 'localhost' || hostname === 'localhost.localdomain') {
    throw new Error('La URL apunta a un recurso local no permitido');
  }
  
  // 3. Si el host ya es una IP directa, verificarla directamente
  if (net.isIP(hostname)) {
    if (isPrivateIp(hostname)) {
      throw new Error('La URL apunta a una IP privada o reservada');
    }
    return urlStr;
  }
  
  // 4. Resolver DNS para verificar la IP detrás de los dominios (mitigación DNS Rebinding)
  try {
    const lookupResult = await dnsPromises.lookup(hostname, { all: true });
    for (const entry of lookupResult) {
      if (isPrivateIp(entry.address)) {
        throw new Error('La URL apunta a una IP privada o reservada');
      }
    }
  } catch (error) {
    if (error instanceof Error && error.message.includes('La URL apunta a una IP')) {
      throw error;
    }
    throw new Error('No se pudo resolver la dirección del servidor de destino');
  }
  
  return urlStr;
}
