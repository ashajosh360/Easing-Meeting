import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RoomDetails = ({ selectedRoom, onBookRoom, onCloseDetails }) => {
  const [selectedDate, setSelectedDate] = useState(new Date()?.toISOString()?.split('T')?.[0]);
  const [bookingDuration, setBookingDuration] = useState(60);

  if (!selectedRoom) {
    return (
      <div className="h-full flex flex-col bg-card brutalist-border border-l-3 border-border">
        <div className="p-4 border-b-3 border-border">
          <h2 className="font-heading font-700 text-lg text-card-foreground">ROOM DETAILS</h2>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <Icon name="MousePointer" size={48} className="mx-auto mb-4 opacity-50" />
            <div className="text-lg font-medium mb-2">Select a Room</div>
            <div className="text-sm">Click on any room in the grid to view details</div>
          </div>
        </div>
      </div>
    );
  }

  const mockBookingHistory = [
    {
      id: 1,
      date: '2025-01-06',
      time: '09:00 - 10:30',
      title: 'Team Standup',
      organizer: 'Sarah Johnson',
      attendees: 8,
      status: 'completed'
    },
    {
      id: 2,
      date: '2025-01-06',
      time: '14:00 - 15:30',
      title: 'Client Meeting',
      organizer: 'Michael Chen',
      attendees: 6,
      status: 'upcoming'
    },
    {
      id: 3,
      date: '2025-01-05',
      time: '11:00 - 12:00',
      title: 'Project Review',
      organizer: 'Emily Davis',
      attendees: 4,
      status: 'completed'
    },
    {
      id: 4,
      date: '2025-01-05',
      time: '15:30 - 16:30',
      title: 'Training Session',
      organizer: 'David Wilson',
      attendees: 12,
      status: 'completed'
    }
  ];

  const mockMaintenanceLog = [
    {
      id: 1,
      date: '2025-01-03',
      type: 'Cleaning',
      description: 'Deep cleaning and sanitization',
      technician: 'Facilities Team',
      status: 'completed'
    },
    {
      id: 2,
      date: '2025-01-01',
      type: 'Equipment Check',
      description: 'Projector calibration and testing',
      technician: 'IT Support',
      status: 'completed'
    },
    {
      id: 3,
      date: '2024-12-28',
      type: 'Repair',
      description: 'Fixed air conditioning unit',
      technician: 'HVAC Team',
      status: 'completed'
    }
  ];

  const getEquipmentIcon = (equipment) => {
    const iconMap = {
      projector: 'Projector',
      tv: 'Monitor',
      phone: 'Phone',
      whiteboard: 'PenTool',
      coffee: 'Coffee',
      flipchart: 'FileText',
      microphone: 'Mic'
    };
    return iconMap?.[equipment] || 'Settings';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'text-success';
      case 'occupied': return 'text-error';
      case 'maintenance': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'available': return 'bg-success';
      case 'occupied': return 'bg-error';
      case 'maintenance': return 'bg-warning';
      default: return 'bg-muted';
    }
  };

  const handleQuickBook = () => {
    const bookingData = {
      roomId: selectedRoom?.id,
      date: selectedDate,
      duration: bookingDuration,
      startTime: new Date()?.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })
    };
    onBookRoom(bookingData);
  };

  const utilizationRate = Math.floor(Math.random() * 40) + 60; // Mock 60-100%
  const avgBookingDuration = Math.floor(Math.random() * 60) + 90; // Mock 90-150 minutes

  return (
    <div className="h-full flex flex-col bg-card brutalist-border border-l-3 border-border">
      {/* Header */}
      <div className="p-4 border-b-3 border-border">
        <div className="flex items-center justify-between">
          <h2 className="font-heading font-700 text-lg text-card-foreground">ROOM DETAILS</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onCloseDetails}
            className="brutalist-border border-transparent hover:border-border"
          >
            <Icon name="X" size={16} />
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {/* Room Info */}
        <div className="p-4 border-b-3 border-border">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-heading font-700 text-xl text-card-foreground mb-2">
                {selectedRoom?.name}
              </h3>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span className="flex items-center">
                  <Icon name="MapPin" size={14} className="mr-1" />
                  {selectedRoom?.floor}, {selectedRoom?.building}
                </span>
                <span className="flex items-center">
                  <Icon name="Users" size={14} className="mr-1" />
                  {selectedRoom?.capacity} seats
                </span>
              </div>
            </div>
            <div className={`px-3 py-1 text-sm font-mono uppercase ${getStatusBg(selectedRoom?.status)} text-white brutalist-border border-border`}>
              {selectedRoom?.status}
            </div>
          </div>

          {/* Equipment */}
          <div className="mb-4">
            <h4 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider mb-2">
              Equipment Available
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {selectedRoom?.equipment?.map((eq, idx) => (
                <div key={idx} className="flex items-center space-x-2 p-2 bg-muted brutalist-border border-border">
                  <Icon name={getEquipmentIcon(eq)} size={16} className="text-muted-foreground" />
                  <span className="text-sm capitalize text-card-foreground">{eq}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Current Status */}
          {selectedRoom?.status === 'occupied' && selectedRoom?.currentMeeting && (
            <div className="mb-4 p-3 bg-error bg-opacity-10 brutalist-border border-error">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Clock" size={16} className="text-error" />
                <span className="font-medium text-error">Currently Occupied</span>
              </div>
              <div className="text-sm text-card-foreground">
                <strong>Meeting:</strong> {selectedRoom?.currentMeeting}
              </div>
              {selectedRoom?.nextAvailable && (
                <div className="text-sm text-muted-foreground mt-1">
                  Available at {selectedRoom?.nextAvailable}
                </div>
              )}
            </div>
          )}

          {selectedRoom?.status === 'available' && (
            <div className="mb-4 p-3 bg-success bg-opacity-10 brutalist-border border-success">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="CheckCircle" size={16} className="text-success" />
                <span className="font-medium text-success">Available Now</span>
              </div>
              {selectedRoom?.nextBooking && (
                <div className="text-sm text-muted-foreground">
                  Next booking at {selectedRoom?.nextBooking}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Booking */}
        {selectedRoom?.status === 'available' && (
          <div className="p-4 border-b-3 border-border">
            <h4 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider mb-3">
              Quick Book
            </h4>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-1">Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e?.target?.value)}
                  className="w-full p-2 bg-input text-foreground brutalist-border border-border focus:border-primary focus:outline-none brutalist-transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-1">Duration</label>
                <select
                  value={bookingDuration}
                  onChange={(e) => setBookingDuration(parseInt(e?.target?.value))}
                  className="w-full p-2 bg-input text-foreground brutalist-border border-border focus:border-primary focus:outline-none brutalist-transition"
                >
                  <option value={30}>30 minutes</option>
                  <option value={60}>1 hour</option>
                  <option value={90}>1.5 hours</option>
                  <option value={120}>2 hours</option>
                  <option value={180}>3 hours</option>
                </select>
              </div>
              <Button
                variant="default"
                className="w-full brutalist-border border-primary"
                onClick={handleQuickBook}
              >
                <Icon name="Plus" size={16} className="mr-2" />
                Book Now
              </Button>
            </div>
          </div>
        )}

        {/* Usage Statistics */}
        <div className="p-4 border-b-3 border-border">
          <h4 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider mb-3">
            Usage Statistics
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-muted brutalist-border border-border">
              <div className="text-2xl font-heading font-900 text-card-foreground">{utilizationRate}%</div>
              <div className="text-xs text-muted-foreground uppercase">Utilization</div>
            </div>
            <div className="text-center p-3 bg-muted brutalist-border border-border">
              <div className="text-2xl font-heading font-900 text-card-foreground">{avgBookingDuration}m</div>
              <div className="text-xs text-muted-foreground uppercase">Avg Duration</div>
            </div>
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="p-4 border-b-3 border-border">
          <h4 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider mb-3">
            Recent Bookings
          </h4>
          <div className="space-y-2">
            {mockBookingHistory?.slice(0, 4)?.map((booking) => (
              <div key={booking?.id} className="p-3 bg-muted brutalist-border border-border">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-card-foreground">{booking?.title}</span>
                  <span className={`text-xs px-2 py-1 brutalist-border ${
                    booking?.status === 'upcoming' ?'bg-warning text-warning-foreground border-warning' :'bg-success text-success-foreground border-success'
                  }`}>
                    {booking?.status}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">
                  {booking?.date} • {booking?.time} • {booking?.attendees} attendees
                </div>
                <div className="text-xs text-muted-foreground">
                  Organized by {booking?.organizer}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Maintenance Log */}
        <div className="p-4">
          <h4 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider mb-3">
            Maintenance History
          </h4>
          <div className="space-y-2">
            {mockMaintenanceLog?.slice(0, 3)?.map((log) => (
              <div key={log?.id} className="p-3 bg-muted brutalist-border border-border">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-card-foreground">{log?.type}</span>
                  <span className="text-xs text-success">✓ {log?.status}</span>
                </div>
                <div className="text-xs text-muted-foreground mb-1">
                  {log?.description}
                </div>
                <div className="text-xs text-muted-foreground">
                  {log?.date} • {log?.technician}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetails;