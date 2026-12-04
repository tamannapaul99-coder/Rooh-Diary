import { Router } from 'express';
import {
  createLetter,
  deleteLetter,
  exportArchive,
  listComforts,
  listLetters,
  listSavedPrompts,
  removeComfort,
  toggleComfortGratitude,
  toggleHoldComfort,
  toggleSavedPrompt,
  updateLetter,
} from '../controllers/reflectionController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);

router.get('/prompts/saved', listSavedPrompts);
router.post('/prompts/saved', toggleSavedPrompt);

router.get('/comforts', listComforts);
router.post('/comforts', toggleHoldComfort);
router.patch('/comforts/:id/gratitude', toggleComfortGratitude);
router.delete('/comforts/:id', removeComfort);

router.get('/letters', listLetters);
router.post('/letters', createLetter);
router.put('/letters/:id', updateLetter);
router.delete('/letters/:id', deleteLetter);

router.get('/archive/export', exportArchive);

export default router;
