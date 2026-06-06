import express from 'express';
import { submitAdmission, getAdmissions, updateAdmissionStatus, deleteAdmission } from '../controllers/admissionController.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { admissionSchema } from '../utils/validations.js';

const router = express.Router();

router.route('/')
  .post(validateRequest(admissionSchema), submitAdmission)
  .get(protect, getAdmissions);

router.route('/:id')
  .put(protect, updateAdmissionStatus) // Status update doesn't use the full schema
  .delete(protect, deleteAdmission);

export default router;
