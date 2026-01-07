import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const NotificationTemplates = ({ onCreateFromTemplate, onEditTemplate }) => {
  const [templates, setTemplates] = useState([
    {
      id: 'booking_confirmation',
      name: 'Booking Confirmation',
      category: 'booking',
      description: 'Confirms successful room booking with details',
      subject: 'Room Booking Confirmed - {{roomName}}',
      content: `Your room booking has been confirmed.\n\nDetails:\nRoom: {{roomName}}\nDate: {{date}}\nTime: {{startTime}} - {{endTime}}\nAttendees: {{attendeeCount}}\n\nBooking ID: {{bookingId}}\n\nIf you need to make changes, please contact the facilities team.`,
      variables: ['roomName', 'date', 'startTime', 'endTime', 'attendeeCount', 'bookingId'],
      channels: ['email', 'slack'],
      usage: 1247,
      lastUsed: new Date(Date.now() - 3600000)
    },
    {
      id: 'booking_cancellation',
      name: 'Booking Cancellation',
      category: 'booking',
      description: 'Notifies about cancelled room booking',
      subject: 'Room Booking Cancelled - {{roomName}}',
      content: `Your room booking has been cancelled.\n\nCancelled Booking:\nRoom: {{roomName}}\nDate: {{date}}\nTime: {{startTime}} - {{endTime}}\nReason: {{cancellationReason}}\n\nBooking ID: {{bookingId}}\n\nThe room is now available for other bookings.`,
      variables: ['roomName', 'date', 'startTime', 'endTime', 'cancellationReason', 'bookingId'],
      channels: ['email', 'slack', 'sms'],
      usage: 342,
      lastUsed: new Date(Date.now() - 7200000)
    },
    {
      id: 'booking_reminder',
      name: 'Booking Reminder',
      category: 'booking',
      description: 'Reminds users about upcoming bookings',
      subject: 'Reminder: Room Booking in {{timeUntil}}',
      content: `This is a reminder about your upcoming room booking.\n\nBooking Details:\nRoom: {{roomName}}\nDate: {{date}}\nTime: {{startTime}} - {{endTime}}\nLocation: {{location}}\n\nBooking starts in {{timeUntil}}.\n\nBooking ID: {{bookingId}}`,
      variables: ['roomName', 'date', 'startTime', 'endTime', 'location', 'timeUntil', 'bookingId'],
      channels: ['email', 'push', 'in_app'],
      usage: 2156,
      lastUsed: new Date(Date.now() - 1800000)
    },
    {
      id: 'system_maintenance',
      name: 'System Maintenance Notice',
      category: 'system',
      description: 'Notifies about scheduled system maintenance',
      subject: 'Scheduled Maintenance: {{systemName}}',
      content: `Scheduled maintenance notification.\n\nMaintenance Details:\nSystem: {{systemName}}\nStart: {{maintenanceStart}}\nEnd: {{maintenanceEnd}}\nImpact: {{impactDescription}}\n\nDuring this time, {{affectedServices}} may be unavailable.\n\nWe apologize for any inconvenience.`,
      variables: ['systemName', 'maintenanceStart', 'maintenanceEnd', 'impactDescription', 'affectedServices'],
      channels: ['email', 'slack', 'in_app'],
      usage: 45,
      lastUsed: new Date(Date.now() - 86400000)
    },
    {
      id: 'approval_request',
      name: 'Approval Request',
      category: 'workflow',
      description: 'Requests approval for premium room bookings',
      subject: 'Approval Required: {{roomName}} Booking',
      content: `A booking requires your approval.\n\nBooking Request:\nRequested by: {{requesterName}}\nRoom: {{roomName}}\nDate: {{date}}\nTime: {{startTime}} - {{endTime}}\nPurpose: {{purpose}}\nAttendees: {{attendeeCount}}\n\nReason for approval: {{approvalReason}}\n\nPlease review and approve/reject this request.\n\nRequest ID: {{requestId}}`,
      variables: ['requesterName', 'roomName', 'date', 'startTime', 'endTime', 'purpose', 'attendeeCount', 'approvalReason', 'requestId'],
      channels: ['email', 'slack'],
      usage: 189,
      lastUsed: new Date(Date.now() - 5400000)
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  const categoryOptions = [
    { value: '', label: 'All Categories' },
    { value: 'booking', label: 'Booking' },
    { value: 'system', label: 'System' },
    { value: 'workflow', label: 'Workflow' },
    { value: 'maintenance', label: 'Maintenance' }
  ];

  const filteredTemplates = templates?.filter(template => {
    const matchesCategory = !selectedCategory || template?.category === selectedCategory;
    const matchesSearch = !searchTerm || 
      template?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      template?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryColor = (category) => {
    switch (category) {
      case 'booking': return 'text-primary bg-primary';
      case 'system': return 'text-warning bg-warning';
      case 'workflow': return 'text-success bg-success';
      case 'maintenance': return 'text-error bg-error';
      default: return 'text-muted bg-muted';
    }
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp)?.toLocaleString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  return (
    <div className="bg-card brutalist-border border-3 border-border">
      <div className="p-4 border-b-3 border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="FileText" size={20} className="text-foreground" />
            <h2 className="font-heading font-700 text-lg text-foreground">NOTIFICATION TEMPLATES</h2>
          </div>
          <Button
            variant="default"
            onClick={() => setShowCreateDialog(true)}
            className="brutalist-border border-primary"
          >
            <Icon name="Plus" size={16} className="mr-2" />
            NEW TEMPLATE
          </Button>
        </div>

        <div className="flex space-x-4">
          <div className="flex-1">
            <Input
              type="search"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
            />
          </div>
          <div className="w-48">
            <Select
              options={categoryOptions}
              value={selectedCategory}
              onChange={setSelectedCategory}
              placeholder="Filter by category"
            />
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredTemplates?.map((template) => (
            <div
              key={template?.id}
              className="bg-background brutalist-border border-border p-4 hover:bg-muted brutalist-transition"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-heading font-700 text-sm text-foreground">
                      {template?.name}
                    </h3>
                    <div className={`px-2 py-1 brutalist-border text-xs font-mono font-700 uppercase ${getCategoryColor(template?.category)}`}>
                      {template?.category}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {template?.description}
                  </p>
                </div>
              </div>

              <div className="space-y-2 mb-3">
                <div>
                  <span className="text-xs font-mono text-muted-foreground">SUBJECT:</span>
                  <div className="text-xs font-mono text-foreground bg-muted p-2 brutalist-border border-border mt-1">
                    {template?.subject}
                  </div>
                </div>
                <div>
                  <span className="text-xs font-mono text-muted-foreground">PREVIEW:</span>
                  <div className="text-xs font-mono text-foreground bg-muted p-2 brutalist-border border-border mt-1 max-h-20 overflow-y-auto">
                    {template?.content?.substring(0, 150)}...
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mb-3">
                {template?.variables?.slice(0, 4)?.map((variable) => (
                  <span
                    key={variable}
                    className="px-2 py-1 text-xs font-mono bg-secondary text-secondary-foreground brutalist-border border-secondary"
                  >
                    {`{{${variable}}}`}
                  </span>
                ))}
                {template?.variables?.length > 4 && (
                  <span className="px-2 py-1 text-xs font-mono text-muted-foreground">
                    +{template?.variables?.length - 4} more
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-4 text-xs">
                  <div className="flex items-center space-x-1">
                    <Icon name="BarChart3" size={12} className="text-muted-foreground" />
                    <span className="font-mono text-muted-foreground">
                      {template?.usage?.toLocaleString()} uses
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={12} className="text-muted-foreground" />
                    <span className="font-mono text-muted-foreground">
                      {formatTimestamp(template?.lastUsed)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-1 mb-3">
                {template?.channels?.map((channel) => (
                  <div
                    key={channel}
                    className="px-2 py-1 text-xs font-mono bg-accent text-accent-foreground brutalist-border border-accent"
                  >
                    {channel?.toUpperCase()}
                  </div>
                ))}
              </div>

              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onCreateFromTemplate(template)}
                  className="flex-1 brutalist-border border-border hover:border-primary"
                >
                  <Icon name="Send" size={14} className="mr-1" />
                  USE TEMPLATE
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEditTemplate(template)}
                  className="brutalist-border border-transparent hover:border-border"
                >
                  <Icon name="Edit" size={14} />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="brutalist-border border-transparent hover:border-border"
                >
                  <Icon name="Copy" size={14} />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredTemplates?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <Icon name="FileText" size={48} className="text-muted-foreground mb-4" />
            <h3 className="font-heading font-700 text-lg text-foreground mb-2">NO TEMPLATES FOUND</h3>
            <p className="text-muted-foreground text-center max-w-md">
              No templates match your search criteria. Try adjusting your filters or create a new template.
            </p>
          </div>
        )}
      </div>
      {/* Create Template Dialog */}
      {showCreateDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100">
          <div className="bg-card brutalist-border border-3 border-border w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b-3 border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-700 text-lg text-foreground">CREATE NEW TEMPLATE</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowCreateDialog(false)}
                  className="brutalist-border border-transparent hover:border-border"
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                <Input
                  label="Template Name"
                  type="text"
                  placeholder="Enter template name"
                  required
                />
                <Select
                  label="Category"
                  options={categoryOptions?.slice(1)}
                  placeholder="Select category"
                  required
                />
                <Input
                  label="Description"
                  type="text"
                  placeholder="Brief description of template usage"
                />
                <Input
                  label="Subject Line"
                  type="text"
                  placeholder="Email subject with variables like {{roomName}}"
                />
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message Content
                  </label>
                  <textarea
                    className="w-full h-32 p-3 bg-input text-foreground brutalist-border border-border resize-none font-mono text-sm"
                    placeholder="Template content with variables like {{variableName}}"
                  />
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="default"
                    onClick={() => setShowCreateDialog(false)}
                    className="brutalist-border border-primary"
                  >
                    CREATE TEMPLATE
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowCreateDialog(false)}
                    className="brutalist-border border-border"
                  >
                    CANCEL
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationTemplates;