import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../../lib/apiClient';

const TicketVerification = () => {
  const [ticketId, setTicketId] = useState('');
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(false);
  const [checkedIn, setCheckedIn] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTicket(null);
    setCheckedIn(false);

    try {
      const response = await apiClient.post('/api/verify/check-ticket', { ticketId });
      setTicket(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Ticket not found');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async () => {
    try {
      await apiClient.post('/api/verify/check-in', { ticketId });
      setCheckedIn(true);
      setTicket({ ...ticket, checkedIn: true });
      alert('Guest checked in!');
    } catch (err) {
      alert(err.response?.data?.message || 'Check-in failed');
    }
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  return (
    <>
      <Helmet>
        <title>Ticket Verification - Dashboard</title>
      </Helmet>
      <div className="max-w-2xl mx-auto">
        <h1 className="font-playfair text-3xl font-bold text-primary mb-6">✅ Ticket Verification</h1>

        <form onSubmit={handleVerify} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg mb-6 space-y-4">
          <div>
            <label className="block font-semibold text-gray-700 dark:text-gray-300 mb-2">Ticket ID</label>
            <input
              type="text"
              placeholder="e.g., AVK-12345678-ABCD"
              value={ticketId}
              onChange={(e) => setTicketId(e.target.value.toUpperCase())}
              className="w-full px-4 py-3 border rounded-lg text-lg font-mono dark:bg-gray-700 dark:border-gray-600"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary/90 transition font-bold disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Verify Ticket'}
          </button>
        </form>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            ❌ {error}
          </div>
        )}

        {ticket && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">Ticket Details</h2>
              <div className="grid gap-4">
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Ticket ID</p>
                  <p className="text-lg font-mono font-bold">{ticket.ticketId}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Buyer</p>
                    <p className="text-lg font-bold">{ticket.buyerName}</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                    <p className="text-lg font-bold">{ticket.buyerEmail}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusColors[ticket.status]}`}>
                      {ticket.status}
                    </span>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Payment Type</p>
                    <p className="text-lg font-bold capitalize">{ticket.paymentType}</p>
                  </div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Event</p>
                  <p className="text-lg font-bold">{ticket.eventTitle}</p>
                </div>
              </div>
            </div>

            {ticket.status === 'confirmed' && !ticket.checkedIn && (
              <button
                onClick={handleCheckIn}
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-bold text-lg"
              >
                ✓ Check In Guest
              </button>
            )}

            {ticket.checkedIn && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
                ✅ Guest has been checked in
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default TicketVerification;
