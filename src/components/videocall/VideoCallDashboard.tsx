import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Video, Mic, Users, Clock } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface RecentCall {
  id: string;
  contact: string;
  date: string;
  duration: string;
  type: 'incoming' | 'outgoing' | 'missed';
}

interface VideoCallDashboardProps {
  recentCalls: RecentCall[];
  onCallStart: (contact: string) => void;
}

export const VideoCallDashboard: React.FC<VideoCallDashboardProps> = ({
  recentCalls = [],
  onCallStart
}) => {
  const [isCalling, setIsCalling] = useState(false);

  const initiateCall = (contact: string) => {
    setIsCalling(true);
    onCallStart(contact);
    // Reset calling state after a short delay
    setTimeout(() => setIsCalling(false), 1000);
  };

  const getStatusColor = (type: string) => {
    switch (type) {
      case 'incoming': return 'success';
      case 'outgoing': return 'primary';
      case 'missed': return 'error';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Video Calls</h2>
        <Button 
          variant="primary" 
          onClick={() => initiateCall('Someone')}
          disabled={isCalling}
        >
          <Video size={18} className="mr-2" />
          {isCalling ? 'Calling...' : 'Start Call'}
        </Button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-primary-50 border border-primary-100">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-primary-100 rounded-full mr-4">
                <Phone size={20} className="text-primary-700" />
              </div>
              <div>
                <p className="text-sm font-medium text-primary-700">Start Call</p>
                <h3 className="text-xl font-semibold text-primary-900">1</h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-secondary-50 border border-secondary-100">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-secondary-100 rounded-full mr-4">
                <Users size={20} className="text-secondary-700" />
              </div>
              <div>
                <p className="text-sm font-medium text-secondary-700">Participants</p>
                <h3 className="text-xl font-semibold text-secondary-900">2</h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-accent-50 border border-accent-100">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-accent-100 rounded-full mr-4">
                <Clock size={20} className="text-accent-700" />
              </div>
              <div>
                <p className="text-sm font-medium text-accent-700">Avg Duration</p>
                <h3 className="text-xl font-semibold text-accent-900">12m</h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-success-50 border border-success-100">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full mr-4">
                <Mic size={20} className="text-success-700" />
              </div>
              <div>
                <p className="text-sm font-medium text-success-700">Microphone</p>
                <h3 className="text-xl font-semibold text-success-900">On</h3>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Recent Calls */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-medium text-gray-900">Recent Calls</h3>
        </CardHeader>
        <CardBody>
          {recentCalls.length > 0 ? (
            <div className="space-y-3">
              {recentCalls.map(call => (
                <div key={call.id} className="flex items-center justify-between p-3 border-b border-gray-200 last:border-0">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mr-3">
                      <span className="text-primary-700 font-medium">
                        {call.contact.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">{call.contact}</p>
                      <p className="text-sm text-gray-500">{call.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-gray-500">{call.duration}</span>
                    <Badge variant={getStatusColor(call.type)}>
                      {call.type.charAt(0).toUpperCase() + call.type.slice(1)}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => initiateCall(call.contact)}
                    >
                      <Video size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600">No recent calls</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => initiateCall('New Contact')}
              >
                Start New Call
              </Button>
            </div>
          )}
        </CardBody>
      </Card>

      {/* Start Call Section */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-medium text-gray-900">Start New Call</h3>
        </CardHeader>
        <CardBody>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Enter contact name or phone number"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md themed-input"
            />
            <Button
              variant="primary"
              onClick={() => initiateCall('Contact')}
              disabled={isCalling}
            >
              {isCalling ? 'Calling...' : 'Call'}
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};