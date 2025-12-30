import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, FileText, Calendar, Users } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { WalkthroughButton } from '../walkthrough/WalkthroughButton';

export const EntrepreneurDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2F8F6B]">Entrepreneur Dashboard</h1>
          <p className="text-[#2E2E2E] mt-1">Manage your startup and funding opportunities</p>
        </div>
        <Button variant="primary" leftIcon={<DollarSign size={18} />}>
          Seek Funding
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card hoverable={true}>
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-xl mr-4">
                <DollarSign size={24} className="text-[#2F8F6B]" />
              </div>
              <div>
                <p className="text-sm text-[#2E2E2E]">Total Funding Raised</p>
                <p className="text-2xl font-bold text-[#2F8F6B] mt-1">$1.2M</p>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp size={14} className="mr-1" /> +25% this quarter
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card hoverable={true}>
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-amber-100 rounded-xl mr-4">
                <FileText size={24} className="text-[#2F8F6B]" />
              </div>
              <div>
                <p className="text-sm text-[#2E2E2E]">Active Deals</p>
                <p className="text-2xl font-bold text-[#2F8F6B] mt-1">3</p>
                <p className="text-xs text-[#5A5A5A] mt-1">2 in negotiation</p>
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
                <p className="text-sm text-[#2E2E2E]">Investor Meetings</p>
                <p className="text-2xl font-bold text-[#2F8F6B] mt-1">5</p>
                <p className="text-xs text-[#5A5A5A] mt-1">This week</p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Deals List */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-medium text-[#2F8F6B]">Active Deals</h2>
        </CardHeader>
        <CardBody>
          <div className="space-y-4">
            {[
              { id: 1, name: 'TechWave AI', amount: '$1.5M', status: 'negotiation', stage: 'Series A', investors: 3 },
              { id: 2, name: 'GreenLife Solutions', amount: '$2M', status: 'due-diligence', stage: 'Seed', investors: 1 },
              { id: 3, name: 'HealthPulse', amount: '$800K', status: 'term-sheet', stage: 'Pre-seed', investors: 2 }
            ].map((deal) => (
              <div key={deal.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-amber-50/50 gap-3 transition-colors duration-200">
                <div>
                  <h3 className="font-medium text-[#2E2E2E]">{deal.name}</h3>
                  <p className="text-sm text-[#5A5A5A] mt-1">{deal.amount} • {deal.stage}</p>
                </div>
                <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3">
                  <Badge
                    variant={
                      deal.status === 'negotiation' ? 'warning' :
                      deal.status === 'due-diligence' ? 'secondary' :
                      'primary'
                    }
                  >
                    {deal.status.replace('-', ' ')}
                  </Badge>
                  <div className="flex -space-x-2">
                    {[...Array(deal.investors)].map((_, i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-amber-100 border-2 border-white flex items-center justify-center text-xs text-[#2F8F6B]">
                        I{i+1}
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Funding Received */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-medium text-[#2F8F6B]">Recent Funding Received</h2>
        </CardHeader>
        <CardBody>
          <div className="space-y-4">
            {[
              { id: 1, investor: 'Venture Capital Partners', amount: '$500,000', date: '2024-02-15', type: 'Series A' },
              { id: 2, investor: 'Angel Investor Group', amount: '$300,000', date: '2024-01-20', type: 'Seed' },
              { id: 3, investor: 'Tech Fund LP', amount: '$400,000', date: '2023-12-10', type: 'Pre-seed' }
            ].map((funding) => (
              <div key={funding.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border-b border-gray-200 last:border-0 gap-3 hover:bg-amber-50/50 transition-colors duration-200">
                <div className="flex items-start">
                  <div className="p-2 bg-green-100 rounded-full mr-3 mt-1">
                    <TrendingUp size={16} className="text-[#2F8F6B]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#2E2E2E]">Investment from {funding.investor}</p>
                    <p className="text-sm text-[#5A5A5A] mt-1">{funding.type} • {funding.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-[#2F8F6B]">+${funding.amount}</p>
                  <Badge variant="success" className="mt-1">Completed</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Upcoming Meetings */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-medium text-[#2F8F6B]">Upcoming Meetings</h2>
        </CardHeader>
        <CardBody>
          <div className="space-y-4">
            {[
              { id: 1, investor: 'Global Ventures', date: '2024-03-01', time: '10:00 AM', type: 'Video Call' },
              { id: 2, investor: 'Innovation Capital', date: '2024-03-03', time: '2:00 PM', type: 'In-Person' },
              { id: 3, investor: 'Future Tech Fund', date: '2024-03-05', time: '11:30 AM', type: 'Video Call' }
            ].map((meeting) => (
              <div key={meeting.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-gray-200 rounded-xl gap-3 hover:bg-amber-50/50 transition-colors duration-200">
                <div className="flex items-start">
                  <div className="p-2 bg-blue-100 rounded-full mr-3 mt-1">
                    <Calendar size={16} className="text-[#2F8F6B]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#2E2E2E]">{meeting.investor}</p>
                    <p className="text-sm text-[#5A5A5A] mt-1">{meeting.date} • {meeting.time}</p>
                  </div>
                </div>
                <div className="text-right sm:text-right">
                  <Badge variant="primary" className="mb-2">{meeting.type}</Badge>
                  <Button variant="outline" size="sm">
                    Join Meeting
                  </Button>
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