import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../lib/apiClient';
import { toast, Toaster } from 'sonner';

const Verify = () => {
  const [ticketId, setTicketId] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!ticketId.trim()) {
      toast.error('Please enter a ticket ID');
      return;
    }

    setLoading(true);
    try {
      const response = await apiClient.post('/verify/check-ticket', { ticketId });
      setResult(response.data.data);

      if (response.data.data.status === 'VALID') {
        toast.success('Ticket is valid! ✅');
      } else if (response.data.data.status === 'ALREADY_USED') {
        toast.warning('Ticket already checked in ⚠️');
      } else {
        toast.error('Invalid ticket ❌');
      }
    } catch (error) {
      toast.error('Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Verify Ticket - AfroVistaUK</title>
      </Helmet>
      <Toaster />

      <div className="min-h-screen bg-gradient-to-br from-primary to-purple-900 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          {/* Logo */}
          <div className="text-center mb-8">
            <h1 className="font-playfair text-4xl font-bold text-light mb-2">
              ✅ Verify Ticket
            </h1>
            <p className="text-gray-200">Enter or scan your ticket ID</p>
          </div>

          {/* Form */}
          <div className="bg-light dark:bg-gray-800 p-8 rounded-lg shadow-xl mb-8">
            <form onSubmit={handleVerify} className="space-y-4">
              <input
                type="text"
                placeholder="e.g., AVK-12345678-9999"
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-lg"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary text-light font-bold rounded-lg hover:opacity-90 disabled:opacity-50 transition"
              >
                {loading ? 'Verifying...' : '🔍 Verify'}
              </button>
            </form>
          </div>

          {/* Result */}
          {result && (
            <div
              className={`p-6 rounded-lg text-center ${
                result.status === 'VALID'
                  ? 'bg-green-100 dark:bg-green-900 border-2 border-green-500'
                  : result.status === 'ALREADY_USED'
                  ? 'bg-yellow-100 dark:bg-yellow-900 border-2 border-yellow-500'
                  : 'bg-red-100 dark:bg-red-900 border-2 border-red-500'
              }`}
            >
              <h2 className="text-2xl font-bold mb-2">
                {result.status === 'VALID' && '✅ Valid Ticket'}
                {result.status === 'ALREADY_USED' && '⚠️ Already Used'}
                {result.status === 'INVALID' && '❌ Invalid Ticket'}
              </h2>
              <p className="mb-4">{result.message}</p>

              {result.booking && (
                <div className="text-left bg-white dark:bg-gray-800 p-4 rounded-lg">
                  <p>
                    <strong>Buyer:</strong> {result.booking.buyerName}
                  </p>
                  <p>
                    <strong>Event:</strong> {result.booking.eventId?.title}
                  </p>
                  <p>
                    <strong>Ticket Type:</strong> {result.booking.ticketTypeId?.name}
                  </p>
                  <p>
                    <strong>Quantity:</strong> {result.booking.quantity}
                  </p>
                  <p>
                    <strong>Status:</strong> {result.booking.status}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Verify;
