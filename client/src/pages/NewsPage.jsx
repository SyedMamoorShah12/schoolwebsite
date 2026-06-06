import React, { useState, useEffect } from 'react';
import API from '../api/api';

const NewsPage = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const { data } = await API.get('/news');
        setNews(data);
      } catch (error) {
        console.error('Error fetching news:', error);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="bg-white pb-20">
      <section className="bg-primary py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">News & <span className="text-secondary">Events</span></h1>
          <p className="text-lg text-gray-300">Stay up to date with the latest school highlights.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 mt-16 max-w-6xl">
        <div className="space-y-12">
          {news.length > 0 ? (
            news.map((item) => (
              <div key={item._id} className="flex flex-col md:flex-row gap-8 bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="md:w-1/3 h-64 md:h-auto shrink-0 relative">
                  <img 
                    src={item.image || "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1351&q=80"} 
                    alt={item.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-secondary text-primary px-3 py-1 rounded-md font-bold text-xs uppercase tracking-widest">
                    {item.category}
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <p className="text-gray-400 text-sm mb-2">{new Date(item.date).toLocaleDateString()}</p>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <div className="mt-auto">
                    <button className="text-primary font-bold hover:text-secondary flex items-center gap-2">
                      Read Full Article <span className="text-xl">→</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 text-gray-500 italic bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
              No recent news or events found.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default NewsPage;
