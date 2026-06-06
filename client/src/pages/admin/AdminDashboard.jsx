import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/admin/Sidebar';
import API from '../../api/api';
import { Users, UserSquare2, FileText, MessageSquare } from 'lucide-react';

const AdminDashboard = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    admissions: 0,
    messages: 0,
  });

  useEffect(() => {
    if (!userInfo) {
      navigate('/admin/login');
      return;
    }

    const fetchStats = async () => {
      try {
        const [students, teachers, admissions, contacts] = await Promise.all([
          API.get('/students'),
          API.get('/teachers'),
          API.get('/admissions'),
          API.get('/contact'),
        ]);
        setStats({
          students: students.data.length,
          teachers: teachers.data.length,
          admissions: admissions.data.length,
          messages: contacts.data.length,
        });
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      }
    };
    fetchStats();
  }, [userInfo, navigate]);

  const cards = [
    { title: 'Total Students', value: stats.students, icon: Users, color: 'bg-blue-500' },
    { title: 'Total Teachers', value: stats.teachers, icon: UserSquare2, color: 'bg-green-500' },
    { title: 'New Admissions', value: stats.admissions, icon: FileText, color: 'bg-yellow-500' },
    { title: 'Contact Messages', value: stats.messages, icon: MessageSquare, color: 'bg-purple-500' },
  ];

  if (!userInfo) return null;

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-light">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome, {userInfo.name}</h1>
          <p className="text-gray-500 mt-1">Here's an overview of the school management system.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6">
              <div className={`${card.color} text-white p-4 rounded-xl shadow-lg`}>
                <card.icon size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">{card.title}</p>
                <h3 className="text-2xl font-bold text-gray-900">{card.value}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity Placeholders */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-6">Recent Admission Requests</h3>
            <div className="text-center py-12 text-gray-400 italic">
               Check the Admissions section for full details.
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-6">Latest Messages</h3>
            <div className="text-center py-12 text-gray-400 italic">
               Check the Messages section for responding to inquiries.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
