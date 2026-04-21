import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import Navbar from './layouts/Navbar';
import Footer from './layouts/Footer';
import DashboardLayout from './layouts/DashboardLayout';
import UserDashboardLayout from './layouts/UserDashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import { useUIStore } from './store/uiStore';
import { useAuthStore } from './store/authStore';

// Pages
import Home from './pages/Home';
import Experience from './pages/Experience';
import About from './pages/About';
import Packages from './pages/Packages';
import Checkout from './pages/Checkout';
import Gallery from './pages/Gallery';
import Sponsors from './pages/Sponsors';
import Affiliate from './pages/Affiliate';
import Verify from './pages/Verify';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import NotFound from './pages/NotFound';

// Admin Dashboard Pages
import DashboardHome from './pages/Dashboard/Home';
import Events from './pages/Dashboard/Events';
import EventTickets from './pages/Dashboard/EventTickets';
import Bookings from './pages/Dashboard/Bookings';
import CMSEditor from './pages/Dashboard/CMSEditor';
import Affiliates from './pages/Dashboard/Affiliates';
import InstalmentSettings from './pages/Dashboard/InstalmentSettings';
import TicketVerification from './pages/Dashboard/TicketVerification';

// User Dashboard Pages
import UserDashboardHome from './pages/UserDashboard/Home';
import UserBookings from './pages/UserDashboard/Bookings';
import UserAffiliate from './pages/UserDashboard/Affiliate';
import UserReferrals from './pages/UserDashboard/Referrals';

function App() {
  const { isDarkMode } = useUIStore();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Toaster richColors position="top-right" />
        <Navbar />
        <main className="flex-1">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/about" element={<About />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/affiliate" element={<Affiliate />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            
            {/* Admin Dashboard Routes - Protected */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute requiredRole="Admin">
                  <DashboardLayout>
                    <DashboardHome />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/events" 
              element={
                <ProtectedRoute requiredRole="Admin">
                  <DashboardLayout>
                    <Events />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/events/:eventId/tickets" 
              element={
                <ProtectedRoute requiredRole="Admin">
                  <DashboardLayout>
                    <EventTickets />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/bookings" 
              element={
                <ProtectedRoute requiredRole="Admin">
                  <DashboardLayout>
                    <Bookings />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/cms" 
              element={
                <ProtectedRoute requiredRole="Admin">
                  <DashboardLayout>
                    <CMSEditor />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/affiliates" 
              element={
                <ProtectedRoute requiredRole="Admin">
                  <DashboardLayout>
                    <Affiliates />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/instalment-settings" 
              element={
                <ProtectedRoute requiredRole="Admin">
                  <DashboardLayout>
                    <InstalmentSettings />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/dashboard/ticket-verification" 
              element={
                <ProtectedRoute requiredRole="Admin">
                  <DashboardLayout>
                    <TicketVerification />
                  </DashboardLayout>
                </ProtectedRoute>
              } 
            />

            {/* User Dashboard Routes - Protected */}
            <Route 
              path="/user-dashboard" 
              element={
                <ProtectedRoute requiredRole="User">
                  <UserDashboardLayout>
                    <UserDashboardHome />
                  </UserDashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/user-dashboard/bookings" 
              element={
                <ProtectedRoute requiredRole="User">
                  <UserDashboardLayout>
                    <UserBookings />
                  </UserDashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/user-dashboard/affiliate" 
              element={
                <ProtectedRoute requiredRole="User">
                  <UserDashboardLayout>
                    <UserAffiliate />
                  </UserDashboardLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/user-dashboard/referrals" 
              element={
                <ProtectedRoute requiredRole="User">
                  <UserDashboardLayout>
                    <UserReferrals />
                  </UserDashboardLayout>
                </ProtectedRoute>
              } 
            />
            
            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
