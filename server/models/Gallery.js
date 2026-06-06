import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema({
  title: { type: String, required: true },
  image: { type: String, required: true },
  category: { type: String, default: 'General' },
}, {
  timestamps: true,
});

const Gallery = mongoose.model('Gallery', gallerySchema);
export default Gallery;
