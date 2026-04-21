import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import apiClient from '../lib/apiClient';

// Fallback mock data for offline mode
const MOCK_EVENT = {
  _id: '1',
  title: 'AFRO VISTA EXPERIENCE NIGERIA CHAPTER',
  description: 'Come for the culture. Stay for the crown. A premium 7-night cultural and entertainment journey built for international travellers who want to explore Nigeria in style, safety, and good company.',
  date: '2026-11-04T00:00:00.000Z',
  venue: 'Nigeria',
  price: 395,
  highlights: [
    'High-energy entertainment from international DJs',
    'Cultural immersion and heritage tours',
    'Luxury leisure experiences',
    'Global networking with creatives, founders, and professionals',
    'A community of stylish, open-minded travellers',
  ],
  faqs: [
    {
      question: 'What is Afro Vista Experience?',
      answer: 'Afro Vista Experience is a premium 7-night cultural and entertainment journey for international travellers who want to explore Nigeria in style, safety, and good company.',
    },
    {
      question: 'How long is the experience?',
      answer: '7 unforgettable nights of culture, music, luxury, and connection.',
    },
    {
      question: 'Who should attend?',
      answer: 'Professionals, creatives, founders, influencers, and diaspora from the UK, USA, Caribbean, Europe, Asia and Africa.',
    },
    {
      question: 'What is included?',
      answer: 'Accommodation, guided cultural tours, nightlife experiences, networking events, and premium entertainment.',
    },
    {
      question: 'What are the payment options?',
      answer: 'Full payment or flexible instalment plans available.',
    },
  ],
};

