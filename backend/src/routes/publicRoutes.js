import { Router } from 'express';
import {
  getBlogArticle,
  listBlogArticles,
  listPrompts,
  submitContactMessage,
  subscribeNewsletter,
} from '../controllers/publicController.js';

const router = Router();

router.get('/blog', listBlogArticles);
router.get('/blog/:slug', getBlogArticle);
router.get('/prompts', listPrompts);
router.post('/newsletter', subscribeNewsletter);
router.post('/contact', submitContactMessage);

export default router;
