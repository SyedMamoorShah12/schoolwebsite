import asyncHandler from 'express-async-handler';
import Teacher from '../models/Teacher.js';
import { AppError } from '../middleware/errorMiddleware.js';

// @desc    Get all teachers
// @route   GET /api/teachers
// @access  Public
const getTeachers = asyncHandler(async (req, res) => {
  const teachers = await Teacher.find({});
  res.status(200).json(teachers);
});

// @desc    Create a teacher
// @route   POST /api/teachers
// @access  Private
const createTeacher = asyncHandler(async (req, res) => {
  const { name, email, subject, qualification, experience, contact, image } = req.body;

  const teacher = new Teacher({
    name, email, subject, qualification, experience, contact, image
  });

  const createdTeacher = await teacher.save();
  res.status(201).json(createdTeacher);
});

// @desc    Update a teacher
// @route   PUT /api/teachers/:id
// @access  Private
const updateTeacher = asyncHandler(async (req, res, next) => {
  const { name, email, subject, qualification, experience, contact, image } = req.body;

  const teacher = await Teacher.findById(req.params.id);

  if (teacher) {
    teacher.name = name || teacher.name;
    teacher.email = email || teacher.email;
    teacher.subject = subject || teacher.subject;
    teacher.qualification = qualification || teacher.qualification;
    teacher.experience = experience || teacher.experience;
    teacher.contact = contact || teacher.contact;
    teacher.image = image || teacher.image;

    const updatedTeacher = await teacher.save();
    res.status(200).json(updatedTeacher);
  } else {
    next(new AppError('Teacher not found', 404));
  }
});

// @desc    Delete a teacher
// @route   DELETE /api/teachers/:id
// @access  Private
const deleteTeacher = asyncHandler(async (req, res, next) => {
  const teacher = await Teacher.findById(req.params.id);

  if (teacher) {
    await teacher.deleteOne();
    res.status(200).json({ message: 'Teacher removed' });
  } else {
    next(new AppError('Teacher not found', 404));
  }
});

export { getTeachers, createTeacher, updateTeacher, deleteTeacher };
