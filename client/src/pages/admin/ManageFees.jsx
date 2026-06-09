import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/admin/Sidebar';
import API from '../../api/api';
import toast from 'react-hot-toast';
import { Edit2, Trash2, Plus } from 'lucide-react';

const ManageFees = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [fees, setFees] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    className: '', admissionFee: 0, monthlyFee: 0, examFee: 0, annualCharges: 0
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if (!userInfo) navigate('/admin/login');
    fetchFees();
  }, [userInfo, navigate]);

  const fetchFees = async () => {
    try {
      const { data } = await API.get('/fees');
      setFees(data);
    } catch (error) {
      toast.error('Failed to fetch fees');
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.type === 'number' ? Number(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/fees/${editId}`, formData);
        toast.success('Fee record updated');
      } else {
        await API.post('/fees', formData);
        toast.success('Fee record added');
      }
      setIsModalOpen(false);
      setEditId(null);
      setFormData({ className: '', admissionFee: 0, monthlyFee: 0, examFee: 0, annualCharges: 0 });
      fetchFees();
    } catch (error) {
      toast.error('Action failed');
    }
  };

  const deleteFee = async (id) => {
    if (window.confirm('Are you sure you want to delete this fee record?')) {
      try {
        await API.delete(`/fees/${id}`);
        toast.success('Fee record deleted');
        fetchFees();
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
            <h1 className="text-3xl font-bold">Manage Fee Structure</h1>
            <p className="text-gray-500">Add or update fees for different classes.</p>
          </div>
          <button 
            onClick={() => { setIsModalOpen(true); setEditId(null); }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Add Fee Record
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 font-bold text-gray-700">Class</th>
                <th className="px-6 py-4 font-bold text-gray-700">Admission Fee</th>
                <th className="px-6 py-4 font-bold text-gray-700">Monthly Fee</th>
                <th className="px-6 py-4 font-bold text-gray-700">Exam Fee</th>
                <th className="px-6 py-4 font-bold text-gray-700">Annual Charges</th>
                <th className="px-6 py-4 font-bold text-gray-700 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {fees.map((fee) => (
                <tr key={fee._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-primary">{fee.className}</td>
                  <td className="px-6 py-4 font-semibold">${fee.admissionFee}</td>
                  <td className="px-6 py-4 font-semibold">${fee.monthlyFee}</td>
                  <td className="px-6 py-4">${fee.examFee}</td>
                  <td className="px-6 py-4">${fee.annualCharges}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-3">
                      <button onClick={() => {
                        setFormData({
                          className: fee.className, admissionFee: fee.admissionFee, 
                          monthlyFee: fee.monthlyFee, examFee: fee.examFee, 
                          annualCharges: fee.annualCharges
                        });
                        setEditId(fee._id);
                        setIsModalOpen(true);
                      }} className="text-blue-500 hover:text-blue-700 transition">
                        <Edit2 size={18} />
                      </button>
                      <button onClick={() => deleteFee(fee._id)} className="text-red-500 hover:text-red-700 transition">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {fees.length === 0 && (
            <div className="text-center py-20 text-gray-400 italic">No fee records found. Add one to get started.</div>
          )}
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[100]">
            <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
              <div className="p-6 border-b sticky top-0 bg-white z-10 flex justify-between items-center">
                <h2 className="text-2xl font-bold">{editId ? 'Edit Fee Record' : 'Add Fee Record'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">✕</button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                 <div>
                  <label className="block text-sm font-semibold mb-1">Class / Grade Name</label>
                  <input name="className" required value={formData.className} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" placeholder="e.g. Grade 1" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                    <label className="block text-sm font-semibold mb-1">Admission Fee ($)</label>
                    <input name="admissionFee" type="number" required value={formData.admissionFee} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                   </div>
                   <div>
                    <label className="block text-sm font-semibold mb-1">Monthly Fee ($)</label>
                    <input name="monthlyFee" type="number" required value={formData.monthlyFee} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                   </div>
                   <div>
                    <label className="block text-sm font-semibold mb-1">Exam Fee ($)</label>
                    <input name="examFee" type="number" required value={formData.examFee} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                   </div>
                   <div>
                    <label className="block text-sm font-semibold mb-1">Annual Charges ($)</label>
                    <input name="annualCharges" type="number" required value={formData.annualCharges} onChange={handleInputChange} className="w-full border rounded-lg px-4 py-2" />
                   </div>
                 </div>
                 <div className="flex justify-end gap-4 mt-6">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2 border rounded-lg">Cancel</button>
                    <button type="submit" className="btn-primary px-8 py-2">{editId ? 'Update' : 'Save'}</button>
                 </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ManageFees;
