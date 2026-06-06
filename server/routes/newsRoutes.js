import express from 'express';
import { getNews, createNews, updateNews, deleteNews } from '../controllers/newsController.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { newsSchema } from '../utils/validations.js';

const router = express.Router();

router.route('/')
  .get(getNews)
  .post(protect, validateRequest(newsSchema), createNews);

router.route('/:id')
  .put(protect, validateRequest(newsSchema), updateNews)
  .delete(protect, deleteNews);

export default router;
