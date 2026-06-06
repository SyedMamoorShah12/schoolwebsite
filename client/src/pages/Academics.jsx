import React from 'react';

const Academics = () => {
  const levels = [
    {
      title: 'Primary School (Grade 1-5)',
      description: 'Focusing on building foundational literacy, numeracy, and social skills through activity-based learning.',
      subjects: ['English', 'Mathematics', 'Science', 'Social Studies', 'Arts & Music']
    },
    {
      title: 'Middle School (Grade 6-8)',
      description: 'A transition towards critical thinking and independent study across a broader range of scientific and cultural subjects.',
      subjects: ['Physics', 'Chemistry', 'Biology', 'Advanced Math', 'Computer Science', 'Literature']
    },
    {
      title: 'High School (Grade 9-12)',
      description: 'Rigorous academic preparation for university entrance examinations and career guidance.',
      subjects: ['Calculus', 'World History', 'Economics', 'Business Studies', 'Psychology', 'Fine Arts']
    }
  ];

  return (
    <div className="bg-white pb-20">
      <section className="bg-primary py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4 tracking-tight">Academic <span className="text-secondary">Excellence</span></h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Our holistic curriculum is designed to challenge students and prepare them for a lifetime of success.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {levels.map((level, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-hover hover:shadow-xl transition-all duration-300 group">
              <div className="h-2 bg-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">{level.title}</h3>
                <p className="text-gray-600 mb-6">{level.description}</p>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 border-b pb-2">Key Subjects:</h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {level.subjects.map((sub, sIdx) => (
                      <li key={sIdx} className="text-sm text-gray-500 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span> {sub}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum Details */}
      <section className="container mx-auto px-4 mt-20 bg-light p-12 rounded-2xl">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-6 text-primary">Global <span className="text-secondary">Curriculum Standards</span></h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We follow an international curriculum that is regularly updated to include the latest educational pedagogical approaches. Our focus is not just on rote learning but on conceptual understanding and practical application.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex-shrink-0 flex items-center justify-center text-white">✓</div>
                <div>
                  <h5 className="font-bold">STEM Integrated Learning</h5>
                  <p className="text-sm text-gray-500">Science, Technology, Engineering, and Mathematics integrated across disciplines.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex-shrink-0 flex items-center justify-center text-white">✓</div>
                <div>
                  <h5 className="font-bold">Digital Literacy</h5>
                  <p className="text-sm text-gray-500">Comprehensive ICT curriculum from Grade 1 onwards.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1300&q=80" 
              alt="Curriculum" 
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
