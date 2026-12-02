import { Router } from 'express';
import {
  createEntry,
  deleteEntry,
  getEntry,
  listEntries,
  toggleBookmark,
  updateEntry,
} from '../controllers/entryController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);
router.get('/', listEntries);
router.get('/:id', getEntry);
router.post('/', createEntry);
router.put('/:id', updateEntry);
router.patch('/:id/bookmark', toggleBookmark);
router.delete('/:id', deleteEntry);

export default router;
