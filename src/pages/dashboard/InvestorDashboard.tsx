import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, PieChart, Filter, Search, PlusCircle, Calendar, Clock, Phone, Video } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { EntrepreneurCard } from '../../components/entrepreneur/EntrepreneurCard';
import { CalendarView } from '../../components/calendar/CalendarView';
import { UpcomingMeetings } from '../../components/calendar/UpcomingMeetings';
import { MeetingRequests } from '../../components/calendar/MeetingRequests';
import { VideoCallDashboard } from '../../components/videocall/VideoCallDashboard';
import { useAuth } from '../../context/AuthContext';
import { Entrepreneur, Meeting, AvailabilitySlot, MeetingRequest } from '../../types';
import { entrepreneurs } from '../../data/users';
import { getRequestsFromInvestor } from '../../data/collaborationRequests';
import { meetingService } from '../../services/meetingService';

export const InvestorDashboard: React.FC = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [availabilitySlots, setAvailabilitySlots] = useState<AvailabilitySlot[]>([]);
  const [meetingRequests, setMeetingRequests] = useState<MeetingRequest[]>([]);

  useEffect(() => {
    if (user) {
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

  // Get collaboration requests sent by this investor
  const sentRequests = getRequestsFromInvestor(user.id);
  const requestedEntrepreneurIds = sentRequests.map(req => req.entrepreneurId);

  // Filter entrepreneurs based on search and industry filters
  const filteredEntrepreneurs = entrepreneurs.filter(entrepreneur => {
    // Search filter
    const matchesSearch = searchQuery === '' ||
      entrepreneur.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entrepreneur.startupName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entrepreneur.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entrepreneur.pitchSummary.toLowerCase().includes(searchQuery.toLowerCase());

    // Industry filter
    const matchesIndustry = selectedIndustries.length === 0 ||
      selectedIndustries.includes(entrepreneur.industry);

    return matchesSearch && matchesIndustry;
  });

  // Get unique industries for filter
  const industries = Array.from(new Set(entrepreneurs.map(e => e.industry)));

  // Toggle industry selection
  const toggleIndustry = (industry: string) => {
    setSelectedIndustries(prevSelected =>
      prevSelected.includes(industry)
        ? prevSelected.filter(i => i !== industry)
        : [...prevSelected, industry]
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

  // Get upcoming meetings
  const upcomingMeetings = meetings.filter(meeting =>
    new Date(meeting.startTime) >= new Date()
  ).sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

  return (
    <div className="space-y-6 animate-fade-in bg-gradient-to-br from-green-50 to-yellow-50 p-4">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-green-800">Discover Startups</h1>
          <p className="text-green-700">Find and connect with promising entrepreneurs</p>
        </div>

        <Link to="/entrepreneurs">
          <Button
            leftIcon={<PlusCircle size={18} />}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
          >
            View All Startups
          </Button>
        </Link>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-100 to-yellow-50 border border-green-200">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-full mr-4">
                <Users size={20} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-green-800">Total Startups</p>
                <h3 className="text-xl font-semibold text-green-900">{entrepreneurs.length}</h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-gradient-to-br from-green-100 to-yellow-50 border border-green-200">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full mr-4">
                <PieChart size={20} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-green-800">Industries</p>
                <h3 className="text-xl font-semibold text-green-900">{industries.length}</h3>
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

      {/* Filters and search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-2/3">
          <Input
            placeholder="Search startups, industries, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            fullWidth
            startAdornment={<Search size={18} />}
            className="bg-white border-green-300"
          />
        </div>

        <div className="w-full md:w-1/3">
          <div className="flex items-center space-x-2">
            <Filter size={18} className="text-yellow-400" />
            <span className="text-sm font-medium text-yellow-200">Filter by:</span>

            <div className="flex flex-wrap gap-2">
              {industries.map(industry => (
                <Badge
                  key={industry}
                  variant={selectedIndustries.includes(industry) ? 'primary' : 'gray'}
                  className="cursor-pointer bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white"
                  onClick={() => toggleIndustry(industry)}
                >
                  {industry}
                </Badge>
              ))}
            </div>
          </div>
        </div>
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

      {/* Entrepreneurs grid */}
      <div>
        <Card className="bg-gradient-to-br from-green-600 to-green-700 border border-green-500">
          <CardHeader>
            <h2 className="text-lg font-medium text-yellow-300">Featured Startups</h2>
          </CardHeader>

          <CardBody>
            {filteredEntrepreneurs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEntrepreneurs.map(entrepreneur => (
                  <EntrepreneurCard
                    key={entrepreneur.id}
                    entrepreneur={entrepreneur}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-yellow-200">No startups match your filters</p>
                <Button
                  variant="outline"
                  className="mt-2 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedIndustries([]);
                  }}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </CardBody>
        </Card>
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
                { id: '1', contact: 'Tech Startup Inc.', date: 'Today, 11:15 AM', duration: '15:30', type: 'outgoing' },
                { id: '2', contact: 'Green Energy Ltd.', date: 'Yesterday, 4:00 PM', duration: '25:45', type: 'incoming' },
                { id: '3', contact: 'AI Solutions Co.', date: 'Dec 18, 1:30 PM', duration: '18:20', type: 'outgoing' }
              ]}
              onCallStart={(contact) => console.log(`Starting call with ${contact}`)}
            />
          </CardBody>
        </Card>
      </div>
    </div>
  );
};