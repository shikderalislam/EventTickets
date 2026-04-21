import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../../lib/apiClient';
import { useAuthStore } from '../../store/authStore';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const UserAffiliate = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [affiliateStatus, setAffiliateStatus] = useState('not-applied'); // not-applied, applied, approved, rejected
  const [formData, setFormData] = useState({
    businessName: '',
    websiteUrl: '',
    socialMedia: '',
    marketingStrategy: '',
    expectedMonthlyReferrals: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAffiliateStatus();
  }, []);

  const checkAffiliateStatus = async () => {
    try {
      // In a real app, you'd fetch the actual status
      // For now, we'll assume not-applied
      setAffiliateStatus('not-applied');
    } catch (error) {
      console.error('Failed to check status:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.businessName || !formData.websiteUrl || !formData.marketingStrategy) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      // In a real app, you'd send this to the backend
      // For now, just show success
      toast.success('✅ Affiliate application submitted! We\'ll review it soon.');
      setAffiliateStatus('applied');
      
      // Reset form
      setFormData({
        businessName: '',
        websiteUrl: '',
        socialMedia: '',
        marketingStrategy: '',
        expectedMonthlyReferrals: '',
      });

      setTimeout(() => {
        navigate('/user-dashboard/referrals');
      }, 2000);
    } catch (error) {
      toast.error('Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Affiliate Program - AfroVistaUK</title>
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white mb-2">
            💼 Affiliate Program
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Earn commissions by referring friends to our events</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Benefits */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">✨ Program Benefits</h3>
              
              <div className="space-y-4">
                {[
                  { icon: '💰', title: 'High Commissions', desc: '10% per referral' },
                  { icon: '📈', title: 'Unlimited Earning', desc: 'No caps on earnings' },
                  { icon: '📊', title: 'Real-time Tracking', desc: 'Track all referrals live' },
                  { icon: '🎁', title: 'Bonuses', desc: 'Extra rewards for top performers' },
                ].map((benefit, idx) => (
                  <div key={idx} className="pb-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0 last:pb-0">
                    <div className="flex gap-3">
                      <span className="text-3xl">{benefit.icon}</span>
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white">{benefit.title}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Application Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {affiliateStatus === 'not-applied' ? '📝 Apply for Affiliate Program' : '✓ Application Status: ' + affiliateStatus}
              </h3>

              {affiliateStatus === 'not-applied' ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Applicant Info */}
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">📋 Your Information</p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Name: <span className="font-bold">{user?.name}</span></p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Email: <span className="font-bold">{user?.email}</span></p>
                  </div>

                  {/* Business Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Business Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Your business or content name"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                      required
                    />
                  </div>

                  {/* Website URL */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Website/Portfolio URL *
                    </label>
                    <input
                      type="url"
                      placeholder="https://yourwebsite.com"
                      value={formData.websiteUrl}
                      onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                      required
                    />
                  </div>

                  {/* Social Media */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Social Media Links
                    </label>
                    <input
                      type="text"
                      placeholder="Facebook, Instagram, Twitter, etc."
                      value={formData.socialMedia}
                      onChange={(e) => setFormData({ ...formData, socialMedia: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                    />
                  </div>

                  {/* Marketing Strategy */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Marketing Strategy *
                    </label>
                    <textarea
                      placeholder="How do you plan to promote our events? (Email, social media, content, etc.)"
                      value={formData.marketingStrategy}
                      onChange={(e) => setFormData({ ...formData, marketingStrategy: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary h-24 resize-none"
                      required
                    />
                  </div>

                  {/* Expected Referrals */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Expected Monthly Referrals
                    </label>
                    <select
                      value={formData.expectedMonthlyReferrals}
                      onChange={(e) => setFormData({ ...formData, expectedMonthlyReferrals: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                    >
                      <option value="">Select...</option>
                      <option value="1-10">1-10 per month</option>
                      <option value="10-50">10-50 per month</option>
                      <option value="50-100">50-100 per month</option>
                      <option value="100+">100+ per month</option>
                    </select>
                  </div>

                  {/* Terms */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <p className="text-sm text-blue-800 dark:text-blue-300">
                      ℹ️ By applying, you agree to our affiliate program terms. We will review your application and contact you within 24-48 hours.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 rounded-lg hover:shadow-lg disabled:opacity-50 transition"
                    >
                      {isSubmitting ? '⏳ Submitting...' : '🚀 Submit Application'}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/user-dashboard')}
                      className="flex-1 bg-gray-400 text-white font-bold py-3 rounded-lg hover:bg-gray-500 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-12">
                  <p className="text-6xl mb-4">✓</p>
                  <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Application Submitted!</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">We'll review your application and get back to you soon.</p>
                  <button
                    onClick={() => navigate('/user-dashboard')}
                    className="bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-primary/90 transition"
                  >
                    ← Back to Dashboard
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserAffiliate;
