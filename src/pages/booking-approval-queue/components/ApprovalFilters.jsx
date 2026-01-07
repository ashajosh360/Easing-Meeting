import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ApprovalFilters = ({ filters, onFiltersChange, onSavePreset, savedPresets, onLoadPreset }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [presetName, setPresetName] = useState('');
  const [showSavePreset, setShowSavePreset] = useState(false);

  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Sales' },
    { value: 'hr', label: 'Human Resources' },
    { value: 'finance', label: 'Finance' },
    { value: 'operations', label: 'Operations' },
    { value: 'executive', label: 'Executive' }
  ];

  const roomTypeOptions = [
    { value: 'all', label: 'All Room Types' },
    { value: 'conference', label: 'Conference Rooms' },
    { value: 'meeting', label: 'Meeting Rooms' },
    { value: 'boardroom', label: 'Boardrooms' },
    { value: 'training', label: 'Training Rooms' },
    { value: 'presentation', label: 'Presentation Rooms' },
    { value: 'huddle', label: 'Huddle Spaces' }
  ];

  const urgencyOptions = [
    { value: 'all', label: 'All Priorities' },
    { value: 'critical', label: 'Critical' },
    { value: 'high', label: 'High Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'low', label: 'Low Priority' }
  ];

  const statusOptions = [
    { value: 'pending', label: 'Pending Only' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'escalated', label: 'Escalated' },
    { value: 'all', label: 'All Statuses' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const handleSavePreset = () => {
    if (presetName?.trim()) {
      onSavePreset(presetName?.trim(), filters);
      setPresetName('');
      setShowSavePreset(false);
    }
  };

  const clearAllFilters = () => {
    onFiltersChange({
      department: 'all',
      roomType: 'all',
      urgency: 'all',
      status: 'pending',
      dateFrom: '',
      dateTo: '',
      requestor: '',
      showVipOnly: false,
      showRecurring: false
    });
  };

  return (
    <div className="bg-card brutalist-border border-3 border-border">
      {/* Filter Header */}
      <div className="flex items-center justify-between p-4 border-b-3 border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} />
          <h3 className="font-heading font-700 text-lg">APPROVAL FILTERS</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
        >
          {isExpanded ? 'COLLAPSE' : 'EXPAND'}
        </Button>
      </div>
      {/* Quick Filters - Always Visible */}
      <div className="p-4 border-b-3 border-border bg-muted">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select
            label="Status"
            options={statusOptions}
            value={filters?.status}
            onChange={(value) => handleFilterChange('status', value)}
          />
          <Select
            label="Department"
            options={departmentOptions}
            value={filters?.department}
            onChange={(value) => handleFilterChange('department', value)}
          />
          <Select
            label="Priority"
            options={urgencyOptions}
            value={filters?.urgency}
            onChange={(value) => handleFilterChange('urgency', value)}
          />
          <Select
            label="Room Type"
            options={roomTypeOptions}
            value={filters?.roomType}
            onChange={(value) => handleFilterChange('roomType', value)}
          />
        </div>
      </div>
      {/* Advanced Filters - Expandable */}
      {isExpanded && (
        <div className="p-4 space-y-4">
          {/* Date Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="From Date"
              type="date"
              value={filters?.dateFrom}
              onChange={(e) => handleFilterChange('dateFrom', e?.target?.value)}
            />
            <Input
              label="To Date"
              type="date"
              value={filters?.dateTo}
              onChange={(e) => handleFilterChange('dateTo', e?.target?.value)}
            />
          </div>

          {/* Requestor Search */}
          <Input
            label="Requestor Name"
            type="text"
            placeholder="Search by employee name or email"
            value={filters?.requestor}
            onChange={(e) => handleFilterChange('requestor', e?.target?.value)}
          />

          {/* Special Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Checkbox
              label="VIP Bookings Only"
              description="Show only executive and high-priority requests"
              checked={filters?.showVipOnly}
              onChange={(e) => handleFilterChange('showVipOnly', e?.target?.checked)}
            />
            <Checkbox
              label="Recurring Bookings"
              description="Show only recurring meeting requests"
              checked={filters?.showRecurring}
              onChange={(e) => handleFilterChange('showRecurring', e?.target?.checked)}
            />
          </div>

          {/* Saved Presets */}
          <div className="border-t-3 border-border pt-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-heading font-700 text-sm">SAVED PRESETS</h4>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSavePreset(!showSavePreset)}
                iconName="Save"
                iconPosition="left"
              >
                SAVE CURRENT
              </Button>
            </div>

            {/* Save Preset Form */}
            {showSavePreset && (
              <div className="flex items-end space-x-2 mb-3">
                <Input
                  label="Preset Name"
                  type="text"
                  placeholder="Enter preset name"
                  value={presetName}
                  onChange={(e) => setPresetName(e?.target?.value)}
                  className="flex-1"
                />
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleSavePreset}
                  disabled={!presetName?.trim()}
                >
                  SAVE
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowSavePreset(false);
                    setPresetName('');
                  }}
                >
                  CANCEL
                </Button>
              </div>
            )}

            {/* Preset Buttons */}
            <div className="flex flex-wrap gap-2">
              {savedPresets?.map((preset) => (
                <Button
                  key={preset?.id}
                  variant="outline"
                  size="sm"
                  onClick={() => onLoadPreset(preset)}
                  className="text-xs"
                >
                  {preset?.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-between pt-4 border-t-3 border-border">
            <Button
              variant="outline"
              size="sm"
              onClick={clearAllFilters}
              iconName="X"
              iconPosition="left"
            >
              CLEAR ALL
            </Button>
            <div className="text-sm text-muted-foreground font-mono">
              ACTIVE FILTERS: {Object.values(filters)?.filter(v => v && v !== 'all' && v !== 'pending')?.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApprovalFilters;