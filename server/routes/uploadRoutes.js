import express from 'express';
import { upload } from '../config/multerConfig.js';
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

  // Construct the URL to point to the statically served /uploads folder
  const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

  res.status(200).json({
    message: 'Image uploaded successfully',
    url: url,
  });
});

export default router;
