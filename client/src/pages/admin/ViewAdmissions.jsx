import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/admin/Sidebar';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/api';
import toast from 'react-hot-toast';
import { Trash2, CheckCircle, XCircle } from 'lucide-react';

const ViewAdmissions = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [admissions, setAdmissions] = useState([]);

  useEffect(() => {
    if (!userInfo) navigate('/admin/login');
    fetchAdmissions();
  }, [userInfo, navigate]);

  const fetchAdmissions = async () => {
    try {
      const { data } = await API.get('/admissions');
      setAdmissions(data);
    } catch (error) {
      toast.error('Failed to fetch admissions');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/admissions/${id}`, { status });
      toast.success(`Application ${status}`);
      fetchAdmissions();
    } catch (error) {
      toast.error('Status update failed');
    }
  };

  const deleteAdmission = async (id) => {
    if (window.confirm('Delete this application permanently?')) {
      try {
        await API.delete(`/admissions/${id}`);
        toast.success('Application deleted');
        fetchAdmissions();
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Admission Requests</h1>
          <p className="text-gray-500">Review and process new student enrollment applications.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 font-bold text-gray-700">Date</th>
                <th className="px-6 py-4 font-bold text-gray-700">Student Name</th>
                <th className="px-6 py-4 font-bold text-gray-700">Class</th>
                <th className="px-6 py-4 font-bold text-gray-700">Parent/Contact</th>
                <th className="px-6 py-4 font-bold text-gray-700">Status</th>
                <th className="px-6 py-4 font-bold text-gray-700 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {admissions.map((app) => (
                <tr key={app._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-xs text-gray-400">{new Date(app.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-semibold">{app.studentName}</td>
                  <td className="px-6 py-4">{app.class}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm">{app.parentName}</div>
                    <div className="text-xs text-gray-400">{app.contact}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      app.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                      app.status === 'Rejected' ? 'bg-red-100 text-red-700' : 
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-4">
                       <button onClick={() => updateStatus(app._id, 'Approved')} className="text-green-500 hover:text-green-700 transition" title="Approve">
                         <CheckCircle size={20} />
                       </button>
                       <button onClick={() => updateStatus(app._id, 'Rejected')} className="text-orange-500 hover:text-orange-700 transition" title="Reject">
                         <XCircle size={20} />
                       </button>
                       <button onClick={() => deleteAdmission(app._id)} className="text-red-500 hover:text-red-700 transition" title="Delete">
                         <Trash2 size={20} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {admissions.length === 0 && (
            <div className="text-center py-20 text-gray-400 italic">No admission applications received yet.</div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ViewAdmissions;
