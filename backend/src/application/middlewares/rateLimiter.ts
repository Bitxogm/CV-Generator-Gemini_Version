import rateLimit from 'express-rate-limit';

const isDevelopment = process.env.NODE_ENV === 'development';

// Política Estricta: Auth y Generación por IA (máx 5 peticiones cada 15 mins en producción, 100 en desarrollo)
export const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: isDevelopment ? 100 : 5,
  standardHeaders: true, // Retorna info del límite en cabeceras `RateLimit-*`
  legacyHeaders: false, // Desactiva cabeceras antiguas `X-RateLimit-*`
  message: {
    status: 429,
    error: 'Too Many Requests',
    message: 'Límite de peticiones excedido para operaciones críticas. Por favor, intente de nuevo en 15 minutos.'
  },
  // No se necesita keyGenerator personalizado: con 'trust proxy' configurado en Express,
  // la librería usa req.ip de forma nativa, incluyendo soporte seguro para IPv6.
});

// Política General: Para el resto de los endpoints (máx 100 peticiones cada 15 mins en producción, 1000 en desarrollo)
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: isDevelopment ? 1000 : 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 429,
    error: 'Too Many Requests',
    message: 'Has realizado demasiadas solicitudes. Por favor, intente de nuevo en 15 minutos.'
  },
  // No se necesita keyGenerator personalizado: con 'trust proxy' configurado en Express,
  // la librería usa req.ip de forma nativa, incluyendo soporte seguro para IPv6.
});
