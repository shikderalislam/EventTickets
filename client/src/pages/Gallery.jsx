import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../lib/apiClient';

const Gallery = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await apiClient.get('/api/cms/gallery');
        setContent(response.data.data);
      } catch (err) {
        setError('Failed to load gallery content');
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  const galleryImages = content?.content?.images || [
    { id: 1, title: 'Event Moment 1', category: 'performances', image: '🎭' },
    { id: 2, title: 'Event Moment 2', category: 'crowd', image: '👥' },
    { id: 3, title: 'Event Moment 3', category: 'performances', image: '🎤' },
    { id: 4, title: 'Event Moment 4', category: 'stage', image: '🎪' },
    { id: 5, title: 'Event Moment 5', category: 'crowd', image: '🎉' },
    { id: 6, title: 'Event Moment 6', category: 'stage', image: '✨' },
  ];

  const categories = ['all', ...new Set(galleryImages.map(img => img.category))];
  const filteredImages = filterCategory === 'all' ? galleryImages : galleryImages.filter(img => img.category === filterCategory);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Gallery - AfroVistaUK</title>
      </Helmet>
      <div className="min-h-screen bg-light dark:bg-dark">
        {/* Hero */}
        <section className="bg-gradient-to-r from-primary via-secondary to-primary py-20 text-white">
          <div className="container mx-auto text-center">
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">Gallery</h1>
            <p className="text-xl text-white/90">Relive unforgettable moments from our events</p>
          </div>
        </section>

        {/* Filters */}
        <section className="container mx-auto py-12">
          <div className="flex justify-center gap-3 flex-wrap mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-6 py-2 rounded-full font-semibold transition capitalize ${
                  filterCategory === cat
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-primary hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          {error ? (
            <div className="text-center text-red-600">{error}</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredImages.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className="group relative h-64 rounded-lg overflow-hidden cursor-pointer shadow-lg hover:shadow-xl transition transform hover:scale-105"
                >
                  <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-7xl group-hover:scale-110 transition">
                    {img.image}
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 transition text-2xl">🔍</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 text-white opacity-0 group-hover:opacity-100 transition">
                    <p className="font-semibold">{img.title}</p>
                    <p className="text-xs text-gray-300 capitalize">{img.category}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="bg-white dark:bg-gray-900 rounded-lg max-w-2xl w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-playfair text-2xl font-bold text-primary">{selectedImage.title}</h3>
              <button onClick={() => setSelectedImage(null)} className="text-2xl">✕</button>
            </div>
            <div className="bg-gradient-to-br from-primary to-secondary h-96 flex items-center justify-center text-8xl rounded-lg">
              {selectedImage.image}
            </div>
            <p className="mt-4 text-gray-600 dark:text-gray-400 capitalize">Category: {selectedImage.category}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
