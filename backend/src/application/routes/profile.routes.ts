import { Router, IRouter } from 'express';
import { createProfile, getMyProfile, getById, updateProfile } from '../controllers/profile';
import { authMiddleware } from '../middlewares/authMiddleware';
import { validateUUIDParam } from '../middlewares';

const router: IRouter = Router();

// Rutas protegidas
router.post('/', authMiddleware, createProfile);
router.get('/me', authMiddleware, getMyProfile);
router.put('/:id', authMiddleware, validateUUIDParam(), updateProfile);

// Rutas públicas
router.get('/:id', validateUUIDParam(), getById);

export default router;
