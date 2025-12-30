import React, { useState } from 'react';
import { AvailabilitySlot, MeetingRequest } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface MeetingRequestModalProps {
  selectedDate: Date;
  availabilitySlots: AvailabilitySlot[];
  onSubmit: (data: Omit<MeetingRequest, 'id' | 'status' | 'createdAt'>) => void;
  onCancel: () => void;
}

export const MeetingRequestModal: React.FC<MeetingRequestModalProps> = ({
  selectedDate,
  availabilitySlots,
  onSubmit,
  onCancel
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: '',
    endTime: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Filter availability slots for the selected date
  const dateStr = selectedDate.toISOString().split('T')[0];
  const availableSlots = availabilitySlots.filter(slot => {
    const slotDate = new Date(slot.startTime).toISOString().split('T')[0];
    return slotDate === dateStr;
  });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.startTime) {
      newErrors.startTime = 'Start time is required';
    }
    
    if (!formData.endTime) {
      newErrors.endTime = 'End time is required';
    }
    
    if (formData.startTime && formData.endTime && new Date(formData.startTime) >= new Date(formData.endTime)) {
      newErrors.endTime = 'End time must be after start time';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validate()) {
      onSubmit({
        title: formData.title,
        description: formData.description,
        startTime: formData.startTime,
        endTime: formData.endTime,
        status: 'pending',
        createdAt: new Date().toISOString()
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSlotSelect = (slot: AvailabilitySlot) => {
    setFormData({
      title: `Meeting: ${new Date(slot.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${new Date(slot.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      description: '',
      startTime: slot.startTime,
      endTime: slot.endTime
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Meeting Title
        </label>
        <Input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Meeting title"
          error={errors.title}
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description (Optional)
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          rows={3}
          placeholder="Meeting description..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Time
          </label>
          <Input
            type="datetime-local"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            error={errors.startTime}
          />
          {errors.startTime && (
            <p className="mt-1 text-sm text-red-600">{errors.startTime}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            End Time
          </label>
          <Input
            type="datetime-local"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            error={errors.endTime}
          />
          {errors.endTime && (
            <p className="mt-1 text-sm text-red-600">{errors.endTime}</p>
          )}
        </div>
      </div>

      {availableSlots.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Available Time Slots
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {availableSlots.map(slot => (
              <div
                key={slot.id}
                className={`p-3 border rounded-md cursor-pointer hover:bg-gray-50 ${
                  formData.startTime === slot.startTime && formData.endTime === slot.endTime
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200'
                }`}
                onClick={() => handleSlotSelect(slot)}
              >
                <div className="font-medium">
                  {new Date(slot.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -{' '}
                  {new Date(slot.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
                <div className="text-sm text-gray-600">{slot.title}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          Send Meeting Request
        </Button>
      </div>
    </form>
  );
};