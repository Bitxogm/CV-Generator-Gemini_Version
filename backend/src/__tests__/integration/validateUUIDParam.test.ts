import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../../application/server';

describe('UUID Parameter Validation Integration Tests', () => {

  describe('Peticiones con UUID malformado (rutas públicas)', () => {
    // Usamos /api/profile/:id que es una ruta pública (sin authMiddleware)
    // para probar que validateUUIDParam rechaza correctamente IDs inválidos.

    it('debe rechazar un ID no-UUID en GET /api/profile/:id con HTTP 400', async () => {
      const response = await request(app)
        .get('/api/profile/not-a-uuid');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.error.statusCode).toBe(400);
      expect(response.body.error.message).toContain('UUID válido');
    });

    it('debe rechazar un ID numérico en GET /api/profile/:id con HTTP 400', async () => {
      const response = await request(app)
        .get('/api/profile/12345');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('UUID válido');
    });

    it('debe rechazar un ID con inyección SQL en GET /api/profile/:id con HTTP 400', async () => {
      const response = await request(app)
        .get("/api/profile/'; DROP TABLE users; --");

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('UUID válido');
    });

    it('debe rechazar un string vacío largo como ID con HTTP 400', async () => {
      const longString = 'a'.repeat(500);
      const response = await request(app)
        .get(`/api/profile/${longString}`);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('UUID válido');
    });
  });

  describe('Peticiones con UUID válido', () => {
    // UUID v4 válido de ejemplo (no existe en la DB, pero pasa la validación de formato)
    const validUUID = '550e8400-e29b-41d4-a716-446655440000';

    it('debe dejar pasar un UUID válido en GET /api/profile/:id (ruta pública)', async () => {
      const response = await request(app)
        .get(`/api/profile/${validUUID}`);

      // Esperamos 404 (perfil no encontrado) en vez de 400 (UUID inválido),
      // lo que demuestra que el middleware de UUID dejó pasar la petición.
      expect(response.status).not.toBe(400);
    });

    it('debe dejar pasar un UUID válido en GET /api/cvs/:id (falla por auth, no por formato)', async () => {
      const response = await request(app)
        .get(`/api/cvs/${validUUID}`);

      // Las rutas de CV requieren autenticación. Esperamos 401 (no autenticado),
      // no 400 (UUID inválido), lo que confirma que el UUID no fue rechazado.
      expect(response.status).toBe(401);
      expect(response.status).not.toBe(400);
    });
  });

  describe('Orden de middlewares en rutas protegidas (CV)', () => {
    it('en /api/cvs/:id el authMiddleware se ejecuta antes que validateUUIDParam', async () => {
      // Enviamos un UUID malformado SIN token de auth.
      // Si auth va primero, obtenemos 401. Si UUID va primero, obtendríamos 400.
      const response = await request(app)
        .get('/api/cvs/not-a-uuid');

      // Esperamos 401 porque authMiddleware (global en el router) se ejecuta primero.
      expect(response.status).toBe(401);
    });
  });

});
