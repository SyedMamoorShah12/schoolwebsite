import React, { useState, useEffect } from 'react';
import API from '../api/api';

const PrincipalMessagePage = () => {
  const [principal, setPrincipal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/principal')
      .then(({ data }) => setPrincipal(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-light min-h-screen">
      {/* Page Header */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-secondary uppercase tracking-widest text-sm font-semibold mb-2">Leadership</p>
          <h1 className="text-4xl md:text-5xl font-bold">Principal's Message</h1>
          <p className="text-gray-300 mt-3 text-lg max-w-xl mx-auto">
            A message from our school leader.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : principal ? (
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/3 bg-gray-50 flex flex-col items-center p-8 border-b md:border-b-0 md:border-r border-gray-100">
               <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg mb-6">
                 <img
                   src={principal.image || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"}
                   alt={principal.name}
                   className="w-full h-full object-cover"
                 />
               </div>
               <h2 className="text-2xl font-bold text-gray-900 text-center">{principal.name}</h2>
               <p className="text-primary font-semibold text-center mt-1">{principal.title}</p>
               {principal.qualifications && (
                 <p className="text-sm text-gray-500 text-center mt-3 bg-white px-4 py-2 rounded-lg border border-gray-200">
                   {principal.qualifications}
                 </p>
               )}
            </div>
            <div className="md:w-2/3 p-8 md:p-12 flex flex-col justify-center">
              <div className="text-6xl text-secondary opacity-50 mb-4 leading-none select-none">"</div>
              <div className="text-gray-600 leading-relaxed space-y-4 whitespace-pre-line text-lg italic">
                {principal.message}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200 text-gray-400 italic">
            Principal's message will be updated soon.
          </div>
        )}
      </div>
    </div>
  );
};

export default PrincipalMessagePage;
