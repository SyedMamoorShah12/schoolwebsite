import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/admin/Sidebar';
import API from '../../api/api';
import toast from 'react-hot-toast';
import { Edit2, Trash2, Plus } from 'lucide-react';

const ManageStudents = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', rollNumber: '', class: '', gender: 'Male', dob: '', address: '', parentName: '', parentContact: ''
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if (!userInfo) navigate('/admin/login');
    fetchStudents();
  }, [userInfo, navigate]);

  const fetchStudents = async () => {
    try {
      const { data } = await API.get('/students');
      setStudents(data);
    } catch (error) {
      toast.error('Failed to fetch students');
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/students/${editId}`, formData);
        toast.success('Student updated successfully');
      } else {
        await API.post('/students', formData);
        toast.success('Student added successfully');
      }
      setIsModalOpen(false);
      setEditId(null);
      setFormData({ name: '', email: '', rollNumber: '', class: '', gender: 'Male', dob: '', address: '', parentName: '', parentContact: '' });
      fetchStudents();
    } catch (error) {
      toast.error('Action failed');
    }
  };

  const deleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await API.delete(`/students/${id}`);
        toast.success('Student deleted');
        fetchStudents();
      } catch (error) {
        toast.error('Deletion failed');
      }
    }
  };

  const handleEdit = (student) => {
    setFormData({
      name: student.name, email: student.email, rollNumber: student.rollNumber, class: student.class, 
      gender: student.gender, dob: student.dob ? student.dob.split('T')[0] : '', address: student.address, 
      parentName: student.parentName, parentContact: student.parentContact
    });
    setEditId(student._id);
    setIsModalOpen(true);
  };

  if (!userInfo) return null;

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-light text-gray-800">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Manage Students</h1>
            <p className="text-gray-500">View, add, and update student records.</p>
          </div>
          <button 
            onClick={() => { setIsModalOpen(true); setEditId(null); }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Add Student
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 font-bold text-gray-700">Roll No</th>
                <th className="px-6 py-4 font-bold text-gray-700">Name</th>
                <th className="px-6 py-4 font-bold text-gray-700">Class</th>
                <th className="px-6 py-4 font-bold text-gray-700">Email</th>
                <th className="px-6 py-4 font-bold text-gray-700">Parent Contact</th>
                <th className="px-6 py-4 font-bold text-gray-700 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {students.map((student) => (
                <tr key={student._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-primary">{student.rollNumber}</td>
                  <td className="px-6 py-4">{student.name}</td>
                  <td className="px-6 py-4">{student.class}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{student.email}</td>
                  <td className="px-6 py-4 text-sm">{student.parentContact}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-3">
                      <button onClick={() => handleEdit(student)} className="text-blue-500 hover:text-blue-700 transition">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => deleteStudent(student._id)} className="text-red-500 hover:text-red-700 transition">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {students.length === 0 && (
            <div className="text-center py-20 text-gray-400 italic">No students found. Add your first student to get started.</div>
          )}
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[100]">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="p-8 border-b sticky top-0 bg-white z-10 flex justify-between items-center">
                <h2 className="text-2xl font-bold">{editId ? 'Edit Student' : 'Add New Student'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">✕</button>
              </div>
              <form onSubmit={handleSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                  <label className="block text-sm font-semibold mb-1">Student Name</label>
                  <input name="name" required value={formData.name} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Roll Number</label>
                  <input name="rollNumber" required value={formData.rollNumber} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Email</label>
                  <input name="email" type="email" required value={formData.email} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Class</label>
                  <input name="class" required value={formData.class} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Date of Birth</label>
                  <input name="dob" type="date" required value={formData.dob} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Gender</label>
                  <select name="gender" value={formData.gender} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Parent Name</label>
                  <input name="parentName" required value={formData.parentName} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div>
                  <label className="block text-sm font-semibold mb-1">Parent Contact</label>
                  <input name="parentContact" required value={formData.parentContact} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                 </div>
                 <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-1">Address</label>
                  <textarea name="address" required value={formData.address} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" rows="3"></textarea>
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

export default ManageStudents;
