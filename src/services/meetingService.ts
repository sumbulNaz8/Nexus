// src/services/meetingService.ts
import { Meeting, AvailabilitySlot, MeetingRequest } from '../types';

// Mock data storage
let mockMeetings: Meeting[] = [
  {
    id: 'meeting-1',
    title: 'Team Standup',
    description: 'Daily team standup meeting',
    startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
    endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000).toISOString(), // 1 hour later
    status: 'confirmed',
    participants: ['user1@example.com', 'user2@example.com'],
    createdAt: new Date().toISOString()
  }
];

let mockAvailabilitySlots: AvailabilitySlot[] = [
  {
    id: 'slot-1',
    title: 'Available',
    description: 'Open for meetings',
    startTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
    endTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000).toISOString(), // 2 hours later
  },
  {
    id: 'slot-2',
    title: 'Available',
    description: 'Open for meetings',
    startTime: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days from now
    endTime: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000 + 1 * 60 * 60 * 1000).toISOString(), // 1 hour later
  }
];

let mockMeetingRequests: MeetingRequest[] = [
  {
    id: 'request-1',
    title: 'Project Discussion',
    description: 'Discuss project timeline',
    startTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000).toISOString(),
    status: 'pending',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
  }
];

export const meetingService = {
  // Meetings
  getMeetings: (): Promise<Meeting[]> => {
    return Promise.resolve([...mockMeetings]);
  },

  addMeeting: (meeting: Omit<Meeting, 'id' | 'status' | 'createdAt'>): Promise<Meeting> => {
    const newMeeting: Meeting = {
      ...meeting,
      id: `meeting-${Date.now()}`,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    mockMeetings.push(newMeeting);
    return Promise.resolve(newMeeting);
  },

  updateMeeting: (id: string, updates: Partial<Meeting>): Promise<Meeting | null> => {
    const index = mockMeetings.findIndex(m => m.id === id);
    if (index !== -1) {
      mockMeetings[index] = { ...mockMeetings[index], ...updates };
      return Promise.resolve(mockMeetings[index]);
    }
    return Promise.resolve(null);
  },

  deleteMeeting: (id: string): Promise<boolean> => {
    const initialLength = mockMeetings.length;
    mockMeetings = mockMeetings.filter(m => m.id !== id);
    return Promise.resolve(mockMeetings.length < initialLength);
  },

  // Availability Slots
  getAvailabilitySlots: (): Promise<AvailabilitySlot[]> => {
    return Promise.resolve([...mockAvailabilitySlots]);
  },

  addAvailabilitySlot: (slot: Omit<AvailabilitySlot, 'id'>): Promise<AvailabilitySlot> => {
    const newSlot: AvailabilitySlot = {
      ...slot,
      id: `slot-${Date.now()}`
    };
    mockAvailabilitySlots.push(newSlot);
    return Promise.resolve(newSlot);
  },

  updateAvailabilitySlot: (id: string, updates: Partial<AvailabilitySlot>): Promise<AvailabilitySlot | null> => {
    const index = mockAvailabilitySlots.findIndex(s => s.id === id);
    if (index !== -1) {
      mockAvailabilitySlots[index] = { ...mockAvailabilitySlots[index], ...updates };
      return Promise.resolve(mockAvailabilitySlots[index]);
    }
    return Promise.resolve(null);
  },

  deleteAvailabilitySlot: (id: string): Promise<boolean> => {
    const initialLength = mockAvailabilitySlots.length;
    mockAvailabilitySlots = mockAvailabilitySlots.filter(s => s.id !== id);
    return Promise.resolve(mockAvailabilitySlots.length < initialLength);
  },

  // Meeting Requests
  getMeetingRequests: (): Promise<MeetingRequest[]> => {
    return Promise.resolve([...mockMeetingRequests]);
  },

  sendMeetingRequest: (request: Omit<MeetingRequest, 'id' | 'status' | 'createdAt'>): Promise<MeetingRequest> => {
    const newRequest: MeetingRequest = {
      ...request,
      id: `request-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    mockMeetingRequests.push(newRequest);
    return Promise.resolve(newRequest);
  },

  respondToMeetingRequest: (id: string, status: 'accepted' | 'declined'): Promise<MeetingRequest | null> => {
    const index = mockMeetingRequests.findIndex(r => r.id === id);
    if (index !== -1) {
      mockMeetingRequests[index] = { ...mockMeetingRequests[index], status };
      
      // If accepted, create a corresponding meeting
      if (status === 'accepted') {
        const request = mockMeetingRequests[index];
        const newMeeting: Meeting = {
          id: `meeting-${Date.now()}`,
          title: request.title,
          description: request.description,
          startTime: request.startTime,
          endTime: request.endTime,
          status: 'confirmed',
          createdAt: new Date().toISOString()
        };
        mockMeetings.push(newMeeting);
      }
      
      return Promise.resolve(mockMeetingRequests[index]);
    }
    return Promise.resolve(null);
  }
};