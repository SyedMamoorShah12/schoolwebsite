import asyncHandler from 'express-async-handler';
import News from '../models/News.js';
import { AppError } from '../middleware/errorMiddleware.js';

// @desc    Get all news
// @route   GET /api/news
// @access  Public
const getNews = asyncHandler(async (req, res) => {
  const news = await News.find({}).sort({ date: -1 });
  res.status(200).json(news);
});

// @desc    Create news
// @route   POST /api/news
// @access  Private
const createNews = asyncHandler(async (req, res) => {
  const { title, description, image, category, date } = req.body;

  const newsItem = new News({
    title, description, image, category, date
  });

  const createdNews = await newsItem.save();
  res.status(201).json(createdNews);
});

// @desc    Update news
// @route   PUT /api/news/:id
// @access  Private
const updateNews = asyncHandler(async (req, res, next) => {
  const { title, description, image, category, date } = req.body;
  const newsItem = await News.findById(req.params.id);

  if (newsItem) {
    newsItem.title = title || newsItem.title;
    newsItem.description = description || newsItem.description;
    newsItem.image = image || newsItem.image;
    newsItem.category = category || newsItem.category;
    newsItem.date = date || newsItem.date;

    const updatedNews = await newsItem.save();
    res.status(200).json(updatedNews);
  } else {
    next(new AppError('News not found', 404));
  }
});

// @desc    Delete news
// @route   DELETE /api/news/:id
// @access  Private
const deleteNews = asyncHandler(async (req, res, next) => {
  const newsItem = await News.findById(req.params.id);

  if (newsItem) {
    await newsItem.deleteOne();
    res.status(200).json({ message: 'News removed' });
  } else {
    next(new AppError('News not found', 404));
  }
});

export { getNews, createNews, updateNews, deleteNews };
