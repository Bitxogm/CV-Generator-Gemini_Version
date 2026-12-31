import { Router, IRouter } from 'express';
import {
  createCV,
  getMyCVs,
  getById,
  updateCV,
  deleteCV,
  adaptToJobOffer,
  generateSuggestions,
  generateCoverLetter,
} from '../controllers/cv';
import { authMiddleware } from '../middlewares/authMiddleware';
import { strictLimiter, validateUUIDParam } from '../middlewares';

const router: IRouter = Router();

router.use(authMiddleware);

// CRUD
router.post('/', createCV);
router.get('/', getMyCVs);
router.get('/:id', validateUUIDParam(), getById);
router.put('/:id', validateUUIDParam(), updateCV);
router.delete('/:id', validateUUIDParam(), deleteCV);

// Operaciones IA
router.post('/:id/adapt', validateUUIDParam(), strictLimiter, adaptToJobOffer);
router.post('/:id/suggestions', validateUUIDParam(), strictLimiter, generateSuggestions);
router.post('/:id/cover-letter', validateUUIDParam(), strictLimiter, generateCoverLetter);

export default router;
