import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../../lib/apiClient';
import { useAuthStore } from '../../store/authStore';
import { toast } from 'sonner';

const UserDashboardHome = () => {
  const { user } = useAuthStore();
  const [stats, setStats] = useState({
    totalTickets: 0,
    totalSpent: 0,
    upcomingEvents: 0,
    affiliateStatus: 'Not Applied',
  });
  const [upcomingTickets, setUpcomingTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const [bookingsRes, eventsRes] = await Promise.all([
        apiClient.get('/bookings'),
        apiClient.get('/events'),
      ]);

      const userBookings = bookingsRes.data.data || [];
      const allEvents = eventsRes.data.data || [];

      const totalTickets = userBookings.reduce((sum, b) => sum + b.quantity, 0);
      const totalSpent = userBookings.reduce((sum, b) => sum + b.totalAmount, 0);
      const upcoming = allEvents.filter((e) => new Date(e.date) > new Date()).length;

      setStats({
        totalTickets,
        totalSpent,
        upcomingEvents: upcoming,
        affiliateStatus: 'Not Applied',
      });

      // Get user's upcoming event tickets
      const upcomingUserTickets = userBookings
        .filter(b => {
          const event = allEvents.find(e => e._id === b.eventId);
          return event && new Date(event.date) > new Date();
        })
        .slice(0, 3);

      setUpcomingTickets(upcomingUserTickets);
    } catch (error) {
      console.error('Failed to fetch user data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      label: 'Total Tickets',
      value: stats.totalTickets,
      icon: '🎫',
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Total Spent',
      value: `£${stats.totalSpent.toFixed(2)}`,
      icon: '💷',
      color: 'from-green-500 to-green-600',
    },
    {
      label: 'Upcoming Events',
      value: stats.upcomingEvents,
      icon: '📅',
      color: 'from-purple-500 to-purple-600',
    },
    {
      label: 'Affiliate Status',
      value: stats.affiliateStatus,
      icon: '💼',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        <p className="mt-4 text-gray-600 dark:text-gray-400">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>My Dashboard - AfroVistaUK</title>
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white mb-2">
            👋 Welcome, {user?.name?.split(' ')[0]}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your tickets and explore affiliate opportunities</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, idx) => (
            <div
              key={idx}
              className={`relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-10`}></div>
              
              <div className="relative p-6 text-white">
                <div className="absolute top-0 right-0 text-6xl opacity-10 translate-x-4 -translate-y-4">
                  {stat.icon}
                </div>
                
                <div className="relative z-10">
                  <p className="text-white/80 text-sm font-semibold uppercase tracking-wider mb-2">
                    {stat.label}
                  </p>
                  <p className="text-4xl font-bold">{stat.value}</p>
                </div>
              </div>

              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} -z-10`}></div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Tickets */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">🎫 Your Upcoming Tickets</h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Events you have tickets for</p>
            </div>

            {upcomingTickets.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                <p className="text-lg">No upcoming tickets yet</p>
                <p className="text-sm mt-2">Browse events to get started!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingTickets.map((ticket) => (
                  <div
                    key={ticket._id}
                    className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-md transition"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white">{ticket.buyerName}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{ticket.buyerEmail}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        ticket.status === 'confirmed'
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                      }`}>
                        {ticket.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600 dark:text-gray-400 text-xs">Quantity</p>
                        <p className="font-bold text-gray-900 dark:text-white">{ticket.quantity}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400 text-xs">Amount</p>
                        <p className="font-bold text-gray-900 dark:text-white">£{ticket.totalAmount.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400 text-xs">Type</p>
                        <p className="font-bold text-gray-900 dark:text-white">{ticket.paymentType}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            {/* Affiliate Card */}
            <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl shadow-lg p-6 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 opacity-10 text-6xl">💼</div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-3">Earn with Affiliate</h3>
                <p className="text-white/90 mb-4">Share your referral link and earn commissions on ticket sales!</p>
                <button className="w-full bg-white text-primary font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition">
                  🚀 Apply Now
                </button>
              </div>
            </div>

            {/* Help Card */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">ℹ️ Quick Info</h3>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <li className="flex gap-2">
                  <span>📋</span>
                  <span>View all your ticket bookings in "My Tickets"</span>
                </li>
                <li className="flex gap-2">
                  <span>💼</span>
                  <span>Join our affiliate program and start earning</span>
                </li>
                <li className="flex gap-2">
                  <span>📊</span>
                  <span>Track your referral earnings in real-time</span>
                </li>
                <li className="flex gap-2">
                  <span>💰</span>
                  <span>Earn 10% commission on each referral</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserDashboardHome;
