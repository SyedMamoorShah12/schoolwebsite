import express from 'express';
import { submitContact, getContacts, deleteContact } from '../controllers/contactController.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { contactSchema } from '../utils/validations.js';

const router = express.Router();

router.route('/')
  .post(validateRequest(contactSchema), submitContact)
  .get(protect, getContacts);

router.route('/:id')
  .delete(protect, deleteContact);

export default router;
