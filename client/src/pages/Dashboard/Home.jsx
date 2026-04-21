import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../../lib/apiClient';
import { toast } from 'sonner';

const DashboardHome = () => {
  const [stats, setStats] = useState({
    totalTicketsSold: 0,
    revenue: 0,
    upcomingEvents: 0,
    recentBookings: 0,
  });
  const [bookings, setBookings] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [eventsRes, bookingsRes] = await Promise.all([
        apiClient.get('/events'),
        apiClient.get('/bookings'),
      ]);

      const eventsList = eventsRes.data.data || [];
      const allBookings = bookingsRes.data.data || [];

      const totalSold = allBookings.reduce((sum, b) => sum + b.quantity, 0);
      const totalRevenue = allBookings.reduce((sum, b) => sum + b.totalAmount, 0);
      const upcoming = eventsList.filter((e) => new Date(e.date) > new Date()).length;

      setStats({
        totalTicketsSold: totalSold,
        revenue: totalRevenue,
        upcomingEvents: upcoming,
        recentBookings: allBookings.length,
      });

      setBookings(allBookings.slice(0, 8));
      setEvents(eventsList.slice(0, 3));
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      toast.error('Failed to load dashboard data');
    }
  };

  const statCards = [
    {
      label: 'Total Tickets Sold',
      value: stats.totalTicketsSold,
      icon: '🎫',
      color: 'from-blue-500 to-blue-600',
      textColor: 'text-blue-600',
    },
    {
      label: 'Total Revenue',
      value: `£${stats.revenue.toFixed(2)}`,
      icon: '💷',
      color: 'from-green-500 to-green-600',
      textColor: 'text-green-600',
    },
    {
      label: 'Upcoming Events',
      value: stats.upcomingEvents,
      icon: '📅',
      color: 'from-purple-500 to-purple-600',
      textColor: 'text-purple-600',
    },
    {
      label: 'Total Bookings',
      value: stats.recentBookings,
      icon: '📊',
      color: 'from-orange-500 to-orange-600',
      textColor: 'text-orange-600',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Dashboard - AfroVistaUK Admin</title>
      </Helmet>

      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white mb-2">
            ✨ Welcome to Your Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your events, bookings, and business metrics</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, idx) => (
            <div
              key={idx}
              className={`relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer`}
            >
              {/* Gradient Background */}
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
                  
                  <div className={`h-1 w-12 bg-gradient-to-r ${stat.color} rounded-full mt-4`}></div>
                </div>
              </div>

              {/* Card Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} -z-10`}></div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Bookings */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-secondary p-6">
              <h2 className="text-2xl font-bold text-white">🎫 Recent Bookings</h2>
              <p className="text-white/90 text-sm mt-1">Latest ticket purchases</p>
            </div>

            <div className="overflow-x-auto">
              {bookings.length === 0 ? (
                <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                  <p className="text-lg">No bookings yet</p>
                </div>
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                    <tr>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">👤 Customer</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">📧 Email</th>
                      <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">🎫 Qty</th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">💷 Amount</th>
                      <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {bookings.map((booking) => (
                      <tr
                        key={booking._id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
                      >
                        <td className="py-4 px-4 font-semibold text-gray-900 dark:text-white">
                          {booking.buyerName}
                        </td>
                        <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {booking.buyerEmail}
                        </td>
                        <td className="py-4 px-4 text-center font-semibold text-gray-900 dark:text-white">
                          {booking.quantity}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-gray-900 dark:text-white">
                          £{booking.totalAmount.toFixed(2)}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                              booking.status === 'confirmed'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                                : booking.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                            }`}
                          >
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="bg-gradient-to-r from-secondary to-primary p-6">
              <h2 className="text-2xl font-bold text-white">📅 Upcoming Events</h2>
              <p className="text-white/90 text-sm mt-1">Next {events.length} events</p>
            </div>

            <div className="p-6 space-y-4">
              {events.length === 0 ? (
                <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                  <p>No upcoming events</p>
                </div>
              ) : (
                events.map((event) => (
                  <div
                    key={event._id}
                    className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border-l-4 border-primary hover:shadow-md transition"
                  >
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-2">
                      {event.title}
                    </h3>
                    <div className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                      <div>📅 {new Date(event.date).toLocaleDateString()}</div>
                      {event.time && <div>⏰ {event.time}</div>}
                      <div>📍 {event.venue}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Average Booking */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">📊 Avg. Booking</h3>
              <span className="text-3xl">💰</span>
            </div>
            <p className="text-3xl font-bold text-primary">
              £{bookings.length > 0 ? (stats.revenue / bookings.length).toFixed(2) : '0.00'}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Per ticket purchase</p>
          </div>

          {/* Conversion Rate */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">📈 Events</h3>
              <span className="text-3xl">🎯</span>
            </div>
            <p className="text-3xl font-bold text-secondary">{events.length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Active events</p>
          </div>

          {/* Growth */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">📊 Total</h3>
              <span className="text-3xl">✨</span>
            </div>
            <p className="text-3xl font-bold text-purple-600">
              {stats.totalTicketsSold + stats.recentBookings}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Combined transactions</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardHome;
