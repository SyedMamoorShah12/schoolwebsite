import asyncHandler from 'express-async-handler';
import Gallery from '../models/Gallery.js';
import { AppError } from '../middleware/errorMiddleware.js';

// @desc    Get gallery images
// @route   GET /api/gallery
// @access  Public
const getGallery = asyncHandler(async (req, res) => {
  const images = await Gallery.find({});
  res.status(200).json(images);
});

// @desc    Upload gallery image
// @route   POST /api/gallery
// @access  Private
const uploadGalleryImage = asyncHandler(async (req, res) => {
  const { title, image, category } = req.body;

  const galleryItem = new Gallery({
    title, image, category
  });

  const createdItem = await galleryItem.save();
  res.status(201).json(createdItem);
});

// @desc    Delete gallery image
// @route   DELETE /api/gallery/:id
// @access  Private
const deleteGalleryImage = asyncHandler(async (req, res, next) => {
  const item = await Gallery.findById(req.params.id);

  if (item) {
    await item.deleteOne();
    res.status(200).json({ message: 'Gallery item removed' });
  } else {
    next(new AppError('Gallery item not found', 404));
  }
});

export { getGallery, uploadGalleryImage, deleteGalleryImage };
