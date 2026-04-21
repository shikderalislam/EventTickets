import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../../lib/apiClient';

const CMSEditor = () => {
  const [section, setSection] = useState('hero');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const sections = [
    { id: 'hero', label: 'Hero Section' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'sponsors', label: 'Sponsors' },
    { id: 'gallery', label: 'Gallery' },
  ];

  useEffect(() => {
    fetchContent();
  }, [section]);

  const fetchContent = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(`/api/cms/${section}`);
      setContent(JSON.stringify(response.data.data.content || {}, null, 2));
    } catch (err) {
      console.error('Failed to fetch content:', err);
      setContent('');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const jsonContent = JSON.parse(content);
      await apiClient.put(`/api/cms/${section}`, { content: jsonContent });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      alert('Content saved successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Invalid JSON or failed to save');
    }
  };

  return (
    <>
      <Helmet>
        <title>CMS Editor - Dashboard</title>
      </Helmet>
      <div>
        <h1 className="font-playfair text-3xl font-bold text-primary mb-6">✏️ CMS Editor</h1>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 h-fit">
            <h3 className="font-bold text-lg text-primary mb-4">Sections</h3>
            <div className="space-y-2">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSection(s.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition ${section === s.id ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-primary hover:text-white'}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-primary">{sections.find(s => s.id === section)?.label}</h2>
              {saved && <span className="text-green-600 font-semibold">✓ Saved</span>}
            </div>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
              </div>
            ) : (
              <>
                <textarea value={content} onChange={(e) => setContent(e.target.value)} className="w-full h-96 px-4 py-2 border rounded-lg font-mono text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200" placeholder="Enter JSON content..." />
                <button onClick={handleSave} className="w-full mt-4 bg-primary text-white py-3 rounded-lg hover:bg-primary/90 transition font-bold">
                  Save Content
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CMSEditor;
