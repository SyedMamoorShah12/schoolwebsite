import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String },
  category: { type: String, enum: ['News', 'Event', 'Notice'], default: 'News' },
  date: { type: Date, default: Date.now },
}, {
  timestamps: true,
});

const News = mongoose.model('News', newsSchema);
export default News;
