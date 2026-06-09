import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/admin/Sidebar';
import API from '../../api/api';
import toast from 'react-hot-toast';
import { Edit2, Trash2, Plus, Bell } from 'lucide-react';

const ManageNotices = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [notices, setNotices] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '', content: '', category: 'General', date: '', isActive: true
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if (!userInfo) navigate('/admin/login');
    fetchNotices();
  }, [userInfo, navigate]);

  const fetchNotices = async () => {
    try {
      const { data } = await API.get('/notices');
      setNotices(data);
    } catch (error) {
      toast.error('Failed to fetch notices');
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/notices/${editId}`, formData);
        toast.success('Notice updated successfully');
      } else {
        await API.post('/notices', formData);
        toast.success('Notice added successfully');
      }
      setIsModalOpen(false);
      setEditId(null);
      setFormData({ title: '', content: '', category: 'General', date: '', isActive: true });
      fetchNotices();
    } catch (error) {
      toast.error('Action failed');
    }
  };

  const deleteNotice = async (id) => {
    if (window.confirm('Are you sure you want to delete this notice?')) {
      try {
        await API.delete(`/notices/${id}`);
        toast.success('Notice deleted');
        fetchNotices();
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
            <h1 className="text-3xl font-bold">Manage Notices</h1>
            <p className="text-gray-500">Post announcements and important updates.</p>
          </div>
          <button 
            onClick={() => { setIsModalOpen(true); setEditId(null); }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Add Notice
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notices.map((notice) => (
            <div key={notice._id} className={`bg-white rounded-2xl shadow-sm border overflow-hidden group ${notice.isActive ? 'border-gray-100' : 'border-red-200 opacity-60'}`}>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-secondary uppercase bg-primary px-2 py-1 rounded">{notice.category}</span>
                  <span className="text-xs text-gray-400">{new Date(notice.date).toLocaleDateString()}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 line-clamp-1">{notice.title}</h3>
                <p className="text-gray-500 text-sm line-clamp-3 mb-4">{notice.content}</p>
                <div className="flex items-center gap-2 mb-4">
                   <span className={`w-2 h-2 rounded-full ${notice.isActive ? 'bg-green-500' : 'bg-red-500'}`}></span>
                   <span className="text-xs font-semibold">{notice.isActive ? 'Active' : 'Expired'}</span>
                </div>
                
                <div className="flex justify-end gap-3 pt-4 border-t">
                  <button onClick={() => {
                    setFormData({
                      title: notice.title, content: notice.content, 
                      category: notice.category, date: notice.date ? notice.date.split('T')[0] : '',
                      isActive: notice.isActive
                    });
                    setEditId(notice._id);
                    setIsModalOpen(true);
                  }} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => deleteNotice(notice._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {notices.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 italic text-gray-400">No notices posted yet.</div>
        )}

        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[100]">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="p-8 border-b sticky top-0 bg-white z-10 flex justify-between items-center">
                <h2 className="text-2xl font-bold">{editId ? 'Edit Notice' : 'Add New Notice'}</h2>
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
                      <option>General</option>
                      <option>Exam</option>
                      <option>Fee</option>
                      <option>Holiday</option>
                      <option>Event</option>
                      <option>Urgent</option>
                    </select>
                   </div>
                   <div>
                    <label className="block text-sm font-semibold mb-1">Date</label>
                    <input name="date" type="date" required value={formData.date} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                   </div>
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Content</label>
                  <textarea name="content" required value={formData.content} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" rows="5"></textarea>
                 </div>
                 <div className="flex items-center gap-2">
                   <input type="checkbox" id="isActive" name="isActive" checked={formData.isActive} onChange={handleInputChange} className="w-4 h-4 text-primary" />
                   <label htmlFor="isActive" className="text-sm font-semibold cursor-pointer">Mark as Active Notice</label>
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

export default ManageNotices;
