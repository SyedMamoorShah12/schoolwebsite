import express from 'express';
import { upload } from '../config/cloudinary.js';
import { protect } from '../middleware/auth.js';
import { AppError } from '../middleware/errorMiddleware.js';

const router = express.Router();

// @desc    Upload single image
// @route   POST /api/upload
// @access  Private
router.post('/', protect, upload.single('image'), (req, res, next) => {
  if (!req.file) {
    return next(new AppError('Please provide an image', 400));
  }

  // With Cloudinary, the secure URL is available in req.file.path
  res.status(200).json({
    message: 'Image uploaded successfully',
    url: req.file.path,
  });
});

export default router;
