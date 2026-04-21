import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../../lib/apiClient';
import { toast } from 'sonner';

const UserReferrals = () => {
  const [affiliateData, setAffiliateData] = useState({
    referralCode: '',
    totalReferrals: 0,
    totalEarnings: 0,
    commission: 0.1,
  });
  const [referralHistory, setReferralHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchAffiliateData();
  }, []);

  const fetchAffiliateData = async () => {
    try {
      setLoading(true);
      // In a real app, fetch from backend
      // For now, we'll show placeholder data
      setAffiliateData({
        referralCode: 'AFRV' + Math.random().toString(36).substring(2, 8).toUpperCase(),
        totalReferrals: 0,
        totalEarnings: 0,
        commission: 0.1,
      });
      setReferralHistory([]);
    } catch (error) {
      console.error('Failed to fetch data:', error);
      toast.error('Failed to load referral data');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const referralLink = `${window.location.origin}/?ref=${affiliateData.referralCode}`;

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        <p className="mt-4 text-gray-600 dark:text-gray-400">Loading referral data...</p>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>My Referrals - AfroVistaUK</title>
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white mb-2">
            📊 My Referrals & Earnings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Track your affiliate referrals and earnings</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl shadow-lg p-6">
            <div className="text-4xl mb-2">👥</div>
            <p className="text-white/80 text-sm mb-1">Total Referrals</p>
            <p className="text-3xl font-bold">{affiliateData.totalReferrals}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl shadow-lg p-6">
            <div className="text-4xl mb-2">💰</div>
            <p className="text-white/80 text-sm mb-1">Total Earnings</p>
            <p className="text-3xl font-bold">£{affiliateData.totalEarnings.toFixed(2)}</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl shadow-lg p-6">
            <div className="text-4xl mb-2">📈</div>
            <p className="text-white/80 text-sm mb-1">Commission Rate</p>
            <p className="text-3xl font-bold">{(affiliateData.commission * 100).toFixed(0)}%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Referral Code & Link */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">🔗 Your Referral Code</h3>

            {/* Code */}
            <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Referral Code:</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={affiliateData.referralCode}
                  readOnly
                  className="flex-1 px-4 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg font-mono font-bold"
                />
                <button
                  onClick={() => copyToClipboard(affiliateData.referralCode)}
                  className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition font-semibold"
                >
                  {copied ? '✓' : '📋'}
                </button>
              </div>
            </div>

            {/* Link */}
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Referral Link:</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={referralLink}
                  readOnly
                  className="flex-1 px-4 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-sm"
                />
                <button
                  onClick={() => copyToClipboard(referralLink)}
                  className="bg-secondary text-white px-4 py-2 rounded-lg hover:bg-secondary/90 transition font-semibold"
                >
                  {copied ? '✓' : '📋'}
                </button>
              </div>
            </div>

            {/* Instructions */}
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                <span className="font-bold">💡 How to use:</span> Share your referral code or link with friends. When they book tickets using your code, you earn 10% commission!
              </p>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">ℹ️ How It Works</h3>

            <ol className="space-y-4">
              {[
                {
                  num: '1',
                  title: 'Share Your Link',
                  desc: 'Copy your referral link and share with friends on social media, email, or anywhere',
                },
                {
                  num: '2',
                  title: 'They Book Tickets',
                  desc: 'When someone clicks your link and books tickets, their purchase is linked to you',
                },
                {
                  num: '3',
                  title: 'You Earn',
                  desc: 'You receive 10% commission on their ticket purchases automatically',
                },
                {
                  num: '4',
                  title: 'Get Paid',
                  desc: 'Withdraw your earnings to your bank account monthly',
                },
              ].map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold flex-shrink-0">
                    {step.num}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">{step.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{step.desc}</p>
                  </div>
                </div>
              ))}
            </ol>
          </div>
        </div>

        {/* Referral History */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">📋 Referral History</h3>

          {referralHistory.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              <p className="text-lg">No referrals yet</p>
              <p className="text-sm mt-2">Start sharing your referral link to earn commissions!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-white">Name</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-white">Amount</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-white">Your Commission</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-900 dark:text-white">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {referralHistory.map((referral, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">{referral.name}</td>
                      <td className="px-4 py-3 text-gray-900 dark:text-white">£{referral.amount}</td>
                      <td className="px-4 py-3 font-bold text-green-600 dark:text-green-400">£{referral.commission}</td>
                      <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{referral.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default UserReferrals;
