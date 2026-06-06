import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/admin/Sidebar';
import { useAuth } from '../../context/AuthContext';
import API from '../../api/api';
import toast from 'react-hot-toast';
import { Trash2, MailOpen, User } from 'lucide-react';

const ViewContacts = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!userInfo) navigate('/admin/login');
    fetchMessages();
  }, [userInfo, navigate]);

  const fetchMessages = async () => {
    try {
      const { data } = await API.get('/contact');
      setMessages(data);
    } catch (error) {
      toast.error('Failed to load messages');
    }
  };

  const deleteMessage = async (id) => {
    if (window.confirm('Delete this message?')) {
      try {
        await API.delete(`/contact/${id}`);
        toast.success('Message deleted');
        fetchMessages();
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
          <h1 className="text-3xl font-bold">Contact Messages</h1>
          <p className="text-gray-500">Respond to inquiries from parents and the community.</p>
        </div>

        <div className="space-y-6">
          {messages.map((msg) => (
            <div key={msg._id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative group transition-all hover:shadow-md">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-light rounded-full flex items-center justify-center text-primary border border-gray-100">
                      <User size={24} />
                   </div>
                   <div>
                      <h3 className="font-bold text-lg">{msg.name}</h3>
                      <p className="text-sm text-gray-400">{msg.email}</p>
                   </div>
                </div>
                <div className="text-right">
                   <span className="text-xs text-gray-300 block mb-1">{new Date(msg.createdAt).toLocaleString()}</span>
                   <span className="text-xs font-bold text-primary uppercase tracking-widest">{msg.subject}</span>
                </div>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 text-gray-600 leading-relaxed italic">
                 "{msg.message}"
              </div>

              <div className="mt-6 flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                 <a href={`mailto:${msg.email}`} className="flex items-center gap-2 text-primary hover:bg-primary hover:text-white px-4 py-2 rounded-lg border border-primary transition-all">
                    <MailOpen size={18} /> Reply via Email
                 </a>
                 <button onClick={() => deleteMessage(msg._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                    <Trash2 size={20} />
                 </button>
              </div>
            </div>
          ))}

          {messages.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl italic text-gray-400 border border-dashed border-gray-200">No messages found.</div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ViewContacts;
