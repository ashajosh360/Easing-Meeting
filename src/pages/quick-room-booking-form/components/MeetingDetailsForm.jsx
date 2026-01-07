import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const MeetingDetailsForm = ({ 
  formData, 
  onFormChange, 
  errors = {}, 
  userRole = 'employee' 
}) => {
  const meetingTypes = [
    { value: 'team-meeting', label: 'Team Meeting' },
    { value: 'client-presentation', label: 'Client Presentation' },
    { value: 'training', label: 'Training Session' },
    { value: 'interview', label: 'Interview' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'conference-call', label: 'Conference Call' },
    { value: 'brainstorming', label: 'Brainstorming' },
    { value: 'board-meeting', label: 'Board Meeting' }
  ];

  const departments = [
    { value: 'engineering', label: 'Engineering' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Sales' },
    { value: 'hr', label: 'Human Resources' },
    { value: 'finance', label: 'Finance' },
    { value: 'operations', label: 'Operations' },
    { value: 'executive', label: 'Executive' }
  ];

  const costCenters = [
    { value: 'cc-001', label: 'CC-001 - Engineering R&D' },
    { value: 'cc-002', label: 'CC-002 - Marketing Campaigns' },
    { value: 'cc-003', label: 'CC-003 - Sales Operations' },
    { value: 'cc-004', label: 'CC-004 - HR Training' },
    { value: 'cc-005', label: 'CC-005 - Finance Operations' },
    { value: 'cc-006', label: 'CC-006 - Executive Meetings' }
  ];

  const priorityLevels = [
    { value: 'low', label: 'Low Priority' },
    { value: 'normal', label: 'Normal Priority' },
    { value: 'high', label: 'High Priority' },
    { value: 'urgent', label: 'Urgent Priority' }
  ];

  const handleInputChange = (field, value) => {
    onFormChange(field, value);
  };

  return (
    <div className="bg-card brutalist-border border-border p-6">
      <div className="mb-6">
        <h2 className="font-heading font-900 text-xl text-foreground mb-2">
          MEETING DETAILS
        </h2>
        <div className="w-12 h-1 bg-primary" />
      </div>
      <div className="space-y-6">
        {/* Meeting Title */}
        <Input
          label="MEETING TITLE"
          type="text"
          placeholder="Enter meeting title"
          value={formData?.title || ''}
          onChange={(e) => handleInputChange('title', e?.target?.value)}
          error={errors?.title}
          required
          className="mb-4"
        />

        {/* Meeting Type */}
        <Select
          label="MEETING TYPE"
          placeholder="Select meeting type"
          options={meetingTypes}
          value={formData?.meetingType || ''}
          onChange={(value) => handleInputChange('meetingType', value)}
          error={errors?.meetingType}
          required
          className="mb-4"
        />

        {/* Description */}
        <div className="mb-4">
          <label className="block text-sm font-heading font-700 text-foreground mb-2">
            DESCRIPTION
          </label>
          <textarea
            className="w-full h-24 px-4 py-3 bg-input text-foreground brutalist-border border-border focus:border-primary focus:outline-none resize-none"
            placeholder="Meeting agenda and details"
            value={formData?.description || ''}
            onChange={(e) => handleInputChange('description', e?.target?.value)}
          />
          {errors?.description && (
            <p className="mt-2 text-sm text-error font-medium">
              {errors?.description}
            </p>
          )}
        </div>

        {/* Attendee Count */}
        <Input
          label="EXPECTED ATTENDEES"
          type="number"
          placeholder="Number of attendees"
          value={formData?.attendeeCount || ''}
          onChange={(e) => handleInputChange('attendeeCount', parseInt(e?.target?.value) || '')}
          error={errors?.attendeeCount}
          required
          min="1"
          max="50"
          className="mb-4"
        />

        {/* Department */}
        <Select
          label="DEPARTMENT"
          placeholder="Select department"
          options={departments}
          value={formData?.department || ''}
          onChange={(value) => handleInputChange('department', value)}
          error={errors?.department}
          required
          className="mb-4"
        />

        {/* Priority Level */}
        <Select
          label="PRIORITY LEVEL"
          placeholder="Select priority"
          options={priorityLevels}
          value={formData?.priority || 'normal'}
          onChange={(value) => handleInputChange('priority', value)}
          error={errors?.priority}
          className="mb-4"
        />

        {/* Cost Center (Manager/Admin only) */}
        {(userRole === 'manager' || userRole === 'admin') && (
          <Select
            label="COST CENTER"
            placeholder="Select cost center"
            options={costCenters}
            value={formData?.costCenter || ''}
            onChange={(value) => handleInputChange('costCenter', value)}
            error={errors?.costCenter}
            className="mb-4"
          />
        )}

        {/* Meeting Options */}
        <div className="space-y-4">
          <h3 className="font-heading font-700 text-sm text-foreground">
            MEETING OPTIONS
          </h3>
          
          <Checkbox
            label="REQUIRES APPROVAL"
            description="Premium room booking requires manager approval"
            checked={formData?.requiresApproval || false}
            onChange={(e) => handleInputChange('requiresApproval', e?.target?.checked)}
          />

          <Checkbox
            label="EXTERNAL ATTENDEES"
            description="Meeting includes external participants"
            checked={formData?.hasExternalAttendees || false}
            onChange={(e) => handleInputChange('hasExternalAttendees', e?.target?.checked)}
          />

          <Checkbox
            label="CATERING REQUIRED"
            description="Food and beverage service needed"
            checked={formData?.cateringRequired || false}
            onChange={(e) => handleInputChange('cateringRequired', e?.target?.checked)}
          />

          <Checkbox
            label="RECORDING PERMITTED"
            description="Allow meeting recording"
            checked={formData?.recordingAllowed || false}
            onChange={(e) => handleInputChange('recordingAllowed', e?.target?.checked)}
          />
        </div>

        {/* Contact Information */}
        <div className="pt-4 border-t-3 border-border">
          <h3 className="font-heading font-700 text-sm text-foreground mb-4">
            CONTACT INFORMATION
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="ORGANIZER EMAIL"
              type="email"
              placeholder="organizer@company.com"
              value={formData?.organizerEmail || ''}
              onChange={(e) => handleInputChange('organizerEmail', e?.target?.value)}
              error={errors?.organizerEmail}
              required
            />

            <Input
              label="CONTACT PHONE"
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={formData?.contactPhone || ''}
              onChange={(e) => handleInputChange('contactPhone', e?.target?.value)}
              error={errors?.contactPhone}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetingDetailsForm;