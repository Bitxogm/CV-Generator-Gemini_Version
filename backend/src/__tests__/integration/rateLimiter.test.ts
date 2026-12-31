// Forzar el entorno como 'production' al inicio de la carga del módulo
// para asegurar que se utilicen los límites estrictos (máx 5) en lugar de los de desarrollo.
process.env.NODE_ENV = 'production';

import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../../application/server';

describe('Rate Limiting Integration Tests', () => {

  describe('General Rate Limiter', () => {
    it('debe permitir el flujo normal de peticiones sin ser bloqueado por el límite general', async () => {
      // Hacemos 3 peticiones consecutivas a un endpoint que no tiene strictLimiter (ej. /api/jobs/extract-from-url)
      // Como no estamos autenticados, esperamos un código 401 (Unauthorized) de authMiddleware,
      // pero NO un 429 (Too Many Requests), lo que demuestra que el flujo normal pasa.
      for (let i = 0; i < 3; i++) {
        const response = await request(app)
          .post('/api/jobs/extract-from-url')
          .send({});

        expect(response.status).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.status).not.toBe(429);
      }
    });
  });

  describe('Strict Rate Limiter (Auth & IA)', () => {
    it('debe bloquear el tráfico a la 6ª petición consecutiva en endpoints críticos', async () => {
      const endpoint = '/api/auth/signin';

      // Las primeras 5 peticiones deben devolver 400 (Bad Request) debido a la falta de datos (cuerpo vacío)
      // pero pasarán a través del rate limiter con éxito.
      for (let i = 0; i < 5; i++) {
        const response = await request(app)
          .post(endpoint)
          .send({});

        expect(response.status).toBe(400); // Faltan email y password
        expect(response.body.success).toBe(false);
        expect(response.status).not.toBe(429);
      }

      // La 6ª petición debe ser interceptada por el strictLimiter y devolver un 429 con nuestro mensaje
      const blockedResponse = await request(app)
        .post(endpoint)
        .send({});

      expect(blockedResponse.status).toBe(429);
      expect(blockedResponse.body).toEqual({
        status: 429,
        error: 'Too Many Requests',
        message: 'Límite de peticiones excedido para operaciones críticas. Por favor, intente de nuevo en 15 minutos.'
      });
    });
  });

});
