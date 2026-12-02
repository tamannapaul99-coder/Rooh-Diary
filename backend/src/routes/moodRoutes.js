import { Router } from 'express';
import { getMoodTapestry, logTodayMood } from '../controllers/moodController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);
router.get('/tapestry', getMoodTapestry);
router.post('/', logTodayMood);

export default router;
