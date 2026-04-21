import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useState } from 'react';

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const dashboardMenuItems = [
    { label: 'Dashboard', icon: '📊', href: '/dashboard' },
    { label: 'Events', icon: '🎪', href: '/dashboard/events' },
    { label: 'Bookings', icon: '🎫', href: '/dashboard/bookings' },
    { label: 'CMS Editor', icon: '✏️', href: '/dashboard/cms' },
    { label: 'Ticket Verification', icon: '✅', href: '/dashboard/ticket-verification' },
    { label: 'Affiliates', icon: '🤝', href: '/dashboard/affiliates' },
    { label: 'Instalment Settings', icon: '💳', href: '/dashboard/instalment-settings' },
  ];

  return (
    <div className="flex h-screen bg-light dark:bg-dark">
      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-dark text-light border-r border-gray-700 transition-all duration-300 flex flex-col`}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-700 flex items-center justify-between">
          {isSidebarOpen && (
            <h2 className="font-playfair text-xl font-bold">
              Afro<span className="text-secondary">Vista</span>
            </h2>
          )}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-gray-700 rounded"
          >
            {isSidebarOpen ? '◀' : '▶'}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-2">
          {dashboardMenuItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-700 transition"
              title={!isSidebarOpen ? item.label : ''}
            >
              <span className="text-xl">{item.icon}</span>
              {isSidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-gray-700 p-4 space-y-2">
          {isSidebarOpen && (
            <div className="text-sm text-gray-400">
              <p>Logged in as</p>
              <p className="font-semibold text-light">{user?.email}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 p-3 rounded-lg bg-red-600 hover:bg-red-700 transition"
          >
            <span>🚪</span>
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
