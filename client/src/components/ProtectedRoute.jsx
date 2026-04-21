import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const ProtectedRoute = ({ children, requiredRole = 'Admin' }) => {
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    console.log('🔐 ProtectedRoute check:', {
      isAuthenticated,
      userRole: user?.role,
      requiredRole,
      user: user?.email,
    });
  }, [isAuthenticated, user, requiredRole]);

  if (!isAuthenticated) {
    console.warn('⚠️ Not authenticated, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== requiredRole) {
    console.warn('⚠️ Role mismatch:', {
      userRole: user?.role,
      requiredRole,
      redirecting: 'to home',
    });
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
