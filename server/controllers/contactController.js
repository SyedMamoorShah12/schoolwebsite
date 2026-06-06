import asyncHandler from 'express-async-handler';
import Contact from '../models/Contact.js';
import { AppError } from '../middleware/errorMiddleware.js';
import sendEmail from '../utils/sendEmail.js';

// @desc    Submit contact message
// @route   POST /api/contact
// @access  Public
const submitContact = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;

  const contact = new Contact({
    name, email, subject, message
  });

  const createdContact = await contact.save();

  // Send Email Notification (Non-blocking)
  sendEmail({
    email: process.env.ADMIN_EMAIL,
    subject: `New Contact Inquiry: ${subject}`,
    message: `He have received a new contact inquiry from ${name}.`,
    html: `
      <h1>New Contact Inquiry</h1>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <blockquote style="background: #f9f9f9; padding: 10px; border-left: 5px solid #ccc;">
        ${message}
      </blockquote>
      <br>
      <p>Please log in to the admin panel to respond.</p>
    `,
  }).catch((error) => {
    console.error('Email sending failed:', error.message);
  });

  res.status(201).json(createdContact);
});

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private
const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find({}).sort({ createdAt: -1 });
  res.status(200).json(contacts);
});

// @desc    Delete contact message
// @route   DELETE /api/contact/:id
// @access  Private
const deleteContact = asyncHandler(async (req, res, next) => {
  const contact = await Contact.findById(req.params.id);

  if (contact) {
    await contact.deleteOne();
    res.status(200).json({ message: 'Contact message removed' });
  } else {
    next(new AppError('Contact message not found', 404));
  }
});

export { submitContact, getContacts, deleteContact };
