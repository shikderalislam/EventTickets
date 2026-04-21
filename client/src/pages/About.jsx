import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../lib/apiClient';

const About = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await apiClient.get('/api/cms/about');
        setContent(response.data.data);
      } catch (err) {
        setError('Failed to load about content');
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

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
        <title>About - AfroVistaUK</title>
      </Helmet>
      <div className="min-h-screen bg-light dark:bg-dark">
        {/* Hero */}
        <section className="bg-gradient-to-r from-secondary to-primary py-20 text-white">
          <div className="container mx-auto text-center">
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">About AfroVista</h1>
            <p className="text-xl text-white/90">Celebrating African culture on the global stage</p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="container mx-auto py-20">
          {error ? (
            <div className="text-center text-red-600">{error}</div>
          ) : content?.content ? (
            <div className="max-w-5xl mx-auto">
              {content.content.story && (
                <div className="mb-16">
                  <h2 className="font-playfair text-4xl font-bold text-primary mb-8">Our Story</h2>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">{content.content.story}</p>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-12 my-16">
                {content.content.mission && (
                  <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
                    <h3 className="font-playfair text-2xl font-bold text-primary mb-4">🎯 Our Mission</h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{content.content.mission}</p>
                  </div>
                )}
                {content.content.vision && (
                  <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
                    <h3 className="font-playfair text-2xl font-bold text-secondary mb-4">✨ Our Vision</h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{content.content.vision}</p>
                  </div>
                )}
              </div>

              {content.content.values && content.content.values.length > 0 && (
                <div className="my-16">
                  <h2 className="font-playfair text-4xl font-bold text-primary mb-8 text-center">Our Values</h2>
                  <div className="grid md:grid-cols-3 gap-8">
                    {content.content.values.map((value, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-5xl mb-4">💎</div>
                        <h4 className="font-bold text-lg text-primary mb-2">{value}</h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">We believe in {value.toLowerCase()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center text-gray-600 dark:text-gray-400">No about content available</div>
          )}
        </section>
      </div>
    </>
  );
};

export default About;
