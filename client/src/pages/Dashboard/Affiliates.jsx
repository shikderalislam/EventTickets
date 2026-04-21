import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { toast } from 'sonner';

const Affiliates = () => {
  const [activeTab, setActiveTab] = useState('active');
  const [affiliates, setAffiliates] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      referralCode: 'JOHN123',
      totalReferrals: 45,
      totalEarnings: 675.50,
      status: 'Active',
      commissionRate: 0.1,
      joinedDate: '2025-12-01',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      referralCode: 'JANE456',
      totalReferrals: 28,
      totalEarnings: 420.25,
      status: 'Active',
      commissionRate: 0.1,
      joinedDate: '2025-11-15',
    },
  ]);

  const [pendingApplications] = useState([
    {
      id: 1,
      name: 'Alex Johnson',
      email: 'alex@example.com',
      businessName: 'Tech Events Pro',
      websiteUrl: 'https://techevents.com',
      marketingStrategy: 'Social media, email marketing, blog posts',
      expectedMonthlyReferrals: '50-100',
      appliedDate: '2026-04-18',
    },
    {
      id: 2,
      name: 'Maria Garcia',
      email: 'maria@example.com',
      businessName: 'Event Promoters Hub',
      websiteUrl: 'https://eventpromo.com',
      marketingStrategy: 'Instagram influencers, TikTok content',
      expectedMonthlyReferrals: '100+',
      appliedDate: '2026-04-19',
    },
  ]);

  const handleApproveApplication = (appId) => {
    toast.success('✅ Application approved! Affiliate account created.');
    // In real app, send to backend
  };

  const handleRejectApplication = (appId) => {
    toast.error('❌ Application rejected');
    // In real app, send to backend
  };

  const handlePayout = (affiliateId) => {
    toast.success('💰 Payout processed successfully!');
    // In real app, send to backend
  };

  const handleSuspend = (affiliateId) => {
    const updatedAffiliates = affiliates.map((aff) =>
      aff.id === affiliateId ? { ...aff, status: 'Suspended' } : aff
    );
    setAffiliates(updatedAffiliates);
    toast.warning('⚠️ Affiliate suspended');
  };

  const activeAffiliates = affiliates.filter((a) => a.status === 'Active');
  const suspendedAffiliates = affiliates.filter((a) => a.status === 'Suspended');

  return (
    <>
      <Helmet>
        <title>Affiliate Management - Dashboard</title>
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white mb-2">
            🤝 Affiliate Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Manage affiliates, approve applications, and track earnings</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl shadow-lg p-6">
            <div className="text-4xl mb-2">👥</div>
            <p className="text-white/80 text-sm mb-1">Active Affiliates</p>
            <p className="text-3xl font-bold">{activeAffiliates.length}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl shadow-lg p-6">
            <div className="text-4xl mb-2">💰</div>
            <p className="text-white/80 text-sm mb-1">Total Payouts</p>
            <p className="text-3xl font-bold">£{activeAffiliates.reduce((sum, a) => sum + a.totalEarnings, 0).toFixed(2)}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl shadow-lg p-6">
            <div className="text-4xl mb-2">📊</div>
            <p className="text-white/80 text-sm mb-1">Total Referrals</p>
            <p className="text-3xl font-bold">{activeAffiliates.reduce((sum, a) => sum + a.totalReferrals, 0)}</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl shadow-lg p-6">
            <div className="text-4xl mb-2">📝</div>
            <p className="text-white/80 text-sm mb-1">Pending Applications</p>
            <p className="text-3xl font-bold">{pendingApplications.length}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 border-b border-gray-200 dark:border-gray-700">
          {[
            { id: 'active', label: '✓ Active Affiliates', count: activeAffiliates.length },
            { id: 'pending', label: '⏳ Pending Applications', count: pendingApplications.length },
            { id: 'suspended', label: '⛔ Suspended', count: suspendedAffiliates.length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 font-semibold border-b-2 transition ${
                activeTab === tab.id
                  ? 'text-primary border-primary'
                  : 'text-gray-600 dark:text-gray-400 border-transparent hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Active Affiliates Tab */}
        {activeTab === 'active' && (
          <div className="space-y-4">
            {activeAffiliates.length === 0 ? (
              <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl shadow-lg p-12 text-center">
                <p className="text-2xl font-bold text-gray-600 dark:text-gray-400">No active affiliates yet</p>
              </div>
            ) : (
              activeAffiliates.map((affiliate) => (
                <div
                  key={affiliate.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{affiliate.name}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{affiliate.email}</p>
                    </div>
                    <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 px-4 py-2 rounded-full font-bold">
                      {affiliate.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs uppercase mb-1">Code</p>
                      <p className="font-mono font-bold text-gray-900 dark:text-white">{affiliate.referralCode}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs uppercase mb-1">Referrals</p>
                      <p className="font-bold text-gray-900 dark:text-white">{affiliate.totalReferrals}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs uppercase mb-1">Earnings</p>
                      <p className="font-bold text-green-600 dark:text-green-400">£{affiliate.totalEarnings.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs uppercase mb-1">Commission</p>
                      <p className="font-bold text-gray-900 dark:text-white">{(affiliate.commissionRate * 100).toFixed(0)}%</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs uppercase mb-1">Joined</p>
                      <p className="font-bold text-gray-900 dark:text-white">{new Date(affiliate.joinedDate).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handlePayout(affiliate.id)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition text-sm"
                    >
                      💰 Process Payout
                    </button>
                    <button
                      onClick={() => handleSuspend(affiliate.id)}
                      className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded-lg transition text-sm"
                    >
                      ⚠️ Suspend
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Pending Applications Tab */}
        {activeTab === 'pending' && (
          <div className="space-y-4">
            {pendingApplications.length === 0 ? (
              <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl shadow-lg p-12 text-center">
                <p className="text-2xl font-bold text-gray-600 dark:text-gray-400">No pending applications</p>
              </div>
            ) : (
              pendingApplications.map((app) => (
                <div
                  key={app.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border-l-4 border-orange-500 border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{app.name}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{app.email}</p>
                    </div>
                    <span className="bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 px-4 py-2 rounded-full font-bold text-sm">
                      Pending Review
                    </span>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Business Name</p>
                      <p className="text-gray-900 dark:text-white">{app.businessName}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Website</p>
                      <a
                        href={app.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {app.websiteUrl}
                      </a>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Marketing Strategy</p>
                      <p className="text-gray-900 dark:text-white">{app.marketingStrategy}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Expected Monthly Referrals</p>
                      <p className="text-gray-900 dark:text-white">{app.expectedMonthlyReferrals}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Applied On</p>
                      <p className="text-gray-900 dark:text-white">{new Date(app.appliedDate).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleApproveApplication(app.id)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition text-sm"
                    >
                      ✓ Approve
                    </button>
                    <button
                      onClick={() => handleRejectApplication(app.id)}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition text-sm"
                    >
                      ✕ Reject
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Suspended Tab */}
        {activeTab === 'suspended' && (
          <div>
            {suspendedAffiliates.length === 0 ? (
              <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl shadow-lg p-12 text-center">
                <p className="text-2xl font-bold text-gray-600 dark:text-gray-400">No suspended affiliates</p>
              </div>
            ) : (
              <div className="space-y-4">
                {suspendedAffiliates.map((affiliate) => (
                  <div
                    key={affiliate.id}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border-l-4 border-red-500 border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{affiliate.name}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{affiliate.email}</p>
                      </div>
                      <span className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 px-4 py-2 rounded-full font-bold">
                        Suspended
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Affiliates;
