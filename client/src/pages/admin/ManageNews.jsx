import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/admin/Sidebar';
import ImageUploadField from '../../components/admin/ImageUploadField';
import API from '../../api/api';
import toast from 'react-hot-toast';
import { Edit2, Trash2, Plus } from 'lucide-react';

const ManageNews = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [news, setNews] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', image: '', category: 'News', date: ''
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if (!userInfo) navigate('/admin/login');
    fetchNews();
  }, [userInfo, navigate]);

  const fetchNews = async () => {
    try {
      const { data } = await API.get('/news');
      setNews(data);
    } catch (error) {
      toast.error('Failed to fetch news');
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/news/${editId}`, formData);
        toast.success('News updated successfully');
      } else {
        await API.post('/news', formData);
        toast.success('News added successfully');
      }
      setIsModalOpen(false);
      setEditId(null);
      setFormData({ title: '', description: '', image: '', category: 'News', date: '' });
      fetchNews();
    } catch (error) {
      toast.error('Action failed');
    }
  };

  const deleteNews = async (id) => {
    if (window.confirm('Are you sure you want to delete this news item?')) {
      try {
        await API.delete(`/news/${id}`);
        toast.success('News deleted');
        fetchNews();
      } catch (error) {
        toast.error('Deletion failed');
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
            <h1 className="text-3xl font-bold">News & Events</h1>
            <p className="text-gray-500">Manage school announcements and events.</p>
          </div>
          <button 
            onClick={() => { setIsModalOpen(true); setEditId(null); }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Add News/Event
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <div key={item._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group">
              {item.image && (
                <div className="h-48 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
              )}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-secondary uppercase bg-primary px-2 py-1 rounded">{item.category}</span>
                  <span className="text-xs text-gray-400">{new Date(item.date).toLocaleDateString()}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 line-clamp-1">{item.title}</h3>
                <p className="text-gray-500 text-sm line-clamp-3 mb-6">{item.description}</p>
                
                <div className="flex justify-end gap-3 pt-4 border-t">
                  <button onClick={() => {
                    setFormData({
                      title: item.title, description: item.description, image: item.image || '', 
                      category: item.category, date: item.date ? item.date.split('T')[0] : ''
                    });
                    setEditId(item._id);
                    setIsModalOpen(true);
                  }} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => deleteNews(item._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {news.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 italic text-gray-400">No news or events posted yet.</div>
        )}

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[100]">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="p-8 border-b sticky top-0 bg-white z-10 flex justify-between items-center">
                <h2 className="text-2xl font-bold">{editId ? 'Edit News/Event' : 'Add New News/Event'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">✕</button>
              </div>
              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                 <div>
                  <label className="block text-sm font-semibold mb-1">Title</label>
                  <input name="title" required value={formData.title} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                    <label className="block text-sm font-semibold mb-1">Category</label>
                    <select name="category" value={formData.category} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2">
                      <option>News</option>
                      <option>Event</option>
                      <option>Notice</option>
                    </select>
                   </div>
                   <div>
                    <label className="block text-sm font-semibold mb-1">Date</label>
                    <input name="date" type="date" required value={formData.date} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                   </div>
                 </div>
                 <div>
                   <ImageUploadField
                     label="Image (Optional)"
                     value={formData.image}
                     onChange={(url) => setFormData({ ...formData, image: url })}
                   />
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Description</label>
                  <textarea name="description" required value={formData.description} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" rows="5"></textarea>
                 </div>
                 <div className="flex justify-end gap-4 mt-8">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2 border rounded-lg">Cancel</button>
                    <button type="submit" className="btn-primary px-10 py-2">{editId ? 'Update' : 'Post'}</button>
                 </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ManageNews;
