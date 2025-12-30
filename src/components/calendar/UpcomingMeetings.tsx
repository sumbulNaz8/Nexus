import React from 'react';
import { Meeting } from '../../types';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface UpcomingMeetingsProps {
  meetings: Meeting[];
}

export const UpcomingMeetings: React.FC<UpcomingMeetingsProps> = ({ meetings }) => {
  const upcomingMeetings = meetings.filter(meeting => 
    new Date(meeting.startTime) >= new Date()
  ).sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'success';
      case 'rescheduled': return 'warning';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Meetings</h2>
      
      {upcomingMeetings.length > 0 ? (
        <div className="space-y-4">
          {upcomingMeetings.map(meeting => (
            <Card key={meeting.id}>
              <CardBody>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{meeting.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{meeting.description}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <span>
                        {new Date(meeting.startTime).toLocaleString()}
                      </span>
                      <span>to</span>
                      <span>
                        {new Date(meeting.endTime).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 mt-2">
                      <Badge variant={getStatusColor(meeting.status)}>
                        {meeting.status.charAt(0).toUpperCase() + meeting.status.slice(1)}
                      </Badge>
                      {meeting.participants && (
                        <span className="text-xs text-gray-500">
                          {meeting.participants.length} participant{meeting.participants.length !== 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">
                      {new Date(meeting.startTime).toLocaleDateString()}
                    </span>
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
              <p className="text-gray-600">No upcoming meetings scheduled</p>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
};