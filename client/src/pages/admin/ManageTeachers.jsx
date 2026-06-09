import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/admin/Sidebar';
import ImageUploadField from '../../components/admin/ImageUploadField';
import API from '../../api/api';
import toast from 'react-hot-toast';
import { Edit2, Trash2, Plus } from 'lucide-react';

const ManageTeachers = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', qualification: '', experience: '', contact: '', image: ''
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if (!userInfo) navigate('/admin/login');
    fetchTeachers();
  }, [userInfo, navigate]);

  const fetchTeachers = async () => {
    try {
      const { data } = await API.get('/teachers');
      setTeachers(data);
    } catch (error) {
      toast.error('Failed to fetch teachers');
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/teachers/${editId}`, formData);
        toast.success('Teacher updated successfully');
      } else {
        await API.post('/teachers', formData);
        toast.success('Teacher added successfully');
      }
      setIsModalOpen(false);
      setEditId(null);
      setFormData({ name: '', email: '', subject: '', qualification: '', experience: '', contact: '', image: '' });
      fetchTeachers();
    } catch (error) {
      toast.error('Action failed');
    }
  };

  const deleteTeacher = async (id) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      try {
        await API.delete(`/teachers/${id}`);
        toast.success('Teacher deleted');
        fetchTeachers();
      } catch (error) {
        toast.error('Deletion failed');
      }
    }
  };

  const handleEdit = (teacher) => {
    setFormData({
      name: teacher.name, email: teacher.email, subject: teacher.subject, 
      qualification: teacher.qualification, experience: teacher.experience, 
      contact: teacher.contact, image: teacher.image || ''
    });
    setEditId(teacher._id);
    setIsModalOpen(true);
  };

  if (!userInfo) return null;

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-light text-gray-800">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Manage Teachers</h1>
            <p className="text-gray-500">View, add, and update teacher records.</p>
          </div>
          <button 
            onClick={() => { setIsModalOpen(true); setEditId(null); }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Add Teacher
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 font-bold text-gray-700">Name</th>
                <th className="px-6 py-4 font-bold text-gray-700">Subject</th>
                <th className="px-6 py-4 font-bold text-gray-700">Qualification</th>
                <th className="px-6 py-4 font-bold text-gray-700">Experience</th>
                <th className="px-6 py-4 font-bold text-gray-700">Contact</th>
                <th className="px-6 py-4 font-bold text-gray-700 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {teachers.map((teacher) => (
                <tr key={teacher._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-primary">{teacher.name}</td>
                  <td className="px-6 py-4">{teacher.subject}</td>
                  <td className="px-6 py-4 text-sm">{teacher.qualification}</td>
                  <td className="px-6 py-4 text-sm">{teacher.experience} years</td>
                  <td className="px-6 py-4 text-sm">{teacher.contact}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-3">
                      <button onClick={() => handleEdit(teacher)} className="text-blue-500 hover:text-blue-700 transition">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => deleteTeacher(teacher._id)} className="text-red-500 hover:text-red-700 transition">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {teachers.length === 0 && (
            <div className="text-center py-20 text-gray-400 italic">No teachers found. Add your first teacher staff to get started.</div>
          )}
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[100]">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="p-8 border-b sticky top-0 bg-white z-10 flex justify-between items-center">
                <h2 className="text-2xl font-bold">{editId ? 'Edit Teacher' : 'Add New Teacher'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">✕</button>
              </div>
              <form onSubmit={handleSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                  <label className="block text-sm font-semibold mb-1">Teacher Name</label>
                  <input name="name" required value={formData.name} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Email</label>
                  <input name="email" type="email" required value={formData.email} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Subject</label>
                  <input name="subject" required value={formData.subject} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Qualification</label>
                  <input name="qualification" required value={formData.qualification} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Experience (Years)</label>
                  <input name="experience" type="number" required value={formData.experience} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Contact Number</label>
                  <input name="contact" required value={formData.contact} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div className="md:col-span-2">
                   <ImageUploadField
                     label="Teacher Photo (Optional)"
                     value={formData.image}
                     onChange={(url) => setFormData({ ...formData, image: url })}
                   />
                 </div>
                 <div className="md:col-span-2 flex justify-end gap-4 mt-4">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2 border rounded-lg">Cancel</button>
                    <button type="submit" className="btn-primary px-10 py-2">{editId ? 'Update' : 'Save'}</button>
                 </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ManageTeachers;
