import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const BookingPoliciesSection = ({ onSave, onReset }) => {
  const [policies, setPolicies] = useState({
    maxBookingDuration: "8",
    advanceBookingDays: "30",
    minBookingDuration: "30",
    maxDailyBookings: "5",
    requireApproval: true,
    allowRecurring: true,
    bufferTime: "15",
    cancellationDeadline: "2",
    noShowPenalty: true,
    weekendBooking: false
  });

  const [hasChanges, setHasChanges] = useState(false);

  const timeOptions = [
    { value: "15", label: "15 minutes" },
    { value: "30", label: "30 minutes" },
    { value: "45", label: "45 minutes" },
    { value: "60", label: "1 hour" }
  ];

  const durationOptions = [
    { value: "1", label: "1 hour" },
    { value: "2", label: "2 hours" },
    { value: "4", label: "4 hours" },
    { value: "8", label: "8 hours" },
    { value: "24", label: "All day" }
  ];

  const handlePolicyChange = (key, value) => {
    setPolicies(prev => ({
      ...prev,
      [key]: value
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onSave(policies);
    setHasChanges(false);
  };

  const handleReset = () => {
    onReset();
    setHasChanges(false);
  };

  return (
    <div className="space-y-6 lg:space-y-8 xl:space-y-10 max-w-full">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0 lg:space-x-6">
        <div className="flex-1 min-w-0">
          <h2 className="font-heading font-700 text-xl lg:text-2xl xl:text-3xl text-foreground mb-2">
            BOOKING POLICIES CONFIGURATION
          </h2>
          <p className="text-muted-foreground text-sm lg:text-base xl:text-lg">
            Configure room booking rules and restrictions for all users
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-3 flex-shrink-0">
          {hasChanges && (
            <div className="flex items-center space-x-2 px-3 py-1 lg:px-4 lg:py-2 bg-warning text-warning-foreground brutalist-border border-warning">
              <Icon name="AlertTriangle" size={16} />
              <span className="text-xs lg:text-sm font-medium">UNSAVED CHANGES</span>
            </div>
          )}
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={handleReset}
              disabled={!hasChanges}
              iconName="RotateCcw"
              iconPosition="left"
              className="px-4 py-2 lg:px-6 lg:py-3"
            >
              Reset
            </Button>
            <Button
              variant="default"
              onClick={handleSave}
              disabled={!hasChanges}
              iconName="Save"
              iconPosition="left"
              className="px-4 py-2 lg:px-6 lg:py-3"
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      {/* Time Restrictions */}
      <div className="bg-card brutalist-border border-border p-4 lg:p-6 xl:p-8">
        <h3 className="font-heading font-700 text-lg lg:text-xl text-foreground mb-4 lg:mb-6 flex items-center">
          <Icon name="Clock" size={20} className="mr-2 lg:mr-3 lg:w-6 lg:h-6" />
          TIME RESTRICTIONS
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6 xl:gap-8">
          <div className="space-y-2">
            <Select
              label="Maximum Booking Duration"
              description="Longest single booking allowed"
              options={durationOptions}
              value={policies?.maxBookingDuration}
              onChange={(value) => handlePolicyChange('maxBookingDuration', value)}
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <Select
              label="Minimum Booking Duration"
              description="Shortest booking allowed"
              options={timeOptions}
              value={policies?.minBookingDuration}
              onChange={(value) => handlePolicyChange('minBookingDuration', value)}
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <Select
              label="Buffer Time Between Bookings"
              description="Cleanup time between meetings"
              options={timeOptions}
              value={policies?.bufferTime}
              onChange={(value) => handlePolicyChange('bufferTime', value)}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Booking Limits */}
      <div className="bg-card brutalist-border border-border p-4 lg:p-6 xl:p-8">
        <h3 className="font-heading font-700 text-lg lg:text-xl text-foreground mb-4 lg:mb-6 flex items-center">
          <Icon name="Users" size={20} className="mr-2 lg:mr-3 lg:w-6 lg:h-6" />
          BOOKING LIMITS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6 xl:gap-8">
          <div className="space-y-2">
            <Input
              label="Advance Booking Days"
              description="How far ahead users can book"
              type="number"
              value={policies?.advanceBookingDays}
              onChange={(e) => handlePolicyChange('advanceBookingDays', e?.target?.value)}
              min="1"
              max="365"
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <Input
              label="Max Daily Bookings Per User"
              description="Daily booking limit per person"
              type="number"
              value={policies?.maxDailyBookings}
              onChange={(e) => handlePolicyChange('maxDailyBookings', e?.target?.value)}
              min="1"
              max="20"
              className="w-full"
            />
          </div>
          <div className="space-y-2 md:col-span-2 xl:col-span-1">
            <Input
              label="Cancellation Deadline (Hours)"
              description="Minimum notice for cancellation"
              type="number"
              value={policies?.cancellationDeadline}
              onChange={(e) => handlePolicyChange('cancellationDeadline', e?.target?.value)}
              min="1"
              max="72"
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Policy Toggles */}
      <div className="bg-card brutalist-border border-border p-4 lg:p-6 xl:p-8">
        <h3 className="font-heading font-700 text-lg lg:text-xl text-foreground mb-4 lg:mb-6 flex items-center">
          <Icon name="ToggleLeft" size={20} className="mr-2 lg:mr-3 lg:w-6 lg:h-6" />
          POLICY CONTROLS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 xl:gap-8">
          <div className="space-y-4">
            <Checkbox
              label="Require Manager Approval"
              description="All bookings need manager approval"
              checked={policies?.requireApproval}
              onChange={(e) => handlePolicyChange('requireApproval', e?.target?.checked)}
              className="w-full"
            />
            <Checkbox
              label="Allow Recurring Bookings"
              description="Users can create recurring meetings"
              checked={policies?.allowRecurring}
              onChange={(e) => handlePolicyChange('allowRecurring', e?.target?.checked)}
              className="w-full"
            />
          </div>
          <div className="space-y-4">
            <Checkbox
              label="No-Show Penalty System"
              description="Track and penalize no-shows"
              checked={policies?.noShowPenalty}
              onChange={(e) => handlePolicyChange('noShowPenalty', e?.target?.checked)}
              className="w-full"
            />
            <Checkbox
              label="Weekend Booking Allowed"
              description="Allow bookings on weekends"
              checked={policies?.weekendBooking}
              onChange={(e) => handlePolicyChange('weekendBooking', e?.target?.checked)}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Policy Preview */}
      <div className="bg-muted brutalist-border border-border p-4 lg:p-6 xl:p-8">
        <h3 className="font-heading font-700 text-lg lg:text-xl text-foreground mb-4 lg:mb-6 flex items-center">
          <Icon name="Eye" size={20} className="mr-2 lg:mr-3 lg:w-6 lg:h-6" />
          POLICY SUMMARY
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6 xl:gap-8 text-sm lg:text-base">
          <div className="space-y-3 lg:space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-muted-foreground">Max Duration:</span>
              <span className="font-medium">{policies?.maxBookingDuration} hours</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-muted-foreground">Min Duration:</span>
              <span className="font-medium">{policies?.minBookingDuration} minutes</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-muted-foreground">Buffer Time:</span>
              <span className="font-medium">{policies?.bufferTime} minutes</span>
            </div>
          </div>
          <div className="space-y-3 lg:space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-muted-foreground">Advance Booking:</span>
              <span className="font-medium">{policies?.advanceBookingDays} days</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-muted-foreground">Daily Limit:</span>
              <span className="font-medium">{policies?.maxDailyBookings} bookings</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-muted-foreground">Cancellation:</span>
              <span className="font-medium">{policies?.cancellationDeadline} hours notice</span>
            </div>
          </div>
          <div className="space-y-3 lg:space-y-4 md:col-span-2 xl:col-span-1">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-muted-foreground">Approval Required:</span>
              <span className={`font-medium ${policies?.requireApproval ? 'text-warning' : 'text-success'}`}>
                {policies?.requireApproval ? 'YES' : 'NO'}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-muted-foreground">Weekend Access:</span>
              <span className={`font-medium ${policies?.weekendBooking ? 'text-success' : 'text-error'}`}>
                {policies?.weekendBooking ? 'ALLOWED' : 'RESTRICTED'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPoliciesSection;