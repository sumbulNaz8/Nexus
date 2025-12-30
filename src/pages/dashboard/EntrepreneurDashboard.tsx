import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Bell, Calendar, TrendingUp, AlertCircle, PlusCircle, Clock, Phone, Video } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { CollaborationRequestCard } from '../../components/collaboration/CollaborationRequestCard';
import { InvestorCard } from '../../components/investor/InvestorCard';
import { CalendarView } from '../../components/calendar/CalendarView';
import { UpcomingMeetings } from '../../components/calendar/UpcomingMeetings';
import { MeetingRequests } from '../../components/calendar/MeetingRequests';
import { VideoCallDashboard } from '../../components/videocall/VideoCallDashboard';
import { useAuth } from '../../context/AuthContext';
import { CollaborationRequest, Meeting, AvailabilitySlot, MeetingRequest } from '../../types';
import { getRequestsForEntrepreneur } from '../../data/collaborationRequests';
import { investors } from '../../data/users';
import { meetingService } from '../../services/meetingService';

export const EntrepreneurDashboard: React.FC = () => {
  const { user } = useAuth();
  const [collaborationRequests, setCollaborationRequests] = useState<CollaborationRequest[]>([]);
  const [recommendedInvestors, setRecommendedInvestors] = useState(investors.slice(0, 3));
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [availabilitySlots, setAvailabilitySlots] = useState<AvailabilitySlot[]>([]);
  const [meetingRequests, setMeetingRequests] = useState<MeetingRequest[]>([]);

  useEffect(() => {
    if (user) {
      // Load collaboration requests
      const requests = getRequestsForEntrepreneur(user.id);
      setCollaborationRequests(requests);

      // Load calendar data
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

  const handleRequestStatusUpdate = (requestId: string, status: 'accepted' | 'rejected') => {
    setCollaborationRequests(prevRequests =>
      prevRequests.map(req =>
        req.id === requestId ? { ...req, status } : req
      )
    );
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

  const pendingRequests = collaborationRequests.filter(req => req.status === 'pending');
  const upcomingMeetings = meetings.filter(meeting =>
    new Date(meeting.startTime) >= new Date()
  ).sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

  return (
    <div className="space-y-6 animate-fade-in bg-gradient-to-br from-green-50 to-yellow-50 p-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-green-800">Welcome, {user.name}</h1>
          <p className="text-green-700">Here's what's happening with your startup today</p>
        </div>

        <Link to="/investors">
          <Button
            leftIcon={<PlusCircle size={18} />}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
          >
            Find Investors
          </Button>
        </Link>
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
                <p className="text-sm font-medium text-green-800">Pending Requests</p>
                <h3 className="text-xl font-semibold text-green-900">{pendingRequests.length}</h3>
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
                <p className="text-sm font-medium text-green-800">Total Connections</p>
                <h3 className="text-xl font-semibold text-green-900">
                  {collaborationRequests.filter(req => req.status === 'accepted').length}
                </h3>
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
                <p className="text-sm font-medium text-green-800">Upcoming Meetings</p>
                <h3 className="text-xl font-semibold text-green-900">{upcomingMeetings.length}</h3>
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
                <p className="text-sm font-medium text-green-800">Available Slots</p>
                <h3 className="text-xl font-semibold text-green-900">{availabilitySlots.length}</h3>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar view */}
        <div className="lg:col-span-2">
          <Card className="bg-gradient-to-br from-green-600 to-green-700 border border-green-500">
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-yellow-300">Calendar</h2>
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
          <Card className="bg-gradient-to-br from-green-600 to-green-700 border border-green-500">
            <CardHeader>
              <h2 className="text-lg font-medium text-yellow-300">Upcoming Meetings</h2>
            </CardHeader>
            <CardBody>
              <UpcomingMeetings meetings={meetings} />
            </CardBody>
          </Card>

          {/* Meeting requests */}
          <Card className="bg-gradient-to-br from-green-600 to-green-700 border border-green-500">
            <CardHeader>
              <h2 className="text-lg font-medium text-yellow-300">Meeting Requests</h2>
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

      {/* Collaboration requests and recommended investors */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Collaboration requests */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="bg-gradient-to-br from-green-600 to-green-700 border border-green-500">
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-yellow-300">Collaboration Requests</h2>
              <Badge variant="primary" className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">{pendingRequests.length} pending</Badge>
            </CardHeader>

            <CardBody>
              {collaborationRequests.length > 0 ? (
                <div className="space-y-4">
                  {collaborationRequests.map(request => (
                    <CollaborationRequestCard
                      key={request.id}
                      request={request}
                      onStatusUpdate={handleRequestStatusUpdate}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-700 mb-4">
                    <AlertCircle size={24} className="text-yellow-400" />
                  </div>
                  <p className="text-yellow-200">No collaboration requests yet</p>
                  <p className="text-sm text-yellow-100 mt-1">When investors are interested in your startup, their requests will appear here</p>
                </div>
              )}
            </CardBody>
          </Card>
        </div>

        {/* Recommended investors */}
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-green-600 to-green-700 border border-green-500">
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-yellow-300">Recommended Investors</h2>
              <Link to="/investors" className="text-sm font-medium text-yellow-200 hover:text-yellow-300">
                View all
              </Link>
            </CardHeader>

            <CardBody className="space-y-4">
              {recommendedInvestors.map(investor => (
                <InvestorCard
                  key={investor.id}
                  investor={investor}
                  showActions={false}
                />
              ))}
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Video Call Section */}
      <div>
        <Card className="bg-gradient-to-br from-green-600 to-green-700 border border-green-500">
          <CardHeader className="flex justify-between items-center">
            <h2 className="text-lg font-medium text-yellow-300">Video Calls</h2>
            <Link to="/video-call" className="text-sm font-medium text-yellow-200 hover:text-yellow-300">
              Start Call
            </Link>
          </CardHeader>
          <CardBody>
            <VideoCallDashboard
              recentCalls={[
                { id: '1', contact: 'John Smith', date: 'Today, 10:30 AM', duration: '12:45', type: 'outgoing' },
                { id: '2', contact: 'Sarah Johnson', date: 'Yesterday, 2:15 PM', duration: '8:22', type: 'incoming' },
                { id: '3', contact: 'Mike Chen', date: 'Dec 18, 9:45 AM', duration: '22:10', type: 'outgoing' }
              ]}
              onCallStart={(contact) => console.log(`Starting call with ${contact}`)}
            />
          </CardBody>
        </Card>
      </div>
    </div>
  );
};