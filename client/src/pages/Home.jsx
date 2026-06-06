import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/api';
import { GraduationCap, Users, BookOpen, Award } from 'lucide-react';

const Home = () => {
  const [news, setNews] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [stats, setStats] = useState({ students: 0, teachers: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [newsRes, teachersRes, studentsRes] = await Promise.all([
          API.get('/news'),
          API.get('/teachers'),
          API.get('/students'),
        ]);
        setNews(newsRes.data.slice(0, 3));
        setTeachers(teachersRes.data.slice(0, 4));
        setStats({
          students: studentsRes.data.length || 1200,
          teachers: teachersRes.data.length || 50,
        });
      } catch (error) {
        console.error('Error fetching home data:', error);
      }
    };
    fetchData();
  }, []);

  const highlights = [
    {
      icon: Award,
      value: '100%',
      label: 'Excellence Results',
      desc: 'Our students consistently achieve top marks in national and international examinations.',
    },
    {
      icon: Users,
      value: `${stats.teachers}+`,
      label: 'Expert Teachers',
      desc: 'Dedicated professionals committed to nurturing every student\'s unique potential.',
    },
    {
      icon: GraduationCap,
      value: `${stats.students}+`,
      label: 'Enrolled Students',
      desc: 'A thriving, diverse student community learning together every day.',
    },
    {
      icon: BookOpen,
      value: '20+',
      label: 'Years of Excellence',
      desc: 'Two decades of shaping future leaders with world-class education.',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-primary opacity-75 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523050853064-90a8a3a9a16f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')" }}
        ></div>
        <div className="relative z-20 px-4 max-w-4xl mx-auto">
          <p className="text-secondary uppercase tracking-widest text-sm font-semibold mb-4">Welcome to Elite School</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Shaping Futures, <span className="text-secondary">One Student</span> at a Time
          </h1>
          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-gray-200">
            Elite School provides world-class education focused on academic excellence, character building, and innovative learning.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/admissions" className="btn-secondary text-lg px-8 py-3 rounded-lg font-bold shadow-xl hover:shadow-2xl active:scale-95 transition-all">
              Apply Now
            </Link>
            <Link to="/about" className="border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-bold hover:bg-white hover:text-primary transition-all active:scale-95">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Stats / Highlights */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center transform hover:-translate-y-2 transition-transform duration-300 group">
                <div className="w-16 h-16 bg-primary group-hover:bg-secondary text-white flex items-center justify-center rounded-full mx-auto mb-4 transition-colors duration-300">
                  <item.icon size={28} />
                </div>
                <h3 className="text-3xl font-bold text-primary mb-1">{item.value}</h3>
                <p className="font-semibold text-gray-800 mb-2">{item.label}</p>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News/Events Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-secondary font-semibold uppercase tracking-widest text-sm mb-2">From the School</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Latest <span className="text-primary underline decoration-secondary underline-offset-8">News & Events</span>
          </h2>
          <p className="text-gray-500 mb-12 max-w-xl mx-auto">Stay updated with the recent happenings at Elite School.</p>

          {news.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {news.map((item) => (
                <div key={item._id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 text-left group hover:shadow-md transition-shadow">
                  {item.image && (
                    <div className="h-48 overflow-hidden">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-primary bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">{item.category}</span>
                      <span className="text-xs text-gray-400">{new Date(item.date).toLocaleDateString()}</span>
                    </div>
                    <h3 className="text-lg font-bold mt-2 mb-3 text-gray-900 line-clamp-2">{item.title}</h3>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-3">{item.description}</p>
                    <Link to="/news" className="text-primary font-semibold hover:text-secondary transition text-sm flex items-center gap-1">
                      Read More <span className="text-lg">→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 py-16">
              <p className="text-gray-400 italic">No news items to display at the moment. Check back soon!</p>
            </div>
          )}

          <div className="mt-12">
            <Link to="/news" className="btn-primary px-10 py-3 rounded-xl">View All News & Events</Link>
          </div>
        </div>
      </section>

      {/* Our Faculty Section */}
      {teachers.length > 0 && (
        <section className="py-20 bg-light">
          <div className="container mx-auto px-4 text-center">
            <p className="text-secondary font-semibold uppercase tracking-widest text-sm mb-2">Meet Our Team</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our <span className="text-primary">Dedicated Faculty</span></h2>
            <p className="text-gray-500 mb-12 max-w-xl mx-auto">Experts committed to inspiring the next generation.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teachers.map((teacher) => (
                <div key={teacher._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-shadow">
                  <div className="h-56 overflow-hidden">
                    <img
                      src={teacher.image || "https://images.unsplash.com/photo-1544717297-fa95b3ee21f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80"}
                      alt={teacher.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-bold text-gray-900 text-lg">{teacher.name}</h3>
                    <p className="text-secondary font-semibold text-sm mt-1">{teacher.subject}</p>
                    <p className="text-gray-400 text-xs mt-1">{teacher.experience} yrs experience</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12">
              <Link to="/faculty" className="btn-primary px-10 py-3 rounded-xl">View All Faculty</Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA / Admissions Banner */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Join <span className="text-secondary">Elite School?</span></h2>
          <p className="text-gray-300 mb-8 text-lg">Enroll your child today and give them the best start in life.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/admissions" className="btn-secondary px-10 py-3 rounded-xl text-lg font-bold shadow-xl active:scale-95 transition-all">
              Apply for Admission
            </Link>
            <Link to="/contact" className="border-2 border-white text-white px-10 py-3 rounded-xl text-lg font-bold hover:bg-white hover:text-primary transition-all active:scale-95">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 text-center">
          <p className="text-secondary font-semibold uppercase tracking-widest text-sm mb-2">Testimonials</p>
          <h2 className="text-3xl font-bold mb-12">What Our <span className="text-primary">Parents Say</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm italic text-gray-600 text-left">
              <div className="text-4xl text-secondary mb-4">"</div>
              Elite School has transformed my child. Not just academically, but her confidence has grown tremendously.
              <p className="mt-4 not-italic font-bold text-primary">— Sarah J., Parent</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm italic text-gray-600 text-left">
              <div className="text-4xl text-secondary mb-4">"</div>
              The discipline and focus on character building is what sets this school apart from everyone else.
              <p className="mt-4 not-italic font-bold text-primary">— Michael R., Parent</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
