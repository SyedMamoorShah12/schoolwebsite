import asyncHandler from 'express-async-handler';
import Admission from '../models/Admission.js';
import { AppError } from '../middleware/errorMiddleware.js';
import sendEmail from '../utils/sendEmail.js';

// @desc    Submit admission form
// @route   POST /api/admissions
// @access  Public
const submitAdmission = asyncHandler(async (req, res) => {
  const { studentName, parentName, email, contact, class: className, address, dob } = req.body;

  const admission = new Admission({
    studentName, parentName, email, contact, class: className, address, dob
  });

  const createdAdmission = await admission.save();

  // Send Email Notification (Non-blocking)
  sendEmail({
    email: process.env.ADMIN_EMAIL,
    subject: 'New Admission Application Received',
    message: `A new admission application has been received from ${studentName}.`,
    html: `
      <h1>New Admission Application</h1>
      <p><strong>Student Name:</strong> ${studentName}</p>
      <p><strong>Parent Name:</strong> ${parentName}</p>
      <p><strong>Class:</strong> ${className}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Contact:</strong> ${contact}</p>
      <p><strong>Date of Birth:</strong> ${new Date(dob).toLocaleDateString()}</p>
      <p><strong>Address:</strong> ${address}</p>
      <br>
      <p>Please log in to the admin panel to review the application.</p>
    `,
  }).catch((error) => {
    console.error('Email sending failed:', error.message);
  });

  res.status(201).json(createdAdmission);
});

// @desc    Get all admissions
// @route   GET /api/admissions
// @access  Private
const getAdmissions = asyncHandler(async (req, res) => {
  const admissions = await Admission.find({}).sort({ createdAt: -1 });
  res.status(200).json(admissions);
});

// @desc    Update admission status
// @route   PUT /api/admissions/:id
// @access  Private
const updateAdmissionStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;
  const admission = await Admission.findById(req.params.id);

  if (admission) {
    admission.status = status || admission.status;
    const updatedAdmission = await admission.save();
    res.status(200).json(updatedAdmission);
  } else {
    next(new AppError('Admission application not found', 404));
  }
});

// @desc    Delete admission
// @route   DELETE /api/admissions/:id
// @access  Private
const deleteAdmission = asyncHandler(async (req, res, next) => {
  const admission = await Admission.findById(req.params.id);

  if (admission) {
    await admission.deleteOne();
    res.status(200).json({ message: 'Admission removed' });
  } else {
    next(new AppError('Admission application not found', 404));
  }
});

export { submitAdmission, getAdmissions, updateAdmissionStatus, deleteAdmission };
