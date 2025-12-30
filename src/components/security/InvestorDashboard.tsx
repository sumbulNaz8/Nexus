import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, CreditCard, Users } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../ui/Card';
import { Button } from '../ui/Button';
import { WalkthroughButton } from '../walkthrough/WalkthroughButton';

export const InvestorDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2F8F6B]">Investor Dashboard</h1>
          <p className="text-[#2E2E2E] mt-1">Manage your investments and portfolio</p>
        </div>
        <Button variant="primary" leftIcon={<DollarSign size={18} />}>
          Fund Deal
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card hoverable={true}>
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-amber-100 rounded-xl mr-4">
                <DollarSign size={24} className="text-[#2F8F6B]" />
              </div>
              <div>
                <p className="text-sm text-[#2E2E2E]">Total Portfolio Value</p>
                <p className="text-2xl font-bold text-[#2F8F6B] mt-1">$2.4M</p>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp size={14} className="mr-1" /> +12.5% this month
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card hoverable={true}>
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-xl mr-4">
                <TrendingUp size={24} className="text-[#2F8F6B]" />
              </div>
              <div>
                <p className="text-sm text-[#2E2E2E]">Active Investments</p>
                <p className="text-2xl font-bold text-[#2F8F6B] mt-1">12</p>
                <p className="text-xs text-[#5A5A5A] mt-1">+3 this month</p>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card hoverable={true}>
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-violet-100 rounded-xl mr-4">
                <Users size={24} className="text-[#2F8F6B]" />
              </div>
              <div>
                <p className="text-sm text-[#2E2E2E]">Portfolio Companies</p>
                <p className="text-2xl font-bold text-[#2F8F6B] mt-1">8</p>
                <p className="text-xs text-[#5A5A5A] mt-1">+1 this month</p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Wallet Overview */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-medium text-[#2F8F6B]">Wallet Overview</h2>
        </CardHeader>
        <CardBody>
          <div className="flex flex-col sm:flex-row items-center justify-between p-5 bg-white rounded-xl gap-4 border border-gray-200 shadow-soft">
            <div className="flex items-center">
              <div className="p-3 bg-amber-100 rounded-xl mr-4">
                <CreditCard size={20} className="text-[#2F8F6B]" />
              </div>
              <div>
                <p className="text-sm text-[#2E2E2E]">Available Balance</p>
                <p className="text-xl font-bold text-[#2F8F6B] mt-1">$45,678.90</p>
              </div>
            </div>
            <div className="text-right sm:text-right">
              <p className="text-sm text-[#2E2E2E]">Last Updated</p>
              <p className="text-sm font-medium text-[#2F8F6B] mt-1">Today, 10:30 AM</p>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-medium text-[#2F8F6B]">Recent Transactions</h2>
        </CardHeader>
        <CardBody>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b border-gray-200 last:border-0 gap-3 hover:bg-amber-50/50 transition-colors duration-200">
                <div className="flex items-start">
                  <div className="p-2 bg-green-100 rounded-full mr-3 mt-1">
                    <TrendingUp size={16} className="text-[#2F8F6B]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#2E2E2E]">Investment in TechStart</p>
                    <p className="text-sm text-[#5A5A5A] mt-1">Series A Round</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-[#2F8F6B]">-$500,000.00</p>
                  <p className="text-sm text-[#5A5A5A] mt-1">2024-02-15</p>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      <WalkthroughButton />
    </div>
  );
};