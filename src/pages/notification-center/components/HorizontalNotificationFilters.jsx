import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const HorizontalNotificationFilters = ({ onFiltersChange, savedFilters, onSaveFilter, onLoadFilter }) => {
  const [filters, setFilters] = useState({
    dateRange: { start: '', end: '' },
    messageTypes: [],
    deliveryStatus: [],
    deliveryChannels: [],
    recipients: '',
    priority: '',
    searchTerm: ''
  });

  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [filterName, setFilterName] = useState('');
  const [showFiltersExpanded, setShowFiltersExpanded] = useState(false);

  const messageTypeOptions = [
    { value: 'booking_confirmation', label: 'Booking Confirmation' },
    { value: 'booking_cancellation', label: 'Booking Cancellation' },
    { value: 'booking_reminder', label: 'Booking Reminder' },
    { value: 'system_alert', label: 'System Alert' },
    { value: 'maintenance_notice', label: 'Maintenance Notice' },
    { value: 'policy_violation', label: 'Policy Violation' },
    { value: 'approval_request', label: 'Approval Request' },
    { value: 'room_unavailable', label: 'Room Unavailable' }
  ];

  const deliveryStatusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'sent', label: 'Sent' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'failed', label: 'Failed' },
    { value: 'bounced', label: 'Bounced' },
    { value: 'opened', label: 'Opened' },
    { value: 'clicked', label: 'Clicked' }
  ];

  const deliveryChannelOptions = [
    { value: 'email', label: 'Email' },
    { value: 'slack', label: 'Slack' },
    { value: 'sms', label: 'SMS' },
    { value: 'push', label: 'Push Notification' },
    { value: 'in_app', label: 'In-App' }
  ];

  const priorityOptions = [
    { value: 'low', label: 'Low Priority' },
    { value: 'normal', label: 'Normal Priority' },
    { value: 'high', label: 'High Priority' },
    { value: 'critical', label: 'Critical Priority' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleArrayFilterChange = (key, value, checked) => {
    const currentArray = filters?.[key];
    let newArray;
    
    if (checked) {
      newArray = [...currentArray, value];
    } else {
      newArray = currentArray?.filter(item => item !== value);
    }
    
    handleFilterChange(key, newArray);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      dateRange: { start: '', end: '' },
      messageTypes: [],
      deliveryStatus: [],
      deliveryChannels: [],
      recipients: '',
      priority: '',
      searchTerm: ''
    };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const handleSaveFilter = () => {
    if (filterName?.trim()) {
      onSaveFilter(filterName, filters);
      setFilterName('');
      setShowSaveDialog(false);
    }
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters?.searchTerm) count++;
    if (filters?.dateRange?.start || filters?.dateRange?.end) count++;
    if (filters?.priority) count++;
    if (filters?.recipients) count++;
    if (filters?.messageTypes?.length > 0) count++;
    if (filters?.deliveryStatus?.length > 0) count++;
    if (filters?.deliveryChannels?.length > 0) count++;
    return count;
  };

  return (
    <div className="bg-card brutalist-border border-b-3 border-border">
      {/* Primary Filter Row */}
      <div className="flex items-center gap-4 p-4">
        {/* Filters Title and Toggle */}
        <div className="flex items-center gap-2">
          <h2 className="font-heading font-700 text-lg text-foreground">FILTERS</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowFiltersExpanded(!showFiltersExpanded)}
            className="brutalist-border border-transparent hover:border-border"
          >
            <Icon name={showFiltersExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
          </Button>
          {getActiveFilterCount() > 0 && (
            <span className="bg-primary text-primary-foreground px-2 py-1 text-xs font-600 brutalist-border border-primary">
              {getActiveFilterCount()}
            </span>
          )}
        </div>

        {/* Search - Always Visible */}
        <div className="flex-1 max-w-md">
          <Input
            type="search"
            placeholder="Search by content, recipient..."
            value={filters?.searchTerm}
            onChange={(e) => handleFilterChange('searchTerm', e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Date Range - Always Visible */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-600 text-muted-foreground">DATE RANGE</span>
          <Input
            type="date"
            value={filters?.dateRange?.start}
            onChange={(e) => handleFilterChange('dateRange', { ...filters?.dateRange, start: e?.target?.value })}
            className="w-36"
            placeholder="Start Date"
          />
          <Input
            type="date"
            value={filters?.dateRange?.end}
            onChange={(e) => handleFilterChange('dateRange', { ...filters?.dateRange, end: e?.target?.value })}
            className="w-36"
            placeholder="End Date"
          />
        </div>

        {/* Priority - Always Visible */}
        <div className="w-48">
          <Select
            options={priorityOptions}
            value={filters?.priority}
            onChange={(value) => handleFilterChange('priority', value)}
            placeholder="All priorities"
            clearable
          />
        </div>

        {/* Recipients - Always Visible */}
        <div className="w-56">
          <Input
            type="text"
            placeholder="Filter by recipient email/name"
            value={filters?.recipients}
            onChange={(e) => handleFilterChange('recipients', e?.target?.value)}
          />
        </div>

        {/* Clear Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={clearAllFilters}
          className="brutalist-border border-transparent hover:border-border"
        >
          <Icon name="X" size={16} className="mr-1" />
          CLEAR
        </Button>
      </div>

      {/* Expanded Filters Section */}
      {showFiltersExpanded && (
        <div className="border-t-3 border-border bg-muted p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Message Types */}
            <div>
              <h3 className="font-heading font-700 text-sm text-foreground mb-3">MESSAGE TYPES</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {messageTypeOptions?.map((option) => (
                  <Checkbox
                    key={option?.value}
                    label={option?.label}
                    checked={filters?.messageTypes?.includes(option?.value)}
                    onChange={(e) => handleArrayFilterChange('messageTypes', option?.value, e?.target?.checked)}
                    size="sm"
                  />
                ))}
              </div>
            </div>

            {/* Delivery Status */}
            <div>
              <h3 className="font-heading font-700 text-sm text-foreground mb-3">DELIVERY STATUS</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {deliveryStatusOptions?.map((option) => (
                  <Checkbox
                    key={option?.value}
                    label={option?.label}
                    checked={filters?.deliveryStatus?.includes(option?.value)}
                    onChange={(e) => handleArrayFilterChange('deliveryStatus', option?.value, e?.target?.checked)}
                    size="sm"
                  />
                ))}
              </div>
            </div>

            {/* Delivery Channels */}
            <div>
              <h3 className="font-heading font-700 text-sm text-foreground mb-3">DELIVERY CHANNELS</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {deliveryChannelOptions?.map((option) => (
                  <Checkbox
                    key={option?.value}
                    label={option?.label}
                    checked={filters?.deliveryChannels?.includes(option?.value)}
                    onChange={(e) => handleArrayFilterChange('deliveryChannels', option?.value, e?.target?.checked)}
                    size="sm"
                  />
                ))}
              </div>
            </div>

            {/* Saved Filters */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-heading font-700 text-sm text-foreground">SAVED FILTERS</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSaveDialog(true)}
                  className="brutalist-border border-transparent hover:border-border"
                >
                  <Icon name="Plus" size={14} />
                </Button>
              </div>

              {showSaveDialog && (
                <div className="mb-3 p-3 bg-background brutalist-border border-border">
                  <Input
                    type="text"
                    placeholder="Enter filter name"
                    value={filterName}
                    onChange={(e) => setFilterName(e?.target?.value)}
                    className="mb-2"
                  />
                  <div className="flex space-x-2">
                    <Button
                      variant="default"
                      size="sm"
                      onClick={handleSaveFilter}
                      disabled={!filterName?.trim()}
                    >
                      SAVE
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setShowSaveDialog(false);
                        setFilterName('');
                      }}
                    >
                      CANCEL
                    </Button>
                  </div>
                </div>
              )}

              <div className="space-y-1 max-h-32 overflow-y-auto">
                {savedFilters?.map((savedFilter) => (
                  <Button
                    key={savedFilter?.id}
                    variant="ghost"
                    size="sm"
                    onClick={() => onLoadFilter(savedFilter)}
                    className="w-full justify-start brutalist-border border-transparent hover:border-border text-left"
                  >
                    <Icon name="Filter" size={14} className="mr-2" />
                    {savedFilter?.name}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HorizontalNotificationFilters;