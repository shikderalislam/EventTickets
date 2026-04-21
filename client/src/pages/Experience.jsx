import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../lib/apiClient';

const Experience = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await apiClient.get('/api/cms/experience');
        setContent(response.data.data);
      } catch (err) {
        setError('Failed to load experience content');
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
        <title>Experience - AfroVistaUK</title>
      </Helmet>
      <div className="min-h-screen bg-light dark:bg-dark">
        {/* Hero */}
        <section className="bg-gradient-to-r from-primary to-secondary py-20 text-white">
          <div className="container mx-auto text-center">
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">Experience AfroVista</h1>
            <p className="text-xl text-white/90">Immerse yourself in premium African cultural entertainment</p>
          </div>
        </section>

        {/* Content */}
        <section className="container mx-auto py-20">
          {error ? (
            <div className="text-center text-red-600">{error}</div>
          ) : content?.content ? (
            <div className="max-w-4xl mx-auto">
              <div className="prose dark:prose-invert max-w-none">
                {content.content.title && (
                  <h2 className="font-playfair text-4xl font-bold text-primary mb-6">{content.content.title}</h2>
                )}
                {content.content.description && (
                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">{content.content.description}</p>
                )}
                {content.content.highlights && content.content.highlights.length > 0 && (
                  <div className="grid md:grid-cols-3 gap-6 my-12">
                    {content.content.highlights.map((highlight, idx) => (
                      <div key={idx} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                        <h3 className="font-bold text-primary mb-3 text-lg">{highlight.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{highlight.description}</p>
                      </div>
                    ))}
                  </div>
                )}
                {content.content.features && content.content.features.length > 0 && (
                  <div className="mt-12">
                    <h3 className="font-playfair text-3xl font-bold text-primary mb-6">What Makes Us Special</h3>
                    <ul className="space-y-4">
                      {content.content.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center space-x-3">
                          <span className="text-secondary text-2xl">✨</span>
                          <span className="text-gray-700 dark:text-gray-300 text-lg">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-600 dark:text-gray-400">No experience content available</div>
          )}
        </section>
      </div>
    </>
  );
};

export default Experience;
