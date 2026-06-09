import asyncHandler from 'express-async-handler';
import FeeStructure from '../models/FeeStructure.js';
import { AppError } from '../middleware/errorMiddleware.js';

// @desc    Get all fee structures
// @route   GET /api/fees
const getFees = asyncHandler(async (req, res) => {
  const fees = await FeeStructure.find({}).sort({ className: 1 });
  res.status(200).json(fees);
});

// @desc    Create fee entry
// @route   POST /api/fees
// @access  Private
const createFee = asyncHandler(async (req, res) => {
  const { className, admissionFee, monthlyFee, examFee, annualCharges } = req.body;
  const fee = await FeeStructure.create({ className, admissionFee, monthlyFee, examFee, annualCharges });
  res.status(201).json(fee);
});

// @desc    Update fee entry
// @route   PUT /api/fees/:id
// @access  Private
const updateFee = asyncHandler(async (req, res, next) => {
  const fee = await FeeStructure.findById(req.params.id);
  if (!fee) return next(new AppError('Fee record not found', 404));
  const { className, admissionFee, monthlyFee, examFee, annualCharges } = req.body;
  fee.className = className ?? fee.className;
  fee.admissionFee = admissionFee ?? fee.admissionFee;
  fee.monthlyFee = monthlyFee ?? fee.monthlyFee;
  fee.examFee = examFee ?? fee.examFee;
  fee.annualCharges = annualCharges ?? fee.annualCharges;
  const updated = await fee.save();
  res.status(200).json(updated);
});

// @desc    Delete fee entry
// @route   DELETE /api/fees/:id
// @access  Private
const deleteFee = asyncHandler(async (req, res, next) => {
  const fee = await FeeStructure.findById(req.params.id);
  if (!fee) return next(new AppError('Fee record not found', 404));
  await fee.deleteOne();
  res.status(200).json({ message: 'Fee record removed' });
});

export { getFees, createFee, updateFee, deleteFee };
