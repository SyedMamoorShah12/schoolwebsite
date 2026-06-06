import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  rollNumber: { type: String, required: true, unique: true },
  class: { type: String, required: true },
  gender: { type: String, required: true },
  dob: { type: Date, required: true },
  address: { type: String, required: true },
  parentName: { type: String, required: true },
  parentContact: { type: String, required: true },
  image: { type: String },
}, {
  timestamps: true,
});

const Student = mongoose.model('Student', studentSchema);
export default Student;
