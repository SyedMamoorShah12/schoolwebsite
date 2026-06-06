import express from 'express';
import { getGallery, uploadGalleryImage, deleteGalleryImage } from '../controllers/galleryController.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { gallerySchema } from '../utils/validations.js';

const router = express.Router();

router.route('/')
  .get(getGallery)
  .post(protect, validateRequest(gallerySchema), uploadGalleryImage);

router.route('/:id')
  .delete(protect, deleteGalleryImage);

export default router;
