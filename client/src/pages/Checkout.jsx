import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import apiClient from '../lib/apiClient';

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Get booking data from location state
  const bookingData = location.state?.bookingData;

  useEffect(() => {
    if (!bookingData) {
      toast.error('No booking data found');
      navigate('/packages');
    }
  }, [bookingData, navigate]);

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-light dark:bg-dark flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4">Loading checkout...</p>
          <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        </div>
      </div>
    );
  }

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // For demo, we'll simulate payment processing
      // In production, integrate with Stripe or PayPal SDK
      
      if (paymentMethod === 'card') {
        await processCardPayment();
      } else if (paymentMethod === 'paypal') {
        await processPayPalPayment();
      } else if (paymentMethod === 'bank') {
        await processBankTransfer();
      }

      // Create booking after payment success
      const booking = await apiClient.post('/api/bookings', {
        buyerName: bookingData.buyerName,
        buyerEmail: bookingData.buyerEmail,
        buyerPhone: bookingData.buyerPhone,
        packageName: bookingData.packageName,
        packagePrice: bookingData.packagePrice,
        quantity: bookingData.quantity,
        paymentType: bookingData.paymentType,
        totalAmount: bookingData.totalAmount,
        paymentMethod: paymentMethod,
        transactionId: `TXN-${Date.now()}`,
        status: 'completed',
      });

      toast.success('🎉 Booking confirmed! Check your email for ticket details.');
      
      setTimeout(() => {
        navigate('/user-dashboard/bookings');
      }, 2000);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const processCardPayment = async () => {
    // Simulate card payment with Stripe
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve({ success: true, transactionId: `CARD-${Date.now()}` });
      }, 2000);
    });
  };

  const processPayPalPayment = async () => {
    // In production, use PayPal SDK
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve({ success: true, transactionId: `PAYPAL-${Date.now()}` });
      }, 2000);
    });
  };

  const processBankTransfer = async () => {
    // Bank transfer is manual
    return new Promise((resolve, reject) => {
      resolve({ success: true, transactionId: `BANK-${Date.now()}` });
    });
  };

  const amountDue = bookingData.paymentType === 'deposit' 
    ? (bookingData.totalAmount * 0.3).toFixed(2)
    : bookingData.totalAmount.toFixed(2);

  const remainingAmount = bookingData.paymentType === 'deposit'
    ? (bookingData.totalAmount * 0.7).toFixed(2)
    : 0;

  return (
    <>
      <Helmet>
        <title>Checkout - AfroVistaUK</title>
      </Helmet>

      <div className="min-h-screen bg-light dark:bg-dark px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-primary mb-4">
              ✨ Complete Your Booking
            </h1>
            <p className="text-gray-600 dark:text-gray-400">Secure checkout for your Afro Vista experience</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-8">
                {/* Booking Details */}
                <div className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="font-bold text-lg text-gray-900 dark:text-white mb-4">📋 Booking Details</h2>
                  <div className="space-y-3">
                    <div className="flex justify-between text-gray-700 dark:text-gray-300">
                      <span>Name:</span>
                      <span className="font-semibold">{bookingData.buyerName}</span>
                    </div>
                    <div className="flex justify-between text-gray-700 dark:text-gray-300">
                      <span>Email:</span>
                      <span className="font-semibold">{bookingData.buyerEmail}</span>
                    </div>
                    <div className="flex justify-between text-gray-700 dark:text-gray-300">
                      <span>Package:</span>
                      <span className="font-semibold">{bookingData.packageName}</span>
                    </div>
                    <div className="flex justify-between text-gray-700 dark:text-gray-300">
                      <span>Quantity:</span>
                      <span className="font-semibold">{bookingData.quantity} ticket(s)</span>
                    </div>
                  </div>
                </div>

                {/* Payment Method Selection */}
                <div className="mb-8">
                  <h2 className="font-bold text-lg text-gray-900 dark:text-white mb-4">💳 Payment Method</h2>
                  <div className="space-y-3">
                    {/* Credit/Debit Card */}
                    <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition"
                      style={{
                        borderColor: paymentMethod === 'card' ? 'rgb(var(--color-primary))' : '#e5e7eb',
                        backgroundColor: paymentMethod === 'card' ? 'rgba(var(--color-primary), 0.05)' : 'transparent'
                      }}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <div className="ml-4">
                        <div className="font-semibold text-gray-900 dark:text-white">💳 Credit/Debit Card</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Visa, Mastercard, Amex</div>
                      </div>
                    </label>

                    {/* PayPal */}
                    <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition"
                      style={{
                        borderColor: paymentMethod === 'paypal' ? 'rgb(var(--color-primary))' : '#e5e7eb',
                        backgroundColor: paymentMethod === 'paypal' ? 'rgba(var(--color-primary), 0.05)' : 'transparent'
                      }}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="paypal"
                        checked={paymentMethod === 'paypal'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <div className="ml-4">
                        <div className="font-semibold text-gray-900 dark:text-white">🅿️ PayPal</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Safe & secure PayPal checkout</div>
                      </div>
                    </label>

                    {/* Bank Transfer */}
                    <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition"
                      style={{
                        borderColor: paymentMethod === 'bank' ? 'rgb(var(--color-primary))' : '#e5e7eb',
                        backgroundColor: paymentMethod === 'bank' ? 'rgba(var(--color-primary), 0.05)' : 'transparent'
                      }}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank"
                        checked={paymentMethod === 'bank'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <div className="ml-4">
                        <div className="font-semibold text-gray-900 dark:text-white">🏦 Bank Transfer</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Direct bank transfer available</div>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Card Form - Show only when card is selected */}
                {paymentMethod === 'card' && (
                  <form onSubmit={handlePaymentSubmit} className="space-y-6 mb-8">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        placeholder="Full name on card"
                        className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg hover:shadow-lg disabled:opacity-50 transition"
                    >
                      {isProcessing ? '⏳ Processing Payment...' : `💳 Pay £${amountDue}`}
                    </button>
                  </form>
                )}

                {/* PayPal Button */}
                {paymentMethod === 'paypal' && (
                  <motion.button
                    onClick={handlePaymentSubmit}
                    disabled={isProcessing}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition mb-8 disabled:opacity-50"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isProcessing ? '⏳ Processing...' : `🅿️ Pay with PayPal - £${amountDue}`}
                  </motion.button>
                )}

                {/* Bank Transfer */}
                {paymentMethod === 'bank' && (
                  <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <p className="text-sm text-blue-800 dark:text-blue-200 mb-4">
                      <strong>Bank Transfer Details:</strong>
                    </p>
                    <div className="space-y-2 text-sm text-blue-700 dark:text-blue-300 mb-4">
                      <p><strong>Account Name:</strong> Afro Vista UK Ltd</p>
                      <p><strong>Account Number:</strong> 12345678</p>
                      <p><strong>Sort Code:</strong> 20-00-00</p>
                      <p><strong>Reference:</strong> {bookingData.buyerName}</p>
                      <p><strong>Amount:</strong> £{amountDue}</p>
                    </div>
                    <motion.button
                      onClick={handlePaymentSubmit}
                      disabled={isProcessing}
                      className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg hover:shadow-lg transition disabled:opacity-50"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {isProcessing ? '⏳ Processing...' : 'Confirm Bank Transfer'}
                    </motion.button>
                  </div>
                )}

                {/* Security Badge */}
                <div className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400 mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <span>🔒</span>
                  <span>Your payment information is secure and encrypted</span>
                </div>
              </div>
            </motion.div>

            {/* Order Summary */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 sticky top-8">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-6">📊 Order Summary</h3>

                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between text-gray-700 dark:text-gray-300">
                    <span>{bookingData.packageName} Package</span>
                    <span>£{bookingData.packagePrice}</span>
                  </div>
                  <div className="flex justify-between text-gray-700 dark:text-gray-300">
                    <span>Quantity</span>
                    <span>x{bookingData.quantity}</span>
                  </div>
                  <div className="flex justify-between text-gray-700 dark:text-gray-300">
                    <span>Subtotal</span>
                    <span>£{bookingData.totalAmount}</span>
                  </div>
                </div>

                {/* Payment Type Details */}
                {bookingData.paymentType === 'deposit' ? (
                  <div className="space-y-3 mb-6">
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                      <p className="text-sm font-semibold text-yellow-900 dark:text-yellow-200 mb-3">
                        💳 Payment Plan: 30% Deposit
                      </p>
                      <div className="space-y-2 text-sm text-yellow-800 dark:text-yellow-300">
                        <div className="flex justify-between">
                          <span>Deposit (30%):</span>
                          <span className="font-bold">£{amountDue}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Remaining (70%):</span>
                          <span className="font-bold">£{remainingAmount}</span>
                        </div>
                        <div className="text-xs mt-3 pt-3 border-t border-yellow-200 dark:border-yellow-800">
                          <p>✓ Due in 6 months</p>
                          <p>✓ 0% interest</p>
                          <p>✓ Final payment by 30 August 2026</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 mb-6">
                    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                      <p className="text-sm font-semibold text-green-900 dark:text-green-200">
                        ✓ Full Payment
                      </p>
                    </div>
                  </div>
                )}

                {/* Amount Due */}
                <div className="bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 rounded-lg p-6 mb-6">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Amount Due Now</p>
                  <p className="text-4xl font-bold text-primary">£{amountDue}</p>
                </div>

                {/* Terms */}
                <div className="space-y-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-1 w-4 h-4 rounded" defaultChecked />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      I agree to the terms and conditions
                    </span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-1 w-4 h-4 rounded" defaultChecked />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      I want to receive updates about the event
                    </span>
                  </label>
                </div>

                {/* Info */}
                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg text-sm text-blue-800 dark:text-blue-200">
                  <p>📧 A confirmation email will be sent to <strong>{bookingData.buyerEmail}</strong></p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
