import mongoose from 'mongoose';

const noticeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, enum: ['General', 'Exam', 'Fee', 'Holiday', 'Event', 'Urgent'], default: 'General' },
  date: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const Notice = mongoose.model('Notice', noticeSchema);
export default Notice;
