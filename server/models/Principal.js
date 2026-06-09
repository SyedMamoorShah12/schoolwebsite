import mongoose from 'mongoose';

// Single document — only one principal message at a time
const principalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String, default: 'Principal' },
  message: { type: String, required: true },
  image: { type: String },
  qualifications: { type: String },
}, { timestamps: true });

const Principal = mongoose.model('Principal', principalSchema);
export default Principal;
