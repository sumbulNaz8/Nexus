import React, { useState, useEffect } from 'react';
import { Calendar, Users, Bell, TrendingUp, AlertCircle, PlusCircle, Clock, Phone, Video } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { CalendarView } from '../../components/calendar/CalendarView';
import { UpcomingMeetings } from '../../components/calendar/UpcomingMeetings';
import { MeetingRequests } from '../../components/calendar/MeetingRequests';
import { useAuth } from '../../context/AuthContext';
import { Meeting, AvailabilitySlot, MeetingRequest } from '../../types';
import { meetingService } from '../../services/meetingService';

export const CalendarPage: React.FC = () => {
  const { user } = useAuth();
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [availabilitySlots, setAvailabilitySlots] = useState<AvailabilitySlot[]>([]);
  const [meetingRequests, setMeetingRequests] = useState<MeetingRequest[]>([]);

  useEffect(() => {
    if (user) {
      loadCalendarData();
    }
  }, [user]);

  const loadCalendarData = async () => {
    try {
      const [meetingsData, slotsData, requestsData] = await Promise.all([
        meetingService.getMeetings(),
        meetingService.getAvailabilitySlots(),
        meetingService.getMeetingRequests()
      ]);

      setMeetings(meetingsData);
      setAvailabilitySlots(slotsData);
      setMeetingRequests(requestsData);
    } catch (error) {
      console.error('Error loading calendar data:', error);
    }
  };

  const handleAddAvailability = async (slot: AvailabilitySlot) => {
    try {
      await meetingService.addAvailabilitySlot({
        title: slot.title,
        description: slot.description,
        startTime: slot.startTime,
        endTime: slot.endTime
      });
      const slots = await meetingService.getAvailabilitySlots();
      setAvailabilitySlots(slots);
    } catch (error) {
      console.error('Error adding availability slot:', error);
    }
  };

  const handleEditAvailability = async (slot: AvailabilitySlot) => {
    try {
      await meetingService.updateAvailabilitySlot(slot.id, {
        title: slot.title,
        description: slot.description,
        startTime: slot.startTime,
        endTime: slot.endTime
      });
      const slots = await meetingService.getAvailabilitySlots();
      setAvailabilitySlots(slots);
    } catch (error) {
      console.error('Error updating availability slot:', error);
    }
  };

  const handleDeleteAvailability = async (id: string) => {
    try {
      await meetingService.deleteAvailabilitySlot(id);
      const slots = await meetingService.getAvailabilitySlots();
      setAvailabilitySlots(slots);
    } catch (error) {
      console.error('Error deleting availability slot:', error);
    }
  };

  const handleSendMeetingRequest = async (request: Omit<MeetingRequest, 'id' | 'status' | 'createdAt'>) => {
    try {
      await meetingService.sendMeetingRequest(request);
      const requests = await meetingService.getMeetingRequests();
      setMeetingRequests(requests);
    } catch (error) {
      console.error('Error sending meeting request:', error);
    }
  };

  const handleRespondToRequest = async (id: string, status: 'accepted' | 'declined') => {
    try {
      await meetingService.respondToMeetingRequest(id, status);
      const requests = await meetingService.getMeetingRequests();
      setMeetingRequests(requests);

      // Refresh meetings to show newly confirmed meetings
      const meetingsData = await meetingService.getMeetings();
      setMeetings(meetingsData);
    } catch (error) {
      console.error('Error responding to meeting request:', error);
    }
  };

  if (!user) return null;

  const upcomingMeetings = meetings.filter(meeting =>
    new Date(meeting.startTime) >= new Date()
  ).sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

  return (
    <div className="space-y-6 animate-fade-in bg-gradient-to-br from-green-50 to-yellow-50 p-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-green-800">Calendar</h1>
          <p className="text-green-700">Manage your schedule and meetings</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-100 to-yellow-50 border border-green-200">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-full mr-4">
                <Bell size={20} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-green-800">Upcoming Meetings</p>
                <h3 className="text-xl font-semibold text-green-900">{upcomingMeetings.length}</h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-green-100 to-yellow-50 border border-green-200">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full mr-4">
                <Users size={20} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-green-800">Total Meetings</p>
                <h3 className="text-xl font-semibold text-green-900">{meetings.length}</h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-green-100 to-yellow-50 border border-green-200">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full mr-4">
                <Calendar size={20} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-green-800">Available Slots</p>
                <h3 className="text-xl font-semibold text-green-900">{availabilitySlots.length}</h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-green-100 to-yellow-50 border border-green-200">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-green-600 to-green-700 rounded-full mr-4">
                <Clock size={20} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-green-800">Pending Requests</p>
                <h3 className="text-xl font-semibold text-green-900">
                  {meetingRequests.filter(req => req.status === 'pending').length}
                </h3>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar view */}
        <div className="lg:col-span-2">
          <Card className="bg-gradient-to-br from-green-50 to-yellow-50">
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-green-800">Calendar</h2>
            </CardHeader>
            <CardBody>
              <CalendarView
                meetings={meetings}
                availabilitySlots={availabilitySlots}
                meetingRequests={meetingRequests}
                onAddAvailability={handleAddAvailability}
                onEditAvailability={handleEditAvailability}
                onDeleteAvailability={handleDeleteAvailability}
                onSendMeetingRequest={handleSendMeetingRequest}
                onRespondToRequest={handleRespondToRequest}
              />
            </CardBody>
          </Card>
        </div>

        {/* Right sidebar with upcoming meetings and requests */}
        <div className="space-y-6">
          {/* Upcoming meetings */}
          <Card className="bg-gradient-to-br from-green-50 to-yellow-50">
            <CardHeader>
              <h2 className="text-lg font-medium text-green-800">Upcoming Meetings</h2>
            </CardHeader>
            <CardBody>
              <UpcomingMeetings meetings={meetings} />
            </CardBody>
          </Card>

          {/* Meeting requests */}
          <Card className="bg-gradient-to-br from-green-50 to-yellow-50">
            <CardHeader>
              <h2 className="text-lg font-medium text-green-800">Meeting Requests</h2>
            </CardHeader>
            <CardBody>
              <MeetingRequests
                meetingRequests={meetingRequests}
                onRespond={handleRespondToRequest}
              />
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};