import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Experience', href: '/experience' },
        { label: 'Packages', href: '/packages' },
        { label: 'Gallery', href: '/gallery' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Sponsors', href: '/sponsors' },
        { label: 'Contact', href: '#' },
        { label: 'Blog', href: '#' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms of Service', href: '#' },
        { label: 'Cookie Policy', href: '#' },
        { label: 'Disclaimer', href: '#' },
      ],
    },
  ];

  const socialLinks = [
    { icon: '𝕏', label: 'Twitter', href: '#' },
    { icon: '📷', label: 'Instagram', href: '#' },
    { icon: '👍', label: 'Facebook', href: '#' },
    { icon: '🎵', label: 'TikTok', href: '#' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <footer className="bg-gradient-to-b from-dark to-dark/95 text-light border-t border-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <motion.div
          className="py-12 sm:py-16 md:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <h3 className="font-playfair text-2xl sm:text-3xl font-bold">
                Afro<span className="text-secondary">Vista</span>UK
              </h3>
            </Link>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6">
              Premier African event ticketing platform celebrating vibrant culture, music, and unforgettable experiences.
            </p>
            {/* Social Links Mobile Centered */}
            <div className="sm:hidden flex justify-start gap-4">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary hover:bg-secondary hover:text-dark transition"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Sections */}
          {footerSections.map((section, sectionIdx) => (
            <motion.div
              key={sectionIdx}
              variants={itemVariants}
              className="sm:col-span-1"
            >
              <h4 className="font-semibold text-base sm:text-lg mb-4 text-light">
                {section.title}
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                {section.links.map((link, idx) => (
                  <motion.li
                    key={idx}
                    whileHover={{ x: 5 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-secondary transition text-sm sm:text-base"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Social Links Desktop */}
          <motion.div variants={itemVariants} className="hidden sm:block lg:col-span-1">
            <h4 className="font-semibold text-lg mb-4 text-light">Follow Us</h4>
            <div className="flex flex-col gap-3">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  className="flex items-center gap-3 text-gray-400 hover:text-secondary transition group"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-xl group-hover:scale-110 transition">{social.icon}</span>
                  <span className="text-sm">{social.label}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          className="border-y border-gray-700 py-8 sm:py-12 my-8 sm:my-12"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-lg sm:text-xl font-semibold mb-4">📬 Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">
              Get exclusive updates about upcoming events and special offers
            </p>
            <form className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-light placeholder-gray-500 focus:outline-none focus:border-secondary text-sm"
              />
              <button
                type="submit"
                className="px-4 sm:px-6 py-2 bg-secondary text-dark font-semibold rounded-lg hover:opacity-90 transition text-sm sm:text-base"
              >
                Subscribe
              </button>
            </form>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          className="border-t border-gray-700 py-6 sm:py-8 text-center"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-gray-400 text-xs sm:text-sm">
            &copy; {currentYear} <span className="font-semibold text-light">AfroVistaUK</span>. All rights reserved. | 
            <a href="#" className="hover:text-secondary transition ml-2">Privacy</a> • 
            <a href="#" className="hover:text-secondary transition ml-2">Terms</a>
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Designed with ❤️ for cultural celebration
          </p>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>
    </footer>
  );
};

export default Footer;
