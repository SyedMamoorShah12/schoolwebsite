import express from 'express';
import { getTeachers, createTeacher, updateTeacher, deleteTeacher } from '../controllers/teacherController.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { teacherSchema } from '../utils/validations.js';

const router = express.Router();

router.route('/')
  .get(getTeachers)
  .post(protect, validateRequest(teacherSchema), createTeacher);

router.route('/:id')
  .put(protect, validateRequest(teacherSchema), updateTeacher)
  .delete(protect, deleteTeacher);

export default router;
