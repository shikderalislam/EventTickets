import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useAuthStore } from '../store/authStore';
import apiClient from '../lib/apiClient';

const Affiliate = () => {
  const { isAuthenticated, user } = useAuthStore();
  const [referralCode, setReferralCode] = useState('');
  const [stats, setStats] = useState({ referrals: 0, earnings: 0 });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateReferralCode = async () => {
    if (!isAuthenticated) {
      alert('Please login to generate a referral code');
      return;
    }
    setLoading(true);
    try {
      const response = await apiClient.post('/api/affiliates/generate', {});
      setReferralCode(response.data.data.referralCode);
      setStats({
        referrals: response.data.data.totalReferrals || 0,
        earnings: response.data.data.totalEarnings || 0,
      });
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to generate referral code');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const referralLink = `${window.location.origin}/?ref=${referralCode}`;

  return (
    <>
      <Helmet>
        <title>Affiliate Program - AfroVistaUK</title>
      </Helmet>
      <div className="min-h-screen bg-light dark:bg-dark">
        {/* Hero */}
        <section className="bg-gradient-to-r from-primary to-secondary py-20 text-white">
          <div className="container mx-auto text-center">
            <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">Earn with AfroVista</h1>
            <p className="text-xl text-white/90">Join our affiliate program and earn commissions</p>
          </div>
        </section>

        {/* Program Benefits */}
        <section className="container mx-auto py-20">
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {[
              { icon: '💰', title: 'High Commissions', desc: '15% commission per referral' },
              { icon: '📈', title: 'Unlimited Earning', desc: 'No cap on monthly earnings' },
              { icon: '📊', title: 'Real-time Tracking', desc: 'Track referrals in dashboard' },
              { icon: '🎁', title: 'Bonuses', desc: 'Extra incentives for top performers' },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 p-6 rounded-lg text-center shadow-lg">
                <div className="text-4xl mb-3">{benefit.icon}</div>
                <h3 className="font-bold text-lg text-primary mb-2">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>

          {/* Referral Section */}
          <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-10 rounded-lg shadow-lg mb-16">
            {isAuthenticated ? (
              <>
                <h2 className="font-playfair text-3xl font-bold text-primary mb-6">Your Referral Code</h2>
                {referralCode ? (
                  <div className="space-y-6">
                    <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Your Referral Code:</p>
                      <p className="font-mono text-2xl font-bold text-primary mb-4">{referralCode}</p>
                      <button
                        onClick={() => copyToClipboard(referralCode)}
                        className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90 transition"
                      >
                        {copied ? '✓ Copied' : 'Copy Code'}
                      </button>
                    </div>

                    <div className="bg-gradient-to-r from-secondary/10 to-primary/10 p-6 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Your Referral Link:</p>
                      <p className="font-mono text-sm text-primary break-all mb-4">{referralLink}</p>
                      <button
                        onClick={() => copyToClipboard(referralLink)}
                        className="bg-secondary text-white px-4 py-2 rounded hover:bg-secondary/90 transition"
                      >
                        {copied ? '✓ Copied' : 'Copy Link'}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Referrals</p>
                        <p className="text-3xl font-bold text-blue-600">{stats.referrals}</p>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded text-center">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Earnings</p>
                        <p className="text-3xl font-bold text-green-600">£{stats.earnings.toFixed(2)}</p>
                      </div>
                    </div>

                    <button
                      onClick={generateReferralCode}
                      className="w-full bg-primary text-white font-bold py-3 rounded hover:bg-primary/90 transition"
                      disabled={loading}
                    >
                      {loading ? 'Refreshing...' : 'Refresh Stats'}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={generateReferralCode}
                    className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-primary/90 transition text-lg"
                    disabled={loading}
                  >
                    {loading ? 'Generating...' : 'Generate Your Referral Code'}
                  </button>
                )}
              </>
            ) : (
              <div className="text-center">
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">Sign in to start earning as an affiliate</p>
                <a
                  href="/login"
                  className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary/90 transition inline-block"
                >
                  Login to Get Started
                </a>
              </div>
            )}
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-gray-100 dark:bg-gray-900 py-20">
          <div className="container mx-auto">
            <h2 className="font-playfair text-4xl font-bold text-center text-primary mb-12">How It Works</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: '1', title: 'Sign Up', desc: 'Create your account' },
                { step: '2', title: 'Get Code', desc: 'Generate referral code' },
                { step: '3', title: 'Share', desc: 'Share with friends & networks' },
                { step: '4', title: 'Earn', desc: 'Get 15% per ticket sold' },
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-2xl mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-lg text-primary mb-2">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Affiliate;
