import React, { useState, useEffect } from 'react';
import API from '../api/api';

const GalleryPage = () => {
  const [images, setImages] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const { data } = await API.get('/gallery');
        setImages(data);
      } catch (error) {
        console.error('Error fetching gallery:', error);
      }
    };
    fetchGallery();
  }, []);

  const categories = ['All', ...new Set(images.map(img => img.category))];
  const filteredImages = filter === 'All' ? images : images.filter(img => img.category === filter);

  return (
    <div className="bg-white pb-20">
      <section className="bg-primary py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our <span className="text-secondary">Gallery</span></h1>
          <p className="text-lg text-gray-300">Capturing moments of growth and joy at Elite School.</p>
        </div>
      </section>

      {/* Filter */}
      <section className="container mx-auto px-4 mt-12 mb-8 flex flex-wrap justify-center gap-4">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${filter === cat ? 'bg-primary text-white shadow-lg' : 'bg-light text-gray-500 hover:bg-gray-200'}`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Image Grid */}
      <section className="container mx-auto px-4">
        {filteredImages.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredImages.map((img) => (
              <div key={img._id} className="relative group overflow-hidden rounded-xl bg-gray-100 shadow-sm break-inside-avoid">
                <img 
                  src={img.image} 
                  alt={img.title} 
                  className="w-full h-auto object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                  <span className="text-secondary text-xs uppercase font-bold mb-1">{img.category}</span>
                  <h4 className="text-white font-bold">{img.title}</h4>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400 italic">No images available for the selected category.</div>
        )}
      </section>
    </div>
  );
};

export default GalleryPage;
