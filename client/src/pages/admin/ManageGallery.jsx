import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/admin/Sidebar';
import ImageUploadField from '../../components/admin/ImageUploadField';
import API from '../../api/api';
import toast from 'react-hot-toast';
import { Trash2, Plus } from 'lucide-react';

const ManageGallery = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [images, setImages] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ title: '', image: '', category: 'Activities' });

  useEffect(() => {
    if (!userInfo) navigate('/admin/login');
    fetchGallery();
  }, [userInfo, navigate]);

  const fetchGallery = async () => {
    try {
      const { data } = await API.get('/gallery');
      setImages(data);
    } catch (error) {
      toast.error('Failed to fetch gallery');
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/gallery', formData);
      toast.success('Image added to gallery');
      setIsModalOpen(false);
      setFormData({ title: '', image: '', category: 'Activities' });
      fetchGallery();
    } catch (error) {
      toast.error('Failed to add image');
    }
  };

  const deleteImage = async (id) => {
    if (window.confirm('Remove this image from gallery?')) {
      try {
        await API.delete(`/gallery/${id}`);
        toast.success('Image removed');
        fetchGallery();
      } catch (error) {
        toast.error('Removal failed');
      }
    }
  };

  if (!userInfo) return null;

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-light text-gray-800">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Gallery Management</h1>
            <p className="text-gray-500">Upload and organize school media.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Add Image
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <div key={img._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative group">
              <img src={img.image} alt={img.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h4 className="font-bold text-sm truncate">{img.title}</h4>
                <p className="text-xs text-secondary font-semibold mt-1 uppercase tracking-tighter">{img.category}</p>
              </div>
              <button 
                onClick={() => deleteImage(img._id)}
                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        
        {images.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl italic text-gray-400">The gallery is empty. Upload some school moments.</div>
        )}

        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[100]">
            <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
               <div className="p-6 bg-primary text-white flex justify-between items-center">
                  <h2 className="text-xl font-bold">Upload to Gallery</h2>
                  <button onClick={() => setIsModalOpen(false)}>✕</button>
               </div>
               <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Title</label>
                    <input name="title" required value={formData.title} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Category</label>
                    <select name="category" value={formData.category} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2">
                       <option>Activities</option>
                       <option>Campus</option>
                       <option>Events</option>
                       <option>Sports</option>
                       <option>Academic</option>
                    </select>
                  </div>
                   <div>
                     <ImageUploadField
                       label="Image"
                       required
                       value={formData.image}
                       onChange={(url) => setFormData({ ...formData, image: url })}
                     />
                   </div>
                  <div className="flex justify-end gap-3 mt-6">
                     <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 border rounded-lg">Cancel</button>
                     <button type="submit" className="btn-primary px-8 py-2">Upload</button>
                  </div>
               </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ManageGallery;
