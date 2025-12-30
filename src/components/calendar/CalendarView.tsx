import React, { useState, useEffect } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import { Meeting, AvailabilitySlot, MeetingRequest } from '../../types';
import { Button } from '../ui/Button';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { AvailabilityForm } from './AvailabilityForm';
import { MeetingRequestModal } from './MeetingRequestModal';

const localizer = momentLocalizer(moment);

interface CalendarViewProps {
  meetings: Meeting[];
  availabilitySlots: AvailabilitySlot[];
  meetingRequests: MeetingRequest[];
  onAddAvailability: (slot: AvailabilitySlot) => void;
  onEditAvailability: (slot: AvailabilitySlot) => void;
  onDeleteAvailability: (id: string) => void;
  onSendMeetingRequest: (request: Omit<MeetingRequest, 'id' | 'status' | 'createdAt'>) => void;
  onRespondToRequest: (id: string, status: 'accepted' | 'declined') => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  meetings,
  availabilitySlots,
  meetingRequests,
  onAddAvailability,
  onEditAvailability,
  onDeleteAvailability,
  onSendMeetingRequest,
  onRespondToRequest
}) => {
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [showMeetingRequestModal, setShowMeetingRequestModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<{ start: Date; end: Date } | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [currentView, setCurrentView] = useState<'month' | 'week' | 'day'>('week');

  // Combine all events for the calendar
  const calendarEvents = [
    ...meetings.map(meeting => ({
      title: meeting.title,
      start: new Date(meeting.startTime),
      end: new Date(meeting.endTime),
      resource: { type: 'meeting', data: meeting }
    })),
    ...availabilitySlots.map(slot => ({
      title: 'Available',
      start: new Date(slot.startTime),
      end: new Date(slot.endTime),
      resource: { type: 'availability', data: slot }
    }))
  ];

  // Ensure we have valid dates for all events
  const validCalendarEvents = calendarEvents.filter(event => {
    return !isNaN(event.start.getTime()) && !isNaN(event.end.getTime());
  });

  const handleSelectSlot = (slotInfo: { start: Date; end: Date }) => {
    setSelectedSlot(slotInfo);
    setShowAvailabilityModal(true);
  };

  const handleSelectEvent = (event: any) => {
    if (event.resource.type === 'availability') {
      setSelectedDate(event.start);
      setShowMeetingRequestModal(true);
    }
  };

  const handleAddAvailability = (slotData: Omit<AvailabilitySlot, 'id'>) => {
    const newSlot: AvailabilitySlot = {
      ...slotData,
      id: `slot-${Date.now()}`
    };
    onAddAvailability(newSlot);
    setShowAvailabilityModal(false);
  };

  const handleSendMeetingRequest = (request: Omit<MeetingRequest, 'id' | 'status' | 'createdAt'>) => {
    onSendMeetingRequest(request);
    setShowMeetingRequestModal(false);
  };

  // Custom event styling based on type
  const eventStyleGetter = (event: any) => {
    let backgroundColor = '';
    let borderColor = '';
    let color = 'white';

    if (event.resource.type === 'meeting') {
      backgroundColor = '#D4AF37'; // Gold for confirmed meetings
      borderColor = '#B8952A';
      color = '#0B3D2E'; // Dark green text for contrast
    } else if (event.resource.type === 'availability') {
      backgroundColor = '#F3E5AB'; // Soft yellow for available slots
      borderColor = '#EBC86B';
      color = '#0B3D2E'; // Dark green text for contrast
    }

    return {
      style: {
        backgroundColor,
        borderColor,
        color,
        borderRadius: '6px',
        opacity: 0.9,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid',
        fontWeight: '500'
      }
    };
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-[#2F8F6B]">Calendar</h2>
        <div className="flex space-x-2">
          <Button
            variant={currentView === 'month' ? 'primary' : 'outline'}
            onClick={() => setCurrentView('month')}
          >
            Month
          </Button>
          <Button
            variant={currentView === 'week' ? 'primary' : 'outline'}
            onClick={() => setCurrentView('week')}
          >
            Week
          </Button>
          <Button
            variant={currentView === 'day' ? 'primary' : 'outline'}
            onClick={() => setCurrentView('day')}
          >
            Day
          </Button>
          <Button onClick={() => setShowAvailabilityModal(true)}>
            Add Availability
          </Button>
        </div>
      </div>

      <Card className="bg-white">
        <CardHeader className="text-[#2F8F6B]">
          <h3 className="font-semibold">Schedule</h3>
        </CardHeader>
        <CardBody>
          <Calendar
            localizer={localizer}
            events={validCalendarEvents}
            startAccessor="start"
            endAccessor="end"
            style={{ height: 600 }}
            views={['month', 'week', 'day']}
            view={currentView}
            selectable
            onSelectSlot={handleSelectSlot}
            onSelectEvent={handleSelectEvent}
            eventPropGetter={eventStyleGetter}
            messages={{
              date: 'Date',
              time: 'Time',
              event: 'Event',
              allDay: 'All Day',
              week: 'Week',
              work_week: 'Work Week',
              day: 'Day',
              month: 'Month',
              previous: 'Back',
              next: 'Next',
              today: 'Today',
              agenda: 'Agenda'
            }}
          />
        </CardBody>
      </Card>

      {/* Availability Modal */}
      <Modal
        isOpen={showAvailabilityModal}
        onClose={() => setShowAvailabilityModal(false)}
        title="Add Availability Slot"
      >
        <AvailabilityForm
          initialData={selectedSlot ? {
            startTime: selectedSlot.start.toISOString(),
            endTime: selectedSlot.end.toISOString()
          } : undefined}
          onSubmit={handleAddAvailability}
          onCancel={() => setShowAvailabilityModal(false)}
        />
      </Modal>

      {/* Meeting Request Modal */}
      <Modal
        isOpen={showMeetingRequestModal}
        onClose={() => setShowMeetingRequestModal(false)}
        title="Send Meeting Request"
      >
        {selectedDate && (
          <MeetingRequestModal
            selectedDate={selectedDate}
            availabilitySlots={availabilitySlots}
            onSubmit={handleSendMeetingRequest}
            onCancel={() => setShowMeetingRequestModal(false)}
          />
        )}
      </Modal>
    </div>
  );
};