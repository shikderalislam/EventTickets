import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../../lib/apiClient';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPayment, setFilterPayment] = useState('all');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await apiClient.get('/api/bookings');
      setBookings(response.data.data);
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await apiClient.put(`/api/bookings/${id}`, { status });
      fetchBookings();
      alert('Status updated!');
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const filteredBookings = bookings.filter((b) => {
    const statusMatch = filterStatus === 'all' || b.status === filterStatus;
    const paymentMatch = filterPayment === 'all' || b.paymentType === filterPayment;
    return statusMatch && paymentMatch;
  });

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  return (
    <>
      <Helmet>
        <title>Bookings - Dashboard</title>
      </Helmet>
      <div>
        <h1 className="font-playfair text-3xl font-bold text-primary mb-6">📋 Bookings Management</h1>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg mb-6 shadow-lg flex gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Payment Type</label>
            <select
              value={filterPayment}
              onChange={(e) => setFilterPayment(e.target.value)}
              className="px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
            >
              <option value="all">All Types</option>
              <option value="full">Full Payment</option>
              <option value="instalment">Instalment</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-auto">
            <table className="w-full">
              <thead className="bg-gray-100 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold">Ticket ID</th>
                  <th className="px-6 py-3 text-left font-semibold">Buyer</th>
                  <th className="px-6 py-3 text-left font-semibold">Email</th>
                  <th className="px-6 py-3 text-left font-semibold">Status</th>
                  <th className="px-6 py-3 text-left font-semibold">Payment</th>
                  <th className="px-6 py-3 text-left font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking._id} className="border-t hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 font-mono text-sm">{booking.ticketId}</td>
                    <td className="px-6 py-4">{booking.buyerName}</td>
                    <td className="px-6 py-4 text-sm">{booking.buyerEmail}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColors[booking.status] || 'bg-gray-100'}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">{booking.paymentType}</td>
                    <td className="px-6 py-4">
                      <select
                        value={booking.status}
                        onChange={(e) => updateStatus(booking._id, e.target.value)}
                        className="px-3 py-1 border rounded text-sm dark:bg-gray-700 dark:border-gray-600"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
};

export default Bookings;
