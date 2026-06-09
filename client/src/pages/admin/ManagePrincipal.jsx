import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/admin/Sidebar';
import ImageUploadField from '../../components/admin/ImageUploadField';
import API from '../../api/api';
import toast from 'react-hot-toast';
import { Save } from 'lucide-react';

const ManagePrincipal = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', title: 'Principal', message: '', image: '', qualifications: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userInfo) navigate('/admin/login');
    fetchPrincipal();
  }, [userInfo, navigate]);

  const fetchPrincipal = async () => {
    try {
      const { data } = await API.get('/principal');
      if (data) {
        setFormData({
          name: data.name || '',
          title: data.title || 'Principal',
          message: data.message || '',
          image: data.image || '',
          qualifications: data.qualifications || ''
        });
      }
    } catch (error) {
      toast.error('Failed to fetch principal data');
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/principal', formData);
      toast.success('Principal message updated successfully');
    } catch (error) {
      toast.error('Action failed');
    } finally {
      setLoading(false);
    }
  };

  if (!userInfo) return null;

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-light text-gray-800">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Principal's Message</h1>
            <p className="text-gray-500">Update the principal's profile and welcome message.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-4xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-1">Name</label>
                <input name="name" required value={formData.name} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Title</label>
                <input name="title" required value={formData.title} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-1">Qualifications</label>
                <input name="qualifications" value={formData.qualifications} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" placeholder="e.g. Ph.D. in Education, M.Sc." />
              </div>
              <div className="md:col-span-2">
                <ImageUploadField
                  label="Principal Photo (Optional)"
                  value={formData.image}
                  onChange={(url) => setFormData({ ...formData, image: url })}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-1">Message</label>
                <textarea name="message" required value={formData.message} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" rows="10"></textarea>
              </div>
            </div>
            
            <div className="flex justify-end pt-4 border-t border-gray-100">
              <button type="submit" disabled={loading} className="btn-primary px-10 py-2 flex items-center gap-2">
                <Save size={18} /> {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ManagePrincipal;
