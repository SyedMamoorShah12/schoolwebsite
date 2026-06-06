import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  subject: { type: String, required: true },
  qualification: { type: String, required: true },
  experience: { type: String, required: true },
  contact: { type: String, required: true },
  image: { type: String },
}, {
  timestamps: true,
});

const Teacher = mongoose.model('Teacher', teacherSchema);
export default Teacher;
