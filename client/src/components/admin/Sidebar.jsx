import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserSquare2, 
  Newspaper, 
  Image as ImageIcon, 
  FileText, 
  MessageSquare,
  Bell,
  Award,
  DollarSign,
  ChevronRight
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { title: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { title: 'Manage Students', path: '/admin/students', icon: Users },
    { title: 'Manage Teachers', path: '/admin/teachers', icon: UserSquare2 },
    { title: 'Notice Board', path: '/admin/notices', icon: Bell },
    { title: 'Principal Message', path: '/admin/principal', icon: Award },
    { title: 'Fee Structure', path: '/admin/fees', icon: DollarSign },
    { title: 'Gallery', path: '/admin/gallery', icon: ImageIcon },
    { title: 'Admission Requests', path: '/admin/admissions', icon: FileText },
    { title: 'Contact Messages', path: '/admin/messages', icon: MessageSquare },
  ];

  return (
    <aside className="w-64 bg-primary text-white sticky top-[64px] h-[calc(100vh-64px)] hidden md:block border-t border-white border-opacity-10">
      <div className="p-6">
        <h2 className="text-sm font-semibold text-secondary uppercase tracking-widest mb-6">Management</h2>
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all group ${
                location.pathname === item.path 
                  ? 'bg-secondary text-primary font-bold' 
                  : 'text-white hover:bg-white/20 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} />
                <span>{item.title}</span>
              </div>
              <ChevronRight size={16} className={`opacity-0 group-hover:opacity-100 transition-opacity ${location.pathname === item.path ? 'hidden' : ''}`} />
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
