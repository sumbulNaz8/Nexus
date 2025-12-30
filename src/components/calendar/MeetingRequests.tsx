import React from 'react';
import { MeetingRequest } from '../../types';
import { Button } from '../ui/Button';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface MeetingRequestsProps {
  meetingRequests: MeetingRequest[];
  onRespond: (id: string, status: 'accepted' | 'declined') => void;
}

export const MeetingRequests: React.FC<MeetingRequestsProps> = ({
  meetingRequests,
  onRespond
}) => {
  const pendingRequests = meetingRequests.filter(req => req.status === 'pending');
  const otherRequests = meetingRequests.filter(req => req.status !== 'pending');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'success';
      case 'declined': return 'error';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Meeting Requests</h2>
        
        {pendingRequests.length > 0 ? (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-800">Pending Requests</h3>
            {pendingRequests.map(request => (
              <Card key={request.id}>
                <CardBody>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{request.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{request.description}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <span>
                          {new Date(request.startTime).toLocaleString()}
                        </span>
                        <span>to</span>
                        <span>
                          {new Date(request.endTime).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Badge variant={getStatusColor(request.status)}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </Badge>
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => onRespond(request.id, 'accepted')}
                      >
                        Accept
                      </Button>
                      <Button
                        variant="error"
                        size="sm"
                        onClick={() => onRespond(request.id, 'declined')}
                      >
                        Decline
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardBody>
              <div className="text-center py-8">
                <p className="text-gray-600">No pending meeting requests</p>
              </div>
            </CardBody>
          </Card>
        )}
      </div>

      {otherRequests.length > 0 && (
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4">Past Requests</h3>
          <div className="space-y-4">
            {otherRequests.map(request => (
              <Card key={request.id}>
                <CardBody>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{request.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{request.description}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <span>
                          {new Date(request.startTime).toLocaleString()}
                        </span>
                        <span>to</span>
                        <span>
                          {new Date(request.endTime).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    
                    <Badge variant={getStatusColor(request.status)}>
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </Badge>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};