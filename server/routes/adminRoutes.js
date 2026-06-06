import express from 'express';
import { authAdmin, registerAdmin } from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { adminLoginSchema } from '../utils/validations.js';

const router = express.Router();

router.post('/login', validateRequest(adminLoginSchema), authAdmin);
router.post('/register', registerAdmin); // In a real app, protect this or use a seed script

export default router;
