import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import apiClient from '../../lib/apiClient';
import { toast } from 'sonner';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedEventForBookings, setSelectedEventForBookings] = useState(null);
  const [eventBookings, setEventBookings] = useState([]);
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '00:00',
    venue: '',
    organizer: 'AfroVistaUK',
    speaker: '',
    bannerImage: '',
    videoUrl: '',
    countdownDate: '',
    showOrganizer: true,
    showVenue: true,
    showTime: true,
    showSpeaker: false,
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/events');
      setEvents(response.data.data || []);
    } catch (err) {
      console.error('Failed to fetch events:', err);
      toast.error('Failed to fetch events');
    } finally {
      setLoading(false);
    }
  };

  const fetchEventBookings = async (eventId) => {
    try {
      const response = await apiClient.get('/bookings');
      const bookings = response.data.data || [];
      const filtered = bookings.filter(b => b.eventId === eventId);
      setEventBookings(filtered);
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
      toast.error('Failed to fetch bookings');
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // In production, upload to Cloudinary
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData({ ...formData, bannerImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!formData.title || !formData.date || !formData.venue) {
        toast.error('Please fill in all required fields');
        return;
      }

      const payload = {
        ...formData,
        date: new Date(formData.date).toISOString(),
        countdownDate: formData.countdownDate ? new Date(formData.countdownDate).toISOString() : new Date().toISOString(),
      };

      if (editingId) {
        await apiClient.put(`/events/${editingId}`, payload);
        toast.success('✅ Event updated successfully!');
      } else {
        await apiClient.post('/events', payload);
        toast.success('✅ Event created successfully!');
      }
      resetForm();
      fetchEvents();
    } catch (err) {
      console.error('Error:', err);
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (event) => {
    setEditingId(event._id);
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date?.split('T')[0],
      time: event.time || '00:00',
      venue: event.venue,
      organizer: event.organizer || 'AfroVistaUK',
      speaker: event.speaker || '',
      bannerImage: event.bannerImage,
      videoUrl: event.videoUrl || '',
      countdownDate: event.countdownDate?.split('T')[0],
      showOrganizer: event.showOrganizer !== false,
      showVenue: event.showVenue !== false,
      showTime: event.showTime !== false,
      showSpeaker: event.showSpeaker === true,
    });
    setImagePreview(event.bannerImage);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('⚠️ Are you sure you want to delete this event?')) {
      try {
        await apiClient.delete(`/events/${id}`);
        fetchEvents();
        toast.success('✅ Event deleted successfully');
      } catch (err) {
        toast.error('Failed to delete event');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      date: '',
      time: '00:00',
      venue: '',
      organizer: 'AfroVistaUK',
      speaker: '',
      bannerImage: '',
      videoUrl: '',
      countdownDate: '',
      showOrganizer: true,
      showVenue: true,
      showTime: true,
      showSpeaker: false,
    });
    setImagePreview(null);
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <>
      <Helmet>
        <title>Events Management - Dashboard</title>
      </Helmet>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="font-playfair text-3xl font-bold text-primary mb-2">📅 Events Management</h1>
            <p className="text-gray-600 dark:text-gray-400">Create and manage your events</p>
          </div>
          <button
            onClick={() => (showForm ? resetForm() : setShowForm(true))}
            className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg hover:shadow-lg transition font-semibold flex items-center gap-2"
          >
            {showForm ? '✕ Cancel' : '✨ Create Event'}
          </button>
        </div>

        {/* Create/Edit Form */}
        {showForm && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-primary mb-6">{editingId ? '✏️ Edit Event' : '🎉 Create New Event'}</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    placeholder="Enter event title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Description *
                </label>
                <textarea
                  placeholder="Enter event description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary h-24 resize-none"
                  required
                />
              </div>

              {/* Event Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Time
                  </label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Venue *
                  </label>
                  <input
                    type="text"
                    placeholder="Event venue"
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Organizer
                  </label>
                  <input
                    type="text"
                    placeholder="Event organizer"
                    value={formData.organizer}
                    onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Speaker
                  </label>
                  <input
                    type="text"
                    placeholder="Main speaker"
                    value={formData.speaker}
                    onChange={(e) => setFormData({ ...formData, speaker: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Banner Image
                </label>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                    />
                  </div>
                  {imagePreview && (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-20 h-20 rounded-lg object-cover border border-gray-300 dark:border-gray-600"
                    />
                  )}
                </div>
              </div>

              {/* Additional URLs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Video URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://youtube.com/watch?v=..."
                    value={formData.videoUrl}
                    onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Countdown Date
                  </label>
                  <input
                    type="date"
                    value={formData.countdownDate}
                    onChange={(e) => setFormData({ ...formData, countdownDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Field Visibility Settings */}
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                  📊 Show/Hide Fields on Website
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { key: 'showOrganizer', label: 'Organizer' },
                    { key: 'showVenue', label: 'Venue' },
                    { key: 'showTime', label: 'Time' },
                    { key: 'showSpeaker', label: 'Speaker' },
                  ].map((field) => (
                    <label key={field.key} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData[field.key]}
                        onChange={(e) => setFormData({ ...formData, [field.key]: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-300"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{field.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg hover:shadow-lg transition font-bold"
                >
                  {editingId ? '💾 Update Event' : '✨ Create Event'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 bg-gray-400 text-white py-3 rounded-lg hover:bg-gray-500 transition font-bold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Events List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="bg-gray-100 dark:bg-gray-800 p-12 rounded-xl text-center border-2 border-dashed border-gray-300 dark:border-gray-600">
            <p className="text-2xl font-bold text-gray-600 dark:text-gray-400">📭 No events yet</p>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Create your first event to get started</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {events.map((event) => (
              <div
                key={event._id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Image */}
                  {event.bannerImage && (
                    <div className="md:w-48 h-48 md:h-auto overflow-hidden">
                      <img
                        src={event.bannerImage}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-2xl font-bold text-primary">{event.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{event.description.substring(0, 100)}...</p>
                      </div>
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                        {new Date(event.date) > new Date() ? '🔴 Active' : '⚫ Passed'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-4">
                      <div className="text-gray-600 dark:text-gray-400">
                        <span className="font-semibold">📅 Date:</span>
                        <p>{new Date(event.date).toLocaleDateString()}</p>
                      </div>
                      {event.time && (
                        <div className="text-gray-600 dark:text-gray-400">
                          <span className="font-semibold">⏰ Time:</span>
                          <p>{event.time}</p>
                        </div>
                      )}
                      <div className="text-gray-600 dark:text-gray-400">
                        <span className="font-semibold">📍 Venue:</span>
                        <p>{event.venue}</p>
                      </div>
                      {event.organizer && (
                        <div className="text-gray-600 dark:text-gray-400">
                          <span className="font-semibold">🎤 Organizer:</span>
                          <p>{event.organizer}</p>
                        </div>
                      )}
                    </div>

                    {event.speaker && (
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-2 rounded mb-4 text-sm">
                        <span className="font-semibold text-purple-700 dark:text-purple-300">🎙️ Speaker: </span>
                        <span className="text-purple-700 dark:text-purple-300">{event.speaker}</span>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3 flex-wrap">
                      <button
                        onClick={() => handleEdit(event)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition font-semibold text-sm"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => {
                          setSelectedEventForBookings(event);
                          fetchEventBookings(event._id);
                        }}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition font-semibold text-sm"
                      >
                        🎫 Bookings ({eventBookings.length})
                      </button>
                      <button
                        onClick={() => handleDelete(event._id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition font-semibold text-sm"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bookings Modal */}
        {selectedEventForBookings && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl max-w-2xl w-full max-h-96 overflow-y-auto">
              <div className="sticky top-0 bg-gradient-to-r from-primary to-secondary text-white p-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold">🎫 Ticket Purchases - {selectedEventForBookings.title}</h2>
                <button
                  onClick={() => setSelectedEventForBookings(null)}
                  className="text-2xl hover:text-gray-200 transition"
                >
                  ✕
                </button>
              </div>
              <div className="p-6">
                {eventBookings.length === 0 ? (
                  <p className="text-gray-600 dark:text-gray-400 text-center py-8">No bookings yet</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-100 dark:bg-gray-700">
                        <tr>
                          <th className="px-4 py-2 text-left font-semibold">Name</th>
                          <th className="px-4 py-2 text-left font-semibold">Email</th>
                          <th className="px-4 py-2 text-left font-semibold">Quantity</th>
                          <th className="px-4 py-2 text-left font-semibold">Amount</th>
                          <th className="px-4 py-2 text-left font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {eventBookings.map((booking) => (
                          <tr key={booking._id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                            <td className="px-4 py-3 font-semibold">{booking.buyerName}</td>
                            <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{booking.buyerEmail}</td>
                            <td className="px-4 py-3">{booking.quantity}</td>
                            <td className="px-4 py-3 font-semibold">£{booking.totalAmount.toFixed(2)}</td>
                            <td className="px-4 py-3">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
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
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Events;
