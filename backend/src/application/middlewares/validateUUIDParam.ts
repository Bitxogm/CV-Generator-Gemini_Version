import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

const uuidSchema = z.string().uuid({
  message: 'El parámetro ID debe ser un UUID válido'
});

/**
 * Middleware que valida que un parámetro de ruta sea un UUID v4 válido.
 * Rechaza la petición con un 400 Bad Request si el formato es incorrecto,
 * evitando que datos malformados lleguen al controlador o a la base de datos.
 *
 * @param paramName - Nombre del parámetro de ruta a validar (por defecto: 'id')
 */
export const validateUUIDParam = (paramName: string = 'id') => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = uuidSchema.safeParse(req.params[paramName]);

    if (!result.success) {
      res.status(400).json({
        success: false,
        error: {
          statusCode: 400,
          message: `Parámetro '${paramName}' inválido: se esperaba un UUID válido.`,
        },
      });
      return;
    }

    next();
  };
};
