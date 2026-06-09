import express from 'express';
import { getFees, createFee, updateFee, deleteFee } from '../controllers/feeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getFees)
  .post(protect, createFee);

router.route('/:id')
  .put(protect, updateFee)
  .delete(protect, deleteFee);

export default router;
