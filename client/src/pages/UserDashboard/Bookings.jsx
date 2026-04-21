import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../../lib/apiClient';
import { toast } from 'sonner';

const UserBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, upcoming, past

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const [bookingsRes, eventsRes] = await Promise.all([
        apiClient.get('/bookings'),
        apiClient.get('/events'),
      ]);

      setBookings(bookingsRes.data.data || []);
      setEvents(eventsRes.data.data || []);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const getEventName = (eventId) => {
    const event = events.find(e => e._id === eventId);
    return event?.title || 'Unknown Event';
  };

  const getEventDate = (eventId) => {
    const event = events.find(e => e._id === eventId);
    return event?.date ? new Date(event.date).toLocaleDateString() : 'Unknown';
  };

  const isUpcoming = (eventId) => {
    const event = events.find(e => e._id === eventId);
    return event && new Date(event.date) > new Date();
  };

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') return isUpcoming(booking.eventId);
    if (filter === 'past') return !isUpcoming(booking.eventId);
    return true;
  });

  const totalSpent = filteredBookings.reduce((sum, b) => sum + b.totalAmount, 0);
  const totalTickets = filteredBookings.reduce((sum, b) => sum + b.quantity, 0);

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        <p className="mt-4 text-gray-600 dark:text-gray-400">Loading your bookings...</p>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>My Tickets - AfroVistaUK</title>
      </Helmet>

      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-playfair text-4xl font-bold text-gray-900 dark:text-white mb-2">
            🎫 My Tickets & Bookings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">View all your ticket purchases and bookings</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl shadow-lg p-6">
            <div className="text-4xl mb-2">🎫</div>
            <p className="text-white/80 text-sm mb-1">Total Tickets</p>
            <p className="text-3xl font-bold">{totalTickets}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl shadow-lg p-6">
            <div className="text-4xl mb-2">💷</div>
            <p className="text-white/80 text-sm mb-1">Total Spent</p>
            <p className="text-3xl font-bold">£{totalSpent.toFixed(2)}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl shadow-lg p-6">
            <div className="text-4xl mb-2">📊</div>
            <p className="text-white/80 text-sm mb-1">Total Bookings</p>
            <p className="text-3xl font-bold">{filteredBookings.length}</p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-3">
          {[
            { value: 'all', label: '📋 All Bookings' },
            { value: 'upcoming', label: '📅 Upcoming' },
            { value: 'past', label: '⏰ Past Events' },
          ].map((btn) => (
            <button
              key={btn.value}
              onClick={() => setFilter(btn.value)}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                filter === btn.value
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl shadow-lg p-12 text-center">
            <p className="text-2xl font-bold text-gray-600 dark:text-gray-400 mb-2">📭 No bookings found</p>
            <p className="text-gray-500 dark:text-gray-400">
              {filter === 'all' ? 'Browse events to book tickets' : 'No ' + filter + ' bookings at the moment'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                        {getEventName(booking.eventId)}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Booking ID: {booking._id.slice(-8)}
                      </p>
                    </div>
                    <span
                      className={`px-4 py-2 rounded-full font-bold text-sm ${
                        booking.status === 'confirmed'
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                          : booking.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                      }`}
                    >
                      {booking.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs uppercase tracking-wide mb-1">
                        📅 Event Date
                      </p>
                      <p className="font-bold text-gray-900 dark:text-white">{getEventDate(booking.eventId)}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs uppercase tracking-wide mb-1">
                        🎫 Quantity
                      </p>
                      <p className="font-bold text-gray-900 dark:text-white">{booking.quantity}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs uppercase tracking-wide mb-1">
                        💷 Amount
                      </p>
                      <p className="font-bold text-gray-900 dark:text-white">£{booking.totalAmount.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-xs uppercase tracking-wide mb-1">
                        💳 Payment Type
                      </p>
                      <p className="font-bold text-gray-900 dark:text-white capitalize">{booking.paymentType}</p>
                    </div>
                  </div>

                  {booking.referralCode && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                      <p className="text-xs text-blue-600 dark:text-blue-300">
                        ✓ Booked via referral code: <span className="font-mono font-bold">{booking.referralCode}</span>
                      </p>
                    </div>
                  )}

                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      👤 <span className="font-semibold">{booking.buyerName}</span> • 📧 {booking.buyerEmail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default UserBookings;
