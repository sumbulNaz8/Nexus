import React from 'react';
import { CreditCard, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

interface WalletCardProps {
  balance: number;
  currency?: string;
  title?: string;
}

export const WalletCard: React.FC<WalletCardProps> = ({
  balance = 0,
  currency = 'USD',
  title = 'Wallet Balance'
}) => {
  return (
    <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="p-3 bg-amber-100 rounded-lg mr-4">
            <CreditCard className="h-6 w-6 text-[#2F8F6B]" />
          </div>
          <div>
            <p className="text-sm font-medium text-[#2E2E2E]">{title}</p>
            <h3 className="text-2xl font-bold text-[#2F8F6B]">
              {currency} {balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h3>
          </div>
        </div>
        <div className="flex items-center">
          <div className="text-right mr-4">
            <p className="text-xs text-[#5A5A5A]">Available</p>
            <p className="text-sm font-medium text-green-600">+2.5%</p>
          </div>
          <div className="p-2 bg-green-100 rounded-full">
            <TrendingUp className="h-4 w-4 text-green-600" />
          </div>
        </div>
      </div>
    </div>
  );
};