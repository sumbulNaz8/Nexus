import React from 'react';
import { PaymentDashboard } from '../components/payment/PaymentDashboard';

export const PaymentPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PaymentDashboard />
    </div>
  );
};