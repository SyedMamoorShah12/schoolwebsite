import express from 'express';
import { getStudents, getStudentById, createStudent, updateStudent, deleteStudent } from '../controllers/studentController.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { studentSchema } from '../utils/validations.js';

const router = express.Router();

router.route('/')
  .get(getStudents)
  .post(protect, validateRequest(studentSchema), createStudent);

router.route('/:id')
  .get(getStudentById)
  .put(protect, validateRequest(studentSchema), updateStudent)
  .delete(protect, deleteStudent);

export default router;
