import { Router } from 'express';
import {
  deleteAccount,
  getMe,
  login,
  register,
  startDemoSession,
  updateProfile,
  verifyPasscode,
} from '../controllers/authController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/session', startDemoSession);
router.post('/register', register);
router.post('/login', login);
router.get('/me', requireAuth, getMe);
router.patch('/profile', requireAuth, updateProfile);
router.post('/verify-passcode', requireAuth, verifyPasscode);
router.delete('/account', requireAuth, deleteAccount);

export default router;
