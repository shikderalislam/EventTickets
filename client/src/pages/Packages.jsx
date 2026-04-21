import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import apiClient from '../lib/apiClient';
import { toast, Toaster } from 'sonner';

const bookingSchema = z.object({
  buyerName: z.string().min(1, 'Name is required'),
  buyerEmail: z.string().email('Invalid email'),
  buyerPhone: z.string().optional(),
  quantity: z.number().int().positive('Select quantity'),
  paymentType: z.enum(['full', 'deposit']),
});

const Packages = () => {
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [expandedAddOns, setExpandedAddOns] = useState(null);

  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      quantity: 1,
      paymentType: 'full',
    },
  });

  // Premium packages with all details
  const premiumPackages = [
    {
      id: 'wazobia',
      name: 'Wazobia',
      tagline: 'Flight + Hotel + Wristband',
      description: 'Designed for international guests who want everything handled — from landing to legacy.',
      price: 1995,
      earlyBirdPrice: 1795,
      icon: '✈️',
      color: 'from-blue-600 to-blue-900',
      features: [
        'Return flight from UK to Lagos',
        'Pickup & drop off from airport to official hotels and all events',
        '7-night hotel accommodation',
        'Official Afro Vista VIP wristband',
        'Private island & pool party',
        'VIP nightclub experiences',
        'Beach party',
        'Cultural & heritage tours',
        'Gala Night – African Night & Business Networking',
        'Exclusive Afro Vista welcome white party',
      ],
      payment: {
        fullPayment: 'Full payment',
        deposit: '30% deposit upfront, spread remaining over 6 months (0% interest)',
        deadline: 'Final payment due by 30 August 2026',
      },
    },
    {
      id: 'ibile',
      name: 'Ibile',
      tagline: 'Flight + Wristband',
      description: 'Perfect for guests arranging their own accommodation but wanting the full hosted experience.',
      price: 1695,
      earlyBirdPrice: 1495,
      icon: '🎵',
      color: 'from-purple-600 to-purple-900',
      features: [
        'Return flight from UK to Lagos',
        'Pickup & drop off from airport to official hotels',
        'Official Afro Vista VIP wristband',
        'Private island & pool party',
        'VIP nightclub experiences',
        'Beach party',
        'Cultural & heritage tours',
        'Gala Night – African Night & Business Networking',
        'Exclusive Afro Vista welcome white party',
      ],
      payment: {
        fullPayment: 'Full payment',
        deposit: '30% deposit upfront, spread remaining over 6 months (0% interest)',
        deadline: 'Final payment due by 30 August 2026',
      },
    },
    {
      id: 'badagry',
      name: 'Badagry',
      tagline: 'Hotel + Wristband',
      description: 'Perfect for guests arranging their own flights but wanting the full hosted experience.',
      price: 1395,
      earlyBirdPrice: 1195,
      icon: '🏛️',
      color: 'from-amber-600 to-amber-900',
      features: [
        '7-night hotel accommodation',
        'Pickup & drop off from official hotels and all events',
        'Official Afro Vista VIP wristband',
        'Private island & pool party',
        'VIP nightclub experiences',
        'Beach party',
        'Cultural & heritage tours',
        'Gala Night – African Night & Business Networking',
        'Exclusive Afro Vista welcome white party',
      ],
      payment: {
        fullPayment: 'Full payment',
        deposit: '30% deposit upfront, spread remaining over 6 months',
        deadline: 'Final payment due by 30 August 2026',
      },
    },
    {
      id: 'eko',
      name: 'Eko',
      tagline: 'Wristband Only',
      description: 'For Lagos-based guests and diaspora visitors arranging their own stay.',
      price: 595,
      earlyBirdPrice: 395,
      icon: '✨',
      color: 'from-yellow-600 to-yellow-900',
      features: [
        'Official Afro Vista VIP wristband',
        'Private island & pool party',
        'VIP nightclub experiences',
        'Beach party',
        'Cultural & heritage tours',
        'Gala Night – African Night & Business Networking',
        'Exclusive Afro Vista welcome white party',
      ],
      payment: {
        fullPayment: 'Full payment required at checkout',
        methods: 'Pay via PayPal (International) or Naira via bank transfer',
      },
    },
  ];

  const addOns = [
    { id: 1, name: 'Luxury Yacht Cruise', description: 'Cruise the Lagos lagoon in style', icon: '🛥️', price: 250 },
    { id: 2, name: 'Professional Photoshoot', description: 'Stunning shots across iconic Lagos locations', icon: '📸', price: 150 },
    { id: 3, name: 'Fashion & Styling', description: 'Curated styling experience with top designers', icon: '👗', price: 200 },
    { id: 4, name: 'Private Dining', description: 'Exclusive culinary experiences', icon: '🍽️', price: 180 },
    { id: 5, name: 'Business Mastermind Brunch', description: 'Network with industry leaders', icon: '💼', price: 120 },
  ];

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
      console.log('Using mock event data');
    }
  };

  const onSubmit = async (data) => {
    if (!selectedPackage) {
      toast.error('Please select a package');
      return;
    }

    setIsSubmitting(true);
    try {
      const bookingData = {
        buyerName: data.buyerName,
        buyerEmail: data.buyerEmail,
        buyerPhone: data.buyerPhone || '',
        packageName: selectedPackage.name,
        packagePrice: selectedPackage.price,
        quantity: data.quantity,
        paymentType: data.paymentType,
        totalAmount: (selectedPackage.price * data.quantity),
      };

      // Navigate to checkout page with booking data
      navigate('/checkout', { state: { bookingData } });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error preparing checkout. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const paymentType = watch('paymentType');
  const quantity = watch('quantity');

  return (
    <>
      <Helmet>
        <title>Packages - AfroVistaUK</title>
      </Helmet>
      <Toaster />

      <div className="min-h-screen bg-light dark:bg-dark px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          className="py-12 sm:py-20 text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-4">
            🎟️ Tickets & Packages
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            Choose Your Perfect Experience
          </p>
          <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300">
            All packages include access to the core Afro Vista Experience events. Premium experiences available as optional paid add-ons.
          </p>
        </motion.div>

        {/* Package Cards Grid */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {premiumPackages.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                className={`rounded-2xl overflow-hidden border-2 transition cursor-pointer transform hover:scale-105 backdrop-blur-sm ${
                  selectedPackage?.id === pkg.id
                    ? 'border-secondary bg-secondary/10 shadow-2xl'
                    : 'border-gray-200 dark:border-gray-700 hover:border-secondary/50'
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                onClick={() => setSelectedPackage(pkg)}
              >
                <div className={`bg-gradient-to-br ${pkg.color} p-6 text-white`}>
                  <div className="text-5xl mb-4">{pkg.icon}</div>
                  <h3 className="font-playfair text-3xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-sm opacity-90">{pkg.tagline}</p>
                </div>

                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-3xl font-bold text-secondary">£{pkg.price}</span>
                      <span className="text-sm text-gray-500 line-through">£{pkg.earlyBirdPrice + 300}</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Early Bird: £{pkg.earlyBirdPrice}
                    </p>
                  </div>

                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-6 line-clamp-2">
                    {pkg.description}
                  </p>

                  <button
                    className="w-full py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPackage(pkg);
                      setShowBookingForm(true);
                    }}
                  >
                    Reserve Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Selected Package Details */}
        {selectedPackage && !showBookingForm && (
          <motion.div
            className="max-w-4xl mx-auto mb-20 bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="font-playfair text-3xl font-bold text-primary mb-6">
              {selectedPackage.name} Package Details
            </h2>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-lg mb-4 text-primary">✅ What's Included</h3>
                <ul className="space-y-3">
                  {selectedPackage.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-secondary text-lg mt-0.5">✓</span>
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4 text-primary">💳 Payment Options</h3>
                <div className="space-y-4">
                  {selectedPackage.id === 'eko' ? (
                    <>
                      <div>
                        <p className="font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          {selectedPackage.payment.fullPayment}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {selectedPackage.payment.methods}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <p className="font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Full Payment
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          £{selectedPackage.price}
                        </p>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Instalment Plan
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {selectedPackage.payment.deposit}
                        </p>
                      </div>
                      <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded-lg">
                        <p className="text-sm text-blue-900 dark:text-blue-200">
                          📅 {selectedPackage.payment.deadline}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowBookingForm(true)}
              className="w-full py-4 bg-secondary text-dark font-bold rounded-lg hover:opacity-90 transition text-lg"
            >
              Proceed to Booking
            </button>
          </motion.div>
        )}

        {/* Booking Form */}
        {showBookingForm && selectedPackage && (
          <motion.div
            className="max-w-2xl mx-auto mb-20 bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="font-playfair text-3xl font-bold text-primary mb-6">
              Complete Your Booking
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name *</label>
                <input
                  {...register('buyerName')}
                  type="text"
                  placeholder="Your full name"
                  className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:outline-none focus:border-primary text-sm"
                />
                {errors.buyerName && <p className="text-red-600 text-sm mt-1">⚠️ {errors.buyerName.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Email Address *</label>
                <input
                  {...register('buyerEmail')}
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:outline-none focus:border-primary text-sm"
                />
                {errors.buyerEmail && <p className="text-red-600 text-sm mt-1">⚠️ {errors.buyerEmail.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Phone Number (Optional)</label>
                <input
                  {...register('buyerPhone')}
                  type="tel"
                  placeholder="+44 (0)123 456 7890"
                  className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:outline-none focus:border-primary text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Quantity</label>
                <input
                  {...register('quantity', { valueAsNumber: true })}
                  type="number"
                  min="1"
                  max="10"
                  className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:outline-none focus:border-primary text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Payment Type</label>
                <select
                  {...register('paymentType')}
                  className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:outline-none focus:border-primary text-sm"
                >
                  <option value="full">Full Payment</option>
                  {selectedPackage.id !== 'eko' && <option value="deposit">30% Deposit (6 months)</option>}
                </select>
              </div>

              {/* Price Summary */}
              <div className="bg-gradient-to-r from-primary to-secondary p-6 rounded-lg text-white">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Package Price:</span>
                    <span>£{selectedPackage.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quantity:</span>
                    <span>{quantity}</span>
                  </div>
                  {paymentType === 'deposit' && (
                    <div className="flex justify-between text-yellow-200 text-sm">
                      <span>Deposit (30%):</span>
                      <span>£{(selectedPackage.price * quantity * 0.3).toFixed(2)}</span>
                    </div>
                  )}
                </div>
                <div className="border-t border-white/30 pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>{paymentType === 'full' ? 'Total:' : 'Due Now:'}</span>
                    <span>
                      £{paymentType === 'full' 
                        ? (selectedPackage.price * quantity).toFixed(2)
                        : (selectedPackage.price * quantity * 0.3).toFixed(2)
                      }
                    </span>
                  </div>
                  {paymentType === 'deposit' && (
                    <p className="text-sm mt-2 opacity-90">
                      Remaining: £{(selectedPackage.price * quantity * 0.7).toFixed(2)} over 6 months (0% interest)
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:opacity-90 disabled:opacity-50 transition text-lg"
              >
                {isSubmitting ? '⏳ Processing...' : '✨ Complete Booking'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowBookingForm(false);
                  reset();
                }}
                className="w-full py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition font-semibold"
              >
                Cancel
              </button>
            </form>
          </motion.div>
        )}

        {/* Optional Add-Ons Section */}
        <motion.div
          className="max-w-7xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl font-bold text-primary mb-4 text-center">
            ✨ Elevate Your Experience
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 text-lg">
            Optional Add-Ons - Upgrade your trip with premium extras
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {addOns.map((addOn, idx) => (
              <motion.div
                key={addOn.id}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                onClick={() => setExpandedAddOns(expandedAddOns === addOn.id ? null : addOn.id)}
              >
                <div className="text-4xl mb-3">{addOn.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-primary">{addOn.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{addOn.description}</p>
                <div className="text-secondary font-bold text-lg">+£{addOn.price}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.section
          className="py-12 sm:py-20 bg-gradient-to-r from-primary to-secondary text-white text-center rounded-2xl mb-12 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold mb-4">
            🎉 Limited Early Bird Pricing Available!
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Book now and save up to £600 on select packages
          </p>
          <button
            onClick={() => {
              setSelectedPackage(null);
              setShowBookingForm(false);
              window.scrollTo(0, 0);
            }}
            className="px-8 py-4 bg-dark font-bold rounded-lg hover:bg-dark/90 transition text-lg"
          >
            Explore Packages
          </button>
        </motion.section>
      </div>
    </>
  );
};

export default Packages;
