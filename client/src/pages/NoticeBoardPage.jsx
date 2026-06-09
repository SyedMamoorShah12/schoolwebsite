import React, { useState, useEffect } from 'react';
import API from '../api/api';
import { Bell, AlertTriangle, Calendar, BookOpen, DollarSign, PartyPopper, Info } from 'lucide-react';

const categoryConfig = {
  General:  { color: 'bg-blue-100 text-blue-700 border-blue-200',   icon: Info,          dot: 'bg-blue-500' },
  Exam:     { color: 'bg-purple-100 text-purple-700 border-purple-200', icon: BookOpen,   dot: 'bg-purple-500' },
  Fee:      { color: 'bg-green-100 text-green-700 border-green-200',  icon: DollarSign,   dot: 'bg-green-500' },
  Holiday:  { color: 'bg-yellow-100 text-yellow-700 border-yellow-200', icon: PartyPopper, dot: 'bg-yellow-500' },
  Event:    { color: 'bg-orange-100 text-orange-700 border-orange-200', icon: Calendar,   dot: 'bg-orange-500' },
  Urgent:   { color: 'bg-red-100 text-red-700 border-red-200',       icon: AlertTriangle, dot: 'bg-red-500' },
};

const NoticeBoardPage = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'General', 'Exam', 'Fee', 'Holiday', 'Event', 'Urgent'];

  useEffect(() => {
    API.get('/notices')
      .then(({ data }) => setNotices(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = activeFilter === 'All' ? notices : notices.filter(n => n.category === activeFilter);

  return (
    <div className="bg-light min-h-screen">
      {/* Page Header */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
              <Bell size={30} className="text-primary" />
            </div>
          </div>
          <p className="text-secondary uppercase tracking-widest text-sm font-semibold mb-2">Stay Informed</p>
          <h1 className="text-4xl md:text-5xl font-bold">Notice Board</h1>
          <p className="text-gray-300 mt-3 text-lg max-w-xl mx-auto">
            Official announcements, exam schedules, fee reminders, and school updates.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all ${
                activeFilter === cat
                  ? 'bg-primary text-white border-primary shadow-md'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200 text-gray-400 italic">
            No notices found in this category.
          </div>
        )}

        <div className="space-y-4 max-w-4xl mx-auto">
          {filtered.map((notice) => {
            const cfg = categoryConfig[notice.category] || categoryConfig.General;
            const Icon = cfg.icon;
            return (
              <div
                key={notice._id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex gap-5 hover:shadow-md transition-shadow group"
              >
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border ${cfg.color}`}>
                  <Icon size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className={`px-3 py-0.5 rounded-full text-xs font-bold border ${cfg.color}`}>
                      {notice.category}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Calendar size={12} />
                      {new Date(notice.date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                    {!notice.isActive && (
                      <span className="text-xs text-gray-300 font-semibold">• Expired</span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                    {notice.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed whitespace-pre-line">{notice.content}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default NoticeBoardPage;
