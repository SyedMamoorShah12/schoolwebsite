import asyncHandler from 'express-async-handler';
import Student from '../models/Student.js';
import { AppError } from '../middleware/errorMiddleware.js';

// @desc    Get all students
// @route   GET /api/students
// @access  Private
const getStudents = asyncHandler(async (req, res) => {
  const students = await Student.find({});
  res.status(200).json(students);
});

// @desc    Get student by ID
// @route   GET /api/students/:id
// @access  Private
const getStudentById = asyncHandler(async (req, res, next) => {
  const student = await Student.findById(req.params.id);
  if (student) {
    res.status(200).json(student);
  } else {
    next(new AppError('Student not found', 404));
  }
});

// @desc    Create a student
// @route   POST /api/students
// @access  Private
const createStudent = asyncHandler(async (req, res) => {
  const { name, email, rollNumber, class: className, gender, dob, address, parentName, parentContact, image } = req.body;

  const student = new Student({
    name, email, rollNumber, class: className, gender, dob, address, parentName, parentContact, image
  });

  const createdStudent = await student.save();
  res.status(201).json(createdStudent);
});

// @desc    Update a student
// @route   PUT /api/students/:id
// @access  Private
const updateStudent = asyncHandler(async (req, res, next) => {
  const { name, email, rollNumber, class: className, gender, dob, address, parentName, parentContact, image } = req.body;

  const student = await Student.findById(req.params.id);

  if (student) {
    student.name = name || student.name;
    student.email = email || student.email;
    student.rollNumber = rollNumber || student.rollNumber;
    student.class = className || student.class;
    student.gender = gender || student.gender;
    student.dob = dob || student.dob;
    student.address = address || student.address;
    student.parentName = parentName || student.parentName;
    student.parentContact = parentContact || student.parentContact;
    student.image = image || student.image;

    const updatedStudent = await student.save();
    res.status(200).json(updatedStudent);
  } else {
    next(new AppError('Student not found', 404));
  }
});

// @desc    Delete a student
// @route   DELETE /api/students/:id
// @access  Private
const deleteStudent = asyncHandler(async (req, res, next) => {
  const student = await Student.findById(req.params.id);

  if (student) {
    await student.deleteOne();
    res.status(200).json({ message: 'Student removed' });
  } else {
    next(new AppError('Student not found', 404));
  }
});

export { getStudents, getStudentById, createStudent, updateStudent, deleteStudent };
