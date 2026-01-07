import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const NotificationFilters = ({ onFiltersChange, savedFilters, onSaveFilter, onLoadFilter }) => {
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

  return (
    <div className="w-80 bg-card brutalist-border border-r-3 border-border h-full overflow-y-auto">
      <div className="p-4 border-b-3 border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-700 text-lg text-foreground">FILTERS</h2>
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

        {/* Search */}
        <div className="mb-4">
          <Input
            label="Search Notifications"
            type="search"
            placeholder="Search by content, recipient..."
            value={filters?.searchTerm}
            onChange={(e) => handleFilterChange('searchTerm', e?.target?.value)}
            className="mb-2"
          />
        </div>

        {/* Date Range */}
        <div className="mb-4">
          <h3 className="font-heading font-700 text-sm text-foreground mb-2">DATE RANGE</h3>
          <div className="space-y-2">
            <Input
              type="date"
              label="Start Date"
              value={filters?.dateRange?.start}
              onChange={(e) => handleFilterChange('dateRange', { ...filters?.dateRange, start: e?.target?.value })}
            />
            <Input
              type="date"
              label="End Date"
              value={filters?.dateRange?.end}
              onChange={(e) => handleFilterChange('dateRange', { ...filters?.dateRange, end: e?.target?.value })}
            />
          </div>
        </div>

        {/* Priority Filter */}
        <div className="mb-4">
          <Select
            label="Priority Level"
            options={priorityOptions}
            value={filters?.priority}
            onChange={(value) => handleFilterChange('priority', value)}
            placeholder="All priorities"
            clearable
          />
        </div>

        {/* Recipients Filter */}
        <div className="mb-4">
          <Input
            label="Recipients"
            type="text"
            placeholder="Filter by recipient email/name"
            value={filters?.recipients}
            onChange={(e) => handleFilterChange('recipients', e?.target?.value)}
          />
        </div>
      </div>
      {/* Message Types */}
      <div className="p-4 border-b-3 border-border">
        <h3 className="font-heading font-700 text-sm text-foreground mb-3">MESSAGE TYPES</h3>
        <div className="space-y-2">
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
      <div className="p-4 border-b-3 border-border">
        <h3 className="font-heading font-700 text-sm text-foreground mb-3">DELIVERY STATUS</h3>
        <div className="space-y-2">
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
      <div className="p-4 border-b-3 border-border">
        <h3 className="font-heading font-700 text-sm text-foreground mb-3">DELIVERY CHANNELS</h3>
        <div className="space-y-2">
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
      <div className="p-4">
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
          <div className="mb-3 p-3 bg-muted brutalist-border border-border">
            <Input
              label="Filter Name"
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

        <div className="space-y-1">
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
  );
};

export default NotificationFilters;