import React, { useState } from 'react';
import { Helmet } from 'react-helmet';

const InstalmentSettings = () => {
  const [plans] = useState([
    { id: 1, name: '2 Instalments', months: 2, downPaymentPercent: 50 },
    { id: 2, name: '3 Instalments', months: 3, downPaymentPercent: 40 },
    { id: 3, name: '4 Instalments', months: 4, downPaymentPercent: 30 },
  ]);

  return (
    <>
      <Helmet>
        <title>Instalment Settings - Dashboard</title>
      </Helmet>
      <div>
        <h1 className="font-playfair text-3xl font-bold text-primary mb-6">💳 Instalment Settings</h1>
        <div className="grid gap-6">
          {plans.map((plan) => (
            <div key={plan.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-primary mb-4">{plan.name}</h3>
              <div className="grid grid-cols-2 gap-6 text-sm mb-4">
                <div><p className="text-gray-600 dark:text-gray-400">Duration</p><p className="text-xl font-bold text-blue-600">{plan.months} months</p></div>
                <div><p className="text-gray-600 dark:text-gray-400">Down Payment</p><p className="text-xl font-bold text-green-600">{plan.downPaymentPercent}%</p></div>
              </div>
              <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-700 rounded">
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">Example (£100 ticket):</p>
                <p className="text-sm">• Down: £{(100 * plan.downPaymentPercent / 100).toFixed(2)} | Per Instalment: £{(100 * (100 - plan.downPaymentPercent) / 100 / (plan.months - 1)).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-primary mb-4">📧 Email Reminders</h2>
          <div className="space-y-3">
            <label className="flex items-center space-x-3"><input type="checkbox" defaultChecked className="w-5 h-5 rounded" /><span>Reminder 7 days before due</span></label>
            <label className="flex items-center space-x-3"><input type="checkbox" defaultChecked className="w-5 h-5 rounded" /><span>Reminder 1 day before due</span></label>
            <label className="flex items-center space-x-3"><input type="checkbox" defaultChecked className="w-5 h-5 rounded" /><span>Send payment confirmation</span></label>
          </div>
          <button className="mt-4 w-full bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition font-bold">
            Save Settings
          </button>
        </div>
      </div>
    </>
  );
};

export default InstalmentSettings;