const Home = () => {
  const [event, setEvent] = useState(MOCK_EVENT);
  const [countdown, setCountdown] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvent();
  }, []);

  const fetchEvent = async () => {
    try {
      const response = await apiClient.get('/api/events');
      if (response.data.data?.length > 0) {
        setEvent(response.data.data[0]);
      }
    } catch (error) {
      console.log('📡 Using offline mock data...');
      setEvent(MOCK_EVENT);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const eventDate = new Date(event.date);
      const diff = eventDate - now;

      if (diff > 0) {
        setCountdown({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [event]);

  return (
    <>
      <Helmet>
        <title>Home - AfroVistaUK</title>
      </Helmet>

      {/* Hero Section */}
      <motion.section
        className="relative min-h-screen bg-gradient-to-br from-primary via-purple-800 to-dark text-light flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-20 md:pt-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="absolute inset-0 bg-black/40 z-0"></div>
        <div className="relative z-10 text-center w-full max-w-5xl">
          {/* Price Badge */}
          <motion.div
            className="inline-block bg-secondary/90 text-dark px-4 sm:px-6 py-2 sm:py-3 rounded-full font-bold mb-6 sm:mb-8 text-sm sm:text-base shadow-lg"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          >
            🎟️ Ticket prices start at just £{event.price}.00
          </motion.div>

          <motion.h1
            className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {event.title}
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl mb-4 sm:mb-6 text-gray-200 font-semibold leading-relaxed"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {event.description}
          </motion.p>

          <motion.div
            className="text-base sm:text-lg mb-8 sm:mb-12 text-secondary font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            04 - 11 November, 2026 • Nigeria
          </motion.div>

          {/* Countdown */}
          <motion.div
            className="flex justify-center gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-12 flex-wrap"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((item, idx) => (
              <div key={idx} className="bg-black/60 backdrop-blur px-3 sm:px-4 md:px-6 py-2 sm:py-3 rounded-lg border border-secondary/30">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-secondary">
                  {String(item.value || 0).padStart(2, '0')}
                </div>
                <div className="text-xs sm:text-sm text-gray-300 mt-1">{item.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex justify-center gap-3 sm:gap-4 flex-col sm:flex-row mb-8"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Link
              to="/packages"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-secondary text-dark font-bold rounded-lg hover:opacity-90 transition transform hover:scale-105 shadow-lg text-sm sm:text-base w-full sm:w-auto text-center"
            >
              🎫 Buy Tickets
            </Link>
            <Link
              to="/experience"
              className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-light text-light font-bold rounded-lg hover:bg-light hover:text-dark transition text-sm sm:text-base w-full sm:w-auto text-center"
            >
              Learn More
            </Link>
          </motion.div>

          {/* Tagline */}
          <motion.p
            className="text-lg sm:text-xl italic text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            "This is not a tour. This is a curated Afro-luxury experience."
          </motion.p>
        </div>
      </motion.section>

      {/* Why Afro Vista Section */}
      <motion.section
        className="py-12 sm:py-16 md:py-20 bg-light dark:bg-dark px-4 sm:px-6 lg:px-8"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="font-playfair text-3xl sm:text-4xl md:text-5xl mb-6 sm:mb-8 text-primary text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            💎 WHY AFRO VISTA?
          </motion.h2>

          <motion.p
            className="text-base sm:text-lg text-gray-700 dark:text-gray-300 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Because you deserve more than a basic holiday. Afro Vista Experience – Nigeria Chapter is a premium 7-night cultural and entertainment journey built for international travellers who want to explore Nigeria in style, safety, and good company. You don't have to figure anything out. We've already curated the best venues, experiences, and cultural moments. You just show up and live.
          </motion.p>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6">
            {event.highlights?.map((highlight, idx) => (
              <motion.div
                key={idx}
                className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-lg shadow-md hover:shadow-lg transition hover:border-secondary border border-transparent"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <span className="text-2xl sm:text-3xl flex-shrink-0">✨</span>
                  <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">{highlight}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Event Highlights */}
      <motion.section
        className="py-12 sm:py-16 md:py-20 bg-gray-50 dark:bg-gray-900 px-4 sm:px-6 lg:px-8"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="font-playfair text-3xl sm:text-4xl md:text-5xl mb-8 sm:mb-12 text-primary text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            📅 Event Highlights
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { name: 'Wazobia', icon: '🎭' },
              { name: 'Ibile', icon: '🎵' },
              { name: 'Badagry', icon: '🏛️' },
              { name: 'Eko', icon: '✨' },
            ].map((area, idx) => (
              <motion.div
                key={idx}
                className="bg-white dark:bg-dark p-6 sm:p-8 rounded-lg text-center hover:shadow-lg transition border border-transparent hover:border-secondary"
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="text-4xl sm:text-5xl mb-4">{area.icon}</div>
                <h3 className="font-playfair text-xl sm:text-2xl font-bold text-primary">{area.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* FAQ */}
      <motion.section
        className="py-12 sm:py-16 md:py-20 bg-light dark:bg-dark px-4 sm:px-6 lg:px-8"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-3xl mx-auto">
          <motion.h2
            className="font-playfair text-3xl sm:text-4xl md:text-5xl mb-8 sm:mb-12 text-primary text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            ❓ FAQ'S
          </motion.h2>

          <div className="space-y-3 sm:space-y-4">
            {event?.faqs?.map((faq, idx) => (
              <motion.details
                key={idx}
                className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer hover:shadow-lg transition group"
                initial={{ y: 10, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: idx * 0.05 }}
                viewport={{ once: true }}
              >
                <summary className="font-semibold text-base sm:text-lg text-primary hover:text-secondary transition list-none">
                  <div className="flex items-center justify-between">
                    <span>{faq.question}</span>
                    <span className="transform group-open:rotate-180 transition-transform text-secondary">▼</span>
                  </div>
                </summary>
                <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">{faq.answer}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-primary to-secondary text-light text-center px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-3xl mx-auto">
          <motion.h2
            className="font-playfair text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            🎉 Ready for an Unforgettable Experience?
          </motion.h2>

          <motion.p
            className="text-base sm:text-lg mb-6 sm:mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Limited tickets available - Secure your spot now!
          </motion.p>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/packages"
              className="inline-block px-6 sm:px-10 py-3 sm:py-4 bg-dark text-secondary font-bold rounded-lg hover:bg-dark/90 transition shadow-lg text-sm sm:text-base"
            >
              Get Your Tickets Now
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
};

export default Home;
