import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const TimeSlotSelector = ({ 
  formData, 
  onFormChange, 
  errors = {},
  conflictData = [] 
}) => {
  const [selectedDate, setSelectedDate] = useState(formData?.date || '');
  const [startTime, setStartTime] = useState(formData?.startTime || '');
  const [endTime, setEndTime] = useState(formData?.endTime || '');
  const [duration, setDuration] = useState(formData?.duration || 60);
  const [isRecurring, setIsRecurring] = useState(formData?.isRecurring || false);

  // Mock conflict data for demonstration
  const mockConflicts = [
    { time: '09:00', room: 'Conference Room A', conflict: true },
    { time: '10:00', room: 'Conference Room A', conflict: false },
    { time: '11:00', room: 'Conference Room A', conflict: true },
    { time: '14:00', room: 'Conference Room A', conflict: false },
    { time: '15:00', room: 'Conference Room A', conflict: false },
    { time: '16:00', room: 'Conference Room A', conflict: true }
  ];

  const durationOptions = [
    { value: 15, label: '15 minutes' },
    { value: 30, label: '30 minutes' },
    { value: 45, label: '45 minutes' },
    { value: 60, label: '1 hour' },
    { value: 90, label: '1.5 hours' },
    { value: 120, label: '2 hours' },
    { value: 180, label: '3 hours' },
    { value: 240, label: '4 hours' },
    { value: 480, label: '8 hours (Full Day)' }
  ];

  const recurringPatterns = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'biweekly', label: 'Bi-weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'custom', label: 'Custom Pattern' }
  ];

  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30'
  ];

  // Calculate end time based on start time and duration
  useEffect(() => {
    if (startTime && duration) {
      const [hours, minutes] = startTime?.split(':')?.map(Number);
      const startMinutes = hours * 60 + minutes;
      const endMinutes = startMinutes + duration;
      const endHours = Math.floor(endMinutes / 60);
      const endMins = endMinutes % 60;
      const calculatedEndTime = `${endHours?.toString()?.padStart(2, '0')}:${endMins?.toString()?.padStart(2, '0')}`;
      setEndTime(calculatedEndTime);
      onFormChange('endTime', calculatedEndTime);
    }
  }, [startTime, duration, onFormChange]);

  const handleDateChange = (value) => {
    setSelectedDate(value);
    onFormChange('date', value);
  };

  const handleStartTimeChange = (value) => {
    setStartTime(value);
    onFormChange('startTime', value);
  };

  const handleDurationChange = (value) => {
    setDuration(value);
    onFormChange('duration', value);
  };

  const handleRecurringChange = (checked) => {
    setIsRecurring(checked);
    onFormChange('isRecurring', checked);
  };

  const isTimeSlotConflicted = (time) => {
    return mockConflicts?.some(conflict => conflict?.time === time && conflict?.conflict);
  };

  const getMinDate = () => {
    const today = new Date();
    return today?.toISOString()?.split('T')?.[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate?.setMonth(maxDate?.getMonth() + 6);
    return maxDate?.toISOString()?.split('T')?.[0];
  };

  return (
    <div className="bg-card brutalist-border border-border p-6">
      <div className="mb-6">
        <h2 className="font-heading font-900 text-xl text-foreground mb-2">
          TIME & SCHEDULE
        </h2>
        <div className="w-12 h-1 bg-primary" />
      </div>
      <div className="space-y-6">
        {/* Date Selection */}
        <Input
          label="MEETING DATE"
          type="date"
          value={selectedDate}
          onChange={(e) => handleDateChange(e?.target?.value)}
          error={errors?.date}
          required
          min={getMinDate()}
          max={getMaxDate()}
          className="mb-4"
        />

        {/* Time Selection Grid */}
        <div className="mb-6">
          <label className="block text-sm font-heading font-700 text-foreground mb-4">
            START TIME
          </label>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
            {timeSlots?.map((time) => {
              const isConflicted = isTimeSlotConflicted(time);
              const isSelected = startTime === time;
              
              return (
                <button
                  key={time}
                  type="button"
                  onClick={() => !isConflicted && handleStartTimeChange(time)}
                  disabled={isConflicted}
                  className={`
                    px-3 py-2 text-sm font-mono brutalist-border brutalist-transition
                    ${isSelected 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : isConflicted 
                        ? 'bg-error text-error-foreground border-error cursor-not-allowed opacity-75'
                        : 'bg-input text-foreground border-border hover:border-primary hover:bg-muted'
                    }
                  `}
                >
                  {time}
                  {isConflicted && (
                    <div className="text-xs mt-1">
                      BLOCKED
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          {errors?.startTime && (
            <p className="mt-2 text-sm text-error font-medium">
              {errors?.startTime}
            </p>
          )}
        </div>

        {/* Duration Selection */}
        <Select
          label="DURATION"
          placeholder="Select duration"
          options={durationOptions}
          value={duration}
          onChange={handleDurationChange}
          error={errors?.duration}
          required
          className="mb-4"
        />

        {/* Calculated End Time Display */}
        <div className="bg-muted brutalist-border border-border p-4">
          <div className="flex items-center justify-between">
            <span className="font-heading font-700 text-sm text-foreground">
              CALCULATED END TIME:
            </span>
            <span className="font-mono text-lg text-foreground">
              {endTime || '--:--'}
            </span>
          </div>
        </div>

        {/* Recurring Meeting Options */}
        <div className="pt-4 border-t-3 border-border">
          <Checkbox
            label="RECURRING MEETING"
            description="Create a series of meetings with the same details"
            checked={isRecurring}
            onChange={(e) => handleRecurringChange(e?.target?.checked)}
            className="mb-4"
          />

          {isRecurring && (
            <div className="space-y-4 pl-6 border-l-3 border-primary">
              <Select
                label="RECURRENCE PATTERN"
                placeholder="Select pattern"
                options={recurringPatterns}
                value={formData?.recurringPattern || ''}
                onChange={(value) => onFormChange('recurringPattern', value)}
                error={errors?.recurringPattern}
                required
                className="mb-4"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="END DATE"
                  type="date"
                  value={formData?.recurringEndDate || ''}
                  onChange={(e) => onFormChange('recurringEndDate', e?.target?.value)}
                  error={errors?.recurringEndDate}
                  min={selectedDate}
                  max={getMaxDate()}
                />

                <Input
                  label="NUMBER OF OCCURRENCES"
                  type="number"
                  placeholder="Max 52 occurrences"
                  value={formData?.occurrenceCount || ''}
                  onChange={(e) => onFormChange('occurrenceCount', parseInt(e?.target?.value) || '')}
                  error={errors?.occurrenceCount}
                  min="1"
                  max="52"
                />
              </div>

              <div className="bg-warning/10 brutalist-border border-warning p-4">
                <div className="flex items-start space-x-3">
                  <Icon name="AlertTriangle" size={20} className="text-warning flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading font-700 text-sm text-foreground mb-1">
                      RECURRING BOOKING NOTICE
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Recurring meetings will be subject to room availability for each occurrence. 
                      Conflicts may require manual rescheduling of individual sessions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Buffer Time Options */}
        <div className="pt-4 border-t-3 border-border">
          <h3 className="font-heading font-700 text-sm text-foreground mb-4">
            BUFFER TIME SETTINGS
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="SETUP TIME"
              placeholder="Before meeting"
              options={[
                { value: 0, label: 'No buffer' },
                { value: 5, label: '5 minutes' },
                { value: 10, label: '10 minutes' },
                { value: 15, label: '15 minutes' },
                { value: 30, label: '30 minutes' }
              ]}
              value={formData?.setupTime || 0}
              onChange={(value) => onFormChange('setupTime', value)}
              className="mb-4"
            />

            <Select
              label="CLEANUP TIME"
              placeholder="After meeting"
              options={[
                { value: 0, label: 'No buffer' },
                { value: 5, label: '5 minutes' },
                { value: 10, label: '10 minutes' },
                { value: 15, label: '15 minutes' },
                { value: 30, label: '30 minutes' }
              ]}
              value={formData?.cleanupTime || 0}
              onChange={(value) => onFormChange('cleanupTime', value)}
              className="mb-4"
            />
          </div>
        </div>

        {/* Conflict Warning */}
        {conflictData?.length > 0 && (
          <div className="bg-error/10 brutalist-border border-error p-4">
            <div className="flex items-start space-x-3">
              <Icon name="AlertCircle" size={20} className="text-error flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-heading font-700 text-sm text-foreground mb-2">
                  SCHEDULING CONFLICTS DETECTED
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {conflictData?.map((conflict, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Icon name="X" size={12} className="text-error" />
                      <span>{conflict?.message}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TimeSlotSelector;