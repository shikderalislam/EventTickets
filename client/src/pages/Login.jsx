import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';
import apiClient from '../lib/apiClient';
import { toast } from 'sonner';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginType, setLoginType] = useState('user');
  const [formDefaults, setFormDefaults] = useState({
    email: '',
    password: '',
  });

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: formDefaults,
  });

  useEffect(() => {
    if (loginType === 'admin') {
      const newDefaults = {
        email: 'admin@afrovista.uk',
        password: 'Admin123!',
      };
      setFormDefaults(newDefaults);
      reset(newDefaults);
    } else {
      const newDefaults = {
        email: '',
        password: '',
      };
      setFormDefaults(newDefaults);
      reset(newDefaults);
    }
  }, [loginType, reset]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      console.log('🔐 Login attempt:', { email: data.email, type: loginType });
      const response = await apiClient.post('/auth/login', data);
      
      const { user, accessToken, refreshToken } = response.data.data;
      
      if (!user || !accessToken || !refreshToken) {
        throw new Error('Invalid response from server');
      }

      if (loginType === 'admin' && user.role !== 'Admin') {
        throw new Error('This is not an admin account');
      }
      if (loginType === 'user' && user.role === 'Admin') {
        throw new Error('Please use admin login for this account');
      }
      
      login(user, accessToken, refreshToken);
      toast.success('Login successful! 🎉');
      
      if (user.role === 'Admin') {
        navigate('/dashboard');
      } else {
        navigate('/user-dashboard');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <>
      <Helmet>
        <title>Login - AfroVistaUK</title>
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-primary via-purple-800 to-dark flex items-center justify-center px-4 py-12">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
        </div>

        <motion.div
          className="relative z-10 w-full max-w-md"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden"
            variants={itemVariants}
          >
            <div className="bg-gradient-to-r from-primary to-secondary p-8 text-center">
              <motion.h1
                className="font-playfair text-4xl font-bold text-white mb-2"
                variants={itemVariants}
              >
                Welcome Back
              </motion.h1>
              <p className="text-white/90 text-sm">Login to your account</p>
            </div>

            <div className="p-8 space-y-6">
              <motion.div className="flex gap-3" variants={itemVariants}>
                <button
                  type="button"
                  onClick={() => setLoginType('admin')}
                  className={`flex-1 py-2 px-4 rounded-lg font-bold transition ${
                    loginType === 'admin'
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  👨‍💼 Admin
                </button>
                <button
                  type="button"
                  onClick={() => setLoginType('user')}
                  className={`flex-1 py-2 px-4 rounded-lg font-bold transition ${
                    loginType === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  👤 User
                </button>
              </motion.div>

              <motion.div
                className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4"
                variants={itemVariants}
              >
                <p className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-1">
                  ℹ️ {loginType === 'admin' ? 'Demo Credentials:' : 'Use Your Account:'}
                </p>
                {loginType === 'admin' && (
                  <>
                    <p className="text-xs text-blue-800 dark:text-blue-300"><strong>Email:</strong> admin@afrovista.uk</p>
                    <p className="text-xs text-blue-800 dark:text-blue-300"><strong>Password:</strong> Admin123!</p>
                  </>
                )}
                {loginType === 'user' && (
                  <p className="text-xs text-blue-800 dark:text-blue-300">Enter your signup email and password</p>
                )}
              </motion.div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    📧 Email Address
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.email && (
                    <p className="text-red-600 dark:text-red-400 text-sm mt-2">⚠️ {errors.email.message}</p>
                  )}
                </motion.div>

                <motion.div variants={itemVariants}>
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      🔐 Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-xs text-primary hover:text-secondary transition"
                    >
                      {showPassword ? '🙈 Hide' : '👁️ Show'}
                    </button>
                  </div>
                  <input
                    {...register('password')}
                    type={showPassword ? 'text' : 'password'}
                    className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.password && (
                    <p className="text-red-600 dark:text-red-400 text-sm mt-2">⚠️ {errors.password.message}</p>
                  )}
                </motion.div>

                <motion.button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg hover:shadow-lg disabled:opacity-50 transition mt-6"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  variants={itemVariants}
                >
                  {isLoading ? '⏳ Logging in...' : '✨ Login'}
                </motion.button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400">or</span>
                </div>
              </div>

              <motion.p className="text-center text-gray-600 dark:text-gray-400" variants={itemVariants}>
                {loginType === 'user' ? (
                  <>
                    Don't have an account?{' '}
                    <Link to="/signup" className="font-semibold text-primary hover:text-secondary">
                      Sign up here
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/" className="font-semibold text-primary hover:text-secondary">
                      ← Back to home
                    </Link>
                  </>
                )}
              </motion.p>
            </div>
          </motion.div>

          <motion.div
            className="mt-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-white"
            variants={itemVariants}
          >
            <h3 className="font-bold mb-3">ℹ️ {loginType === 'admin' ? 'Admin Features' : 'User Features'}</h3>
            <ul className="space-y-2 text-sm list-disc list-inside">
              <li>{loginType === 'admin' ? 'Manage events and bookings' : 'View purchased tickets'}</li>
              <li>{loginType === 'admin' ? 'Track affiliate programs' : 'Earn commissions'}</li>
              <li>{loginType === 'admin' ? 'View reports' : 'Share referral links'}</li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
};

export default Login;
