import express from 'express';
import { getPrincipal, upsertPrincipal } from '../controllers/principalController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getPrincipal)
  .post(protect, upsertPrincipal);

export default router;
