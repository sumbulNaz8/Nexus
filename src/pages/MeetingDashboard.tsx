import React, { useState, useEffect } from 'react';
import { Meeting, AvailabilitySlot, MeetingRequest } from '../types';
import { CalendarView } from '../components/calendar/CalendarView';
import { MeetingRequests } from '../components/calendar/MeetingRequests';
import { UpcomingMeetings } from '../components/calendar/UpcomingMeetings';
import { meetingService } from '../services/meetingService';

export const MeetingDashboard: React.FC = () => {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [availabilitySlots, setAvailabilitySlots] = useState<AvailabilitySlot[]>([]);
  const [meetingRequests, setMeetingRequests] = useState<MeetingRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [meetingsData, slotsData, requestsData] = await Promise.all([
        meetingService.getMeetings(),
        meetingService.getAvailabilitySlots(),
        meetingService.getMeetingRequests()
      ]);
      
      setMeetings(meetingsData);
      setAvailabilitySlots(slotsData);
      setMeetingRequests(requestsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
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
        </div>
        
        <div className="space-y-6">
          <UpcomingMeetings meetings={meetings} />
          <MeetingRequests 
            meetingRequests={meetingRequests} 
            onRespond={handleRespondToRequest}
          />
        </div>
      </div>
    </div>
  );
};