import React, { useState, useEffect } from 'react';
import API from '../api/api';

const Faculty = () => {
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const { data } = await API.get('/teachers');
        setTeachers(data);
      } catch (error) {
        console.error('Error fetching teachers:', error);
      }
    };
    fetchTeachers();
  }, []);

  return (
    <div className="bg-white pb-20">
      <section className="bg-primary py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Dedicated <span className="text-secondary">Faculty</span></h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Meet the experts committed to inspiring the next generation.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.length > 0 ? (
            teachers.map((teacher) => (
              <div key={teacher._id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 group">
                <div className="relative overflow-hidden h-64">
                  <img 
                    src={teacher.image || "https://images.unsplash.com/photo-1544717297-fa95b3ee21f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80"} 
                    alt={teacher.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{teacher.name}</h3>
                  <p className="text-secondary font-semibold text-sm mb-3">{teacher.subject}</p>
                  <p className="text-gray-500 text-xs italic">{teacher.qualification}</p>
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-gray-600 text-sm">Experience: {teacher.experience} years</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            // Placeholder/Skeleton if no teachers found
            <div className="col-span-full text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
              <p className="text-gray-400">Our faculty directory is currently being updated. Please check back soon.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Faculty;
