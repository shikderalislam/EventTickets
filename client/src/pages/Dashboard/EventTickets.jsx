import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../../lib/apiClient';

const EventTickets = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', description: '', price: '', totalQty: '' });

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    if (selectedEvent) fetchTickets(selectedEvent);
  }, [selectedEvent]);

  const fetchEvents = async () => {
    try {
      const response = await apiClient.get('/api/events');
      setEvents(response.data.data);
      if (response.data.data.length > 0) setSelectedEvent(response.data.data[0]._id);
    } catch (err) {
      console.error('Failed to fetch events:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchTickets = async (eventId) => {
    try {
      const response = await apiClient.get(`/api/tickets/${eventId}`);
      setTickets(response.data.data);
    } catch (err) {
      console.error('Failed to fetch tickets:', err);
      setTickets([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiClient.post('/api/tickets', { ...formData, eventId: selectedEvent });
      setFormData({ name: '', description: '', price: '', totalQty: '' });
      setShowForm(false);
      fetchTickets(selectedEvent);
      alert('Ticket type created!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create ticket');
    }
  };

  const currentEvent = events.find(e => e._id === selectedEvent);

  return (
    <>
      <Helmet>
        <title>Event Tickets - Dashboard</title>
      </Helmet>
      <div>
        <h1 className="font-playfair text-3xl font-bold text-primary mb-6">🎟️ Event Tickets Management</h1>
        <div className="grid lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="font-bold text-lg text-primary mb-4">Events</h3>
            <div className="space-y-2">
              {events.map((event) => (
                <button key={event._id} onClick={() => setSelectedEvent(event._id)} className={`w-full text-left px-4 py-3 rounded-lg transition text-sm ${selectedEvent === event._id ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-primary hover:text-white'}`}>
                  {event.title}
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-primary">{currentEvent ? `${currentEvent.title}` : 'Select event'}</h2>
              <button onClick={() => setShowForm(!showForm)} className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition">
                {showForm ? '✕' : '+ Ticket Type'}
              </button>
            </div>
            {showForm && (
              <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-lg mb-6 shadow-lg space-y-4">
                <input type="text" placeholder="Ticket Type" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600" required />
                <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 h-16" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" placeholder="Price (£)" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} step="0.01" className="px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600" required />
                  <input type="number" placeholder="Qty" value={formData.totalQty} onChange={(e) => setFormData({ ...formData, totalQty: e.target.value })} className="px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600" required />
                </div>
                <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary/90 transition font-bold">
                  Create
                </button>
              </form>
            )}
            {loading ? (
              <div className="text-center py-12"><div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full mx-auto"></div></div>
            ) : (
              <div className="grid gap-4">
                {tickets.length === 0 ? (
                  <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg text-center">No ticket types yet</div>
                ) : (
                  tickets.map((ticket) => (
                    <div key={ticket._id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                      <h3 className="text-xl font-bold text-primary mb-2">{ticket.name}</h3>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div><p className="text-gray-600 dark:text-gray-400">Price</p><p className="font-bold text-lg">£{ticket.price}</p></div>
                        <div><p className="text-gray-600 dark:text-gray-400">Sold</p><p className="font-bold text-lg">{ticket.soldQty || 0}</p></div>
                        <div><p className="text-gray-600 dark:text-gray-400">Remaining</p><p className="font-bold text-lg text-green-600">{ticket.remaining || 0}</p></div>
                        <div><p className="text-gray-600 dark:text-gray-400">Total</p><p className="font-bold text-lg">{ticket.totalQty}</p></div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default EventTickets;
