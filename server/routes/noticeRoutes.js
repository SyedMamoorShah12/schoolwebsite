import express from 'express';
import { getNotices, createNotice, updateNotice, deleteNotice } from '../controllers/noticeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getNotices)
  .post(protect, createNotice);

router.route('/:id')
  .put(protect, updateNotice)
  .delete(protect, deleteNotice);

export default router;
