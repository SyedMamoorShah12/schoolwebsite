import asyncHandler from 'express-async-handler';
import Principal from '../models/Principal.js';
import { AppError } from '../middleware/errorMiddleware.js';

// @desc    Get principal message
// @route   GET /api/principal
const getPrincipal = asyncHandler(async (req, res) => {
  const principal = await Principal.findOne({});
  res.status(200).json(principal || null);
});

// @desc    Create or update principal message (upsert)
// @route   POST /api/principal
// @access  Private
const upsertPrincipal = asyncHandler(async (req, res) => {
  const { name, title, message, image, qualifications } = req.body;
  const existing = await Principal.findOne({});
  if (existing) {
    existing.name = name ?? existing.name;
    existing.title = title ?? existing.title;
    existing.message = message ?? existing.message;
    existing.image = image ?? existing.image;
    existing.qualifications = qualifications ?? existing.qualifications;
    const updated = await existing.save();
    return res.status(200).json(updated);
  }
  const created = await Principal.create({ name, title, message, image, qualifications });
  res.status(201).json(created);
});

export { getPrincipal, upsertPrincipal };
