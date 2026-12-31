import { Router, IRouter } from 'express';
import { signup, signin, requestPasswordReset, resetPassword, deleteAccount } from '../controllers/auth';
import { authMiddleware } from '../middlewares/authMiddleware';
import { strictLimiter } from '../middlewares';

const router: IRouter = Router();

router.post('/signup', strictLimiter, signup);
router.post('/signin', strictLimiter, signin);
router.post('/request-reset', strictLimiter, requestPasswordReset);
router.post('/reset-password', strictLimiter, resetPassword);
router.delete('/account', authMiddleware, deleteAccount);

export default router;
