import { Router } from 'express';
import {
  createWhisper,
  listWhispers,
  toggleWarmth,
} from '../controllers/whisperController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);
router.get('/', listWhispers);
router.post('/', createWhisper);
router.post('/:id/warmth', toggleWarmth);

export default router;
