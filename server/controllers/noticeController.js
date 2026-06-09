import asyncHandler from 'express-async-handler';
import Notice from '../models/Notice.js';
import { AppError } from '../middleware/errorMiddleware.js';

// @desc    Get all active notices (public)
// @route   GET /api/notices
const getNotices = asyncHandler(async (req, res) => {
  const notices = await Notice.find({}).sort({ date: -1 });
  res.status(200).json(notices);
});

// @desc    Create a notice
// @route   POST /api/notices
// @access  Private
const createNotice = asyncHandler(async (req, res) => {
  const { title, content, category, date, isActive } = req.body;
  const notice = await Notice.create({ title, content, category, date, isActive });
  res.status(201).json(notice);
});

// @desc    Update a notice
// @route   PUT /api/notices/:id
// @access  Private
const updateNotice = asyncHandler(async (req, res, next) => {
  const notice = await Notice.findById(req.params.id);
  if (!notice) return next(new AppError('Notice not found', 404));
  const { title, content, category, date, isActive } = req.body;
  notice.title = title ?? notice.title;
  notice.content = content ?? notice.content;
  notice.category = category ?? notice.category;
  notice.date = date ?? notice.date;
  notice.isActive = isActive ?? notice.isActive;
  const updated = await notice.save();
  res.status(200).json(updated);
});

// @desc    Delete a notice
// @route   DELETE /api/notices/:id
// @access  Private
const deleteNotice = asyncHandler(async (req, res, next) => {
  const notice = await Notice.findById(req.params.id);
  if (!notice) return next(new AppError('Notice not found', 404));
  await notice.deleteOne();
  res.status(200).json({ message: 'Notice removed' });
});

export { getNotices, createNotice, updateNotice, deleteNotice };
