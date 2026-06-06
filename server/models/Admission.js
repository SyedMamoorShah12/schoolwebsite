import mongoose from 'mongoose';

const admissionSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  parentName: { type: String, required: true },
  email: { type: String, required: true },
  contact: { type: String, required: true },
  class: { type: String, required: true },
  address: { type: String, required: true },
  dob: { type: Date, required: true },
  status: { type: String, default: 'Pending', enum: ['Pending', 'Approved', 'Rejected'] },
}, {
  timestamps: true,
});

const Admission = mongoose.model('Admission', admissionSchema);
export default Admission;
