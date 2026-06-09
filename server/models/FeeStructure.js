import mongoose from 'mongoose';

const feeItemSchema = new mongoose.Schema({
  className: { type: String, required: true },
  admissionFee: { type: Number, default: 0 },
  monthlyFee: { type: Number, default: 0 },
  examFee: { type: Number, default: 0 },
  annualCharges: { type: Number, default: 0 },
}, { timestamps: true });

const FeeStructure = mongoose.model('FeeStructure', feeItemSchema);
export default FeeStructure;
