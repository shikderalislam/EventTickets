import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../lib/apiClient';

const Sponsors = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await apiClient.get('/api/cms/sponsors');
        setContent(response.data.data);
      } catch (err) {
        setError('Failed to load sponsors content');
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

  const sponsors = content?.content?.sponsors || [
    { name: 'Gold Partner 1', tier: 'gold', icon: '👑' },
    { name: 'Gold Partner 2', tier: 'gold', icon: '👑' },
    { name: 'Silver Partner 1', tier: 'silver', icon: '🥈' },
    { name: 'Silver Partner 2', tier: 'silver', icon: '🥈' },
    { name: 'Bronze Partner 1', tier: 'bronze', icon: '🥉' },
    { name: 'Bronze Partner 2', tier: 'bronze', icon: '🥉' },
  ];

  const tiers = [
    {
      name: 'Gold',
      icon: '👑',
      color: 'from-yellow-500 to-yellow-400',
      description: 'Premium sponsorship with full branding',
      benefits: ['Logo on main stage', 'Premium booth', 'VIP passes', 'Media recognition'],
      sponsors: sponsors.filter(s => s.tier === 'gold')
    },
    {
      name: 'Silver',
      icon: '🥈',
      color: 'from-gray-400 to-gray-300',
      description: 'Standard sponsorship package',
      benefits: ['Logo visibility', 'Booth space', 'Passes included', 'Social media feature'],
      sponsors: sponsors.filter(s => s.tier === 'silver')
    },
    {
      name: 'Bronze',
      icon: '🥉',
      color: 'from-orange-600 to-orange-500',
      description: 'Entry-level sponsorship',
      benefits: ['Logo placement', 'Recognition', 'Event pass', 'Website listing'],
      sponsors: sponsors.filter(s => s.tier === 'bronze')
    },
  ];

  return (
    <>
      <Helmet>
        <title>Sponsors - AfroVistaUK</title>
      </Helmet>
      <div className="min-h-screen bg-light dark:bg-dark">
        {/* Hero */}
        <section className="bg-gradient-to-r from-primary to-secondary py-20 text-white">
          <div className="container mx-auto text-center">
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">Our Partners</h1>
            <p className="text-xl text-white/90">Supporting African culture and creativity</p>
          </div>
        </section>

        {/* Sponsorship Tiers */}
        <section className="container mx-auto py-20">
          {error ? (
            <div className="text-center text-red-600">{error}</div>
          ) : (
            <>
              {/* Tier Overview */}
              <div className="grid md:grid-cols-3 gap-8 mb-20">
                {tiers.map((tier, idx) => (
                  <div key={idx} className={`bg-gradient-to-br ${tier.color} p-8 rounded-lg text-white shadow-lg hover:shadow-xl transition transform hover:scale-105`}>
                    <div className="text-5xl mb-4">{tier.icon}</div>
                    <h3 className="font-playfair text-3xl font-bold mb-2">{tier.name}</h3>
                    <p className="mb-6 text-white/90">{tier.description}</p>
                    <div className="space-y-2 mb-6">
                      {tier.benefits.map((benefit, bidx) => (
                        <div key={bidx} className="flex items-center space-x-2">
                          <span>✓</span>
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full bg-white text-current font-bold py-2 rounded hover:bg-gray-100 transition">
                      Become a Partner
                    </button>
                  </div>
                ))}
              </div>

              {/* Sponsors by Tier */}
              {tiers.map((tier, tidx) => (
                tier.sponsors.length > 0 && (
                  <div key={tidx} className="mb-16">
                    <h2 className="font-playfair text-4xl font-bold text-primary mb-8 text-center">{tier.name} Sponsors</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                      {tier.sponsors.map((sponsor, sidx) => (
                        <div
                          key={sidx}
                          className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition flex flex-col items-center justify-center text-center min-h-40"
                        >
                          <div className="text-6xl mb-3">{sponsor.icon}</div>
                          <h4 className="font-bold text-lg text-primary">{sponsor.name}</h4>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              ))}
            </>
          )}
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-primary to-secondary py-16 text-white">
          <div className="container mx-auto text-center">
            <h2 className="font-playfair text-4xl font-bold mb-4">Become a Sponsor</h2>
            <p className="text-lg mb-8 text-white/90">Partner with us to reach thousands of culture enthusiasts</p>
            <button className="bg-white text-primary font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition">
              Contact Us
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export default Sponsors;
