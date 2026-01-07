import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RoomGrid = ({ selectedLocation, onRoomSelect, selectedRooms, onBulkSelect }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  // Generate time slots for the next 8 hours
  const generateTimeSlots = () => {
    const slots = [];
    const now = new Date();
    const startHour = now?.getHours();
    
    for (let i = 0; i < 16; i++) { // 16 slots = 8 hours in 30-min intervals
      const time = new Date(now);
      time?.setHours(startHour);
      time?.setMinutes(i * 30);
      time?.setSeconds(0);
      
      slots?.push({
        id: `slot-${i}`,
        time: time,
        label: time?.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: false 
        })
      });
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const mockRooms = [
    {
      id: 'room-101',
      name: 'Conference Room A',
      capacity: 12,
      floor: 'Ground Floor',
      building: 'Main Building',
      equipment: ['projector', 'whiteboard', 'phone'],
      bookings: [
        { start: '09:00', end: '10:30', title: 'Team Standup', attendees: 8 },
        { start: '14:00', end: '15:30', title: 'Client Meeting', attendees: 6 }
      ],
      status: 'available',
      nextBooking: '14:00'
    },
    {
      id: 'room-102',
      name: 'Meeting Room B',
      capacity: 8,
      floor: 'Ground Floor',
      building: 'Main Building',
      equipment: ['tv', 'phone'],
      bookings: [
        { start: '10:00', end: '11:00', title: 'HR Interview', attendees: 3 },
        { start: '16:00', end: '17:00', title: 'Performance Review', attendees: 2 }
      ],
      status: 'available',
      nextBooking: '16:00'
    },
    {
      id: 'room-103',
      name: 'Board Room',
      capacity: 20,
      floor: 'Ground Floor',
      building: 'Main Building',
      equipment: ['projector', 'tv', 'phone', 'coffee'],
      bookings: [
        { start: '09:00', end: '12:00', title: 'Board Meeting', attendees: 15 },
        { start: '13:00', end: '17:00', title: 'Strategic Planning', attendees: 12 }
      ],
      status: 'occupied',
      currentMeeting: 'Strategic Planning',
      nextAvailable: '17:00'
    },
    {
      id: 'room-201',
      name: 'Executive Suite',
      capacity: 15,
      floor: 'First Floor',
      building: 'Main Building',
      equipment: ['projector', 'tv', 'phone', 'coffee', 'whiteboard'],
      bookings: [
        { start: '11:00', end: '12:30', title: 'Executive Review', attendees: 8 }
      ],
      status: 'occupied',
      currentMeeting: 'Executive Review',
      nextAvailable: '12:30'
    },
    {
      id: 'room-202',
      name: 'Team Room Alpha',
      capacity: 10,
      floor: 'First Floor',
      building: 'Main Building',
      equipment: ['tv', 'whiteboard'],
      bookings: [],
      status: 'available',
      nextBooking: null
    },
    {
      id: 'room-301',
      name: 'Creative Studio',
      capacity: 16,
      floor: 'Ground Floor',
      building: 'Annex Building',
      equipment: ['projector', 'whiteboard', 'flipchart'],
      bookings: [
        { start: '15:00', end: '16:30', title: 'Design Review', attendees: 10 }
      ],
      status: 'available',
      nextBooking: '15:00'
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

  const isRoomAvailableAtTime = (room, timeSlot) => {
    const slotTime = timeSlot?.label;
    return !room?.bookings?.some(booking => {
      return slotTime >= booking?.start && slotTime < booking?.end;
    });
  };

  const handleRoomClick = (room) => {
    onRoomSelect(room);
  };

  const handleBulkSelectRoom = (room, event) => {
    event?.stopPropagation();
    onBulkSelect(room);
  };

  const filteredRooms = selectedLocation 
    ? mockRooms?.filter(room => 
        selectedLocation?.type === 'building' ? room?.building === selectedLocation?.name :
        selectedLocation?.type === 'floor' ? room?.floor === selectedLocation?.name :
        selectedLocation?.type === 'room' ? room?.id === selectedLocation?.id :
        true
      )
    : mockRooms;

  if (viewMode === 'list') {
    return (
      <div className="h-full flex flex-col bg-background">
        {/* Header */}
        <div className="p-4 border-b-3 border-border bg-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-700 text-lg text-foreground">ROOM AVAILABILITY</h2>
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="brutalist-border border-border"
              >
                <Icon name="Grid3X3" size={16} className="mr-1" />
                Grid
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="brutalist-border border-border"
              >
                <Icon name="List" size={16} className="mr-1" />
                List
              </Button>
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground font-mono">
            Last updated: {currentTime?.toLocaleTimeString()}
          </div>
        </div>
        {/* Room List */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-3">
            {filteredRooms?.map((room) => (
              <div
                key={room?.id}
                className="bg-card brutalist-border border-border brutalist-shadow p-4 cursor-pointer hover:bg-muted brutalist-transition"
                onClick={() => handleRoomClick(room)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-heading font-700 text-lg text-card-foreground">{room?.name}</h3>
                      <div className={`px-2 py-1 text-xs font-mono uppercase ${getStatusBg(room?.status)} text-white brutalist-border border-border`}>
                        {room?.status}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center">
                        <Icon name="Users" size={14} className="mr-1" />
                        {room?.capacity} seats
                      </span>
                      <span className="flex items-center">
                        <Icon name="MapPin" size={14} className="mr-1" />
                        {room?.floor}, {room?.building}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2 mb-3">
                      {room?.equipment?.map((eq, idx) => (
                        <div key={idx} className="flex items-center space-x-1 text-xs text-muted-foreground">
                          <Icon name={getEquipmentIcon(eq)} size={12} />
                          <span className="capitalize">{eq}</span>
                        </div>
                      ))}
                    </div>
                    
                    {room?.status === 'occupied' && room?.currentMeeting && (
                      <div className="text-sm text-error mb-2">
                        <strong>Current:</strong> {room?.currentMeeting}
                        {room?.nextAvailable && (
                          <span className="ml-2 text-muted-foreground">
                            (Available at {room?.nextAvailable})
                          </span>
                        )}
                      </div>
                    )}
                    
                    {room?.status === 'available' && room?.nextBooking && (
                      <div className="text-sm text-warning">
                        <strong>Next booking:</strong> {room?.nextBooking}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedRooms?.includes(room?.id)}
                      onChange={(e) => handleBulkSelectRoom(room, e)}
                      className="w-4 h-4 brutalist-border border-border"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      className="brutalist-border border-border"
                      disabled={room?.status === 'occupied'}
                    >
                      <Icon name="Plus" size={14} className="mr-1" />
                      Book
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="p-4 border-b-3 border-border bg-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-700 text-lg text-foreground">ROOM AVAILABILITY MATRIX</h2>
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="brutalist-border border-border"
            >
              <Icon name="Grid3X3" size={16} className="mr-1" />
              Grid
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="brutalist-border border-border"
            >
              <Icon name="List" size={16} className="mr-1" />
              List
            </Button>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground font-mono">
            Live data • Updated: {currentTime?.toLocaleTimeString()}
          </div>
          <div className="flex items-center space-x-4 text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-success brutalist-border border-success" />
              <span>Available</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-error brutalist-border border-error" />
              <span>Occupied</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-warning brutalist-border border-warning" />
              <span>Maintenance</span>
            </div>
          </div>
        </div>
      </div>
      {/* Grid Container */}
      <div className="flex-1 overflow-auto">
        <div className="min-w-max">
          {/* Time Header */}
          <div className="sticky top-0 z-10 bg-card border-b-3 border-border">
            <div className="flex">
              <div className="w-64 p-3 border-r-3 border-border bg-muted">
                <div className="font-heading font-700 text-sm text-muted-foreground uppercase">
                  ROOMS ({filteredRooms?.length})
                </div>
              </div>
              {timeSlots?.map((slot) => (
                <div
                  key={slot?.id}
                  className={`w-20 p-2 text-center border-r border-border cursor-pointer brutalist-transition hover:bg-muted ${
                    selectedTimeSlot?.id === slot?.id ? 'bg-primary text-primary-foreground' : ''
                  }`}
                  onClick={() => setSelectedTimeSlot(slot)}
                >
                  <div className="text-xs font-mono font-bold">
                    {slot?.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Room Rows */}
          <div>
            {filteredRooms?.map((room, roomIndex) => (
              <div
                key={room?.id}
                className={`flex border-b border-border hover:bg-muted brutalist-transition ${
                  roomIndex % 2 === 0 ? 'bg-card' : 'bg-background'
                }`}
              >
                {/* Room Info */}
                <div
                  className="w-64 p-3 border-r-3 border-border cursor-pointer flex items-center justify-between"
                  onClick={() => handleRoomClick(room)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <input
                        type="checkbox"
                        checked={selectedRooms?.includes(room?.id)}
                        onChange={(e) => handleBulkSelectRoom(room, e)}
                        className="w-3 h-3 brutalist-border border-border"
                        onClick={(e) => e?.stopPropagation()}
                      />
                      <h4 className="font-medium text-sm text-card-foreground truncate">
                        {room?.name}
                      </h4>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <Icon name="Users" size={10} />
                      <span>{room?.capacity}</span>
                      <div className={`w-2 h-2 ${getStatusBg(room?.status)} brutalist-border border-border`} />
                    </div>
                    
                    <div className="flex items-center space-x-1 mt-1">
                      {room?.equipment?.slice(0, 4)?.map((eq, idx) => (
                        <Icon key={idx} name={getEquipmentIcon(eq)} size={10} className="text-muted-foreground" />
                      ))}
                      {room?.equipment?.length > 4 && (
                        <span className="text-xs text-muted-foreground">+{room?.equipment?.length - 4}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Time Slots */}
                {timeSlots?.map((slot) => {
                  const isAvailable = isRoomAvailableAtTime(room, slot);
                  const currentBooking = room?.bookings?.find(booking => 
                    slot?.label >= booking?.start && slot?.label < booking?.end
                  );

                  return (
                    <div
                      key={`${room?.id}-${slot?.id}`}
                      className={`w-20 p-1 border-r border-border cursor-pointer brutalist-transition relative ${
                        isAvailable 
                          ? 'hover:bg-success hover:bg-opacity-20' :'bg-error bg-opacity-10'
                      }`}
                      onClick={() => isAvailable && handleRoomClick(room)}
                      title={
                        isAvailable 
                          ? `Available - Click to book ${room?.name} at ${slot?.label}`
                          : `Occupied - ${currentBooking?.title || 'Meeting in progress'}`
                      }
                    >
                      <div className={`w-full h-8 brutalist-border ${
                        isAvailable ? 'border-success bg-success' : 'border-error bg-error'
                      } bg-opacity-20 flex items-center justify-center`}>
                        {isAvailable ? (
                          <Icon name="Plus" size={12} className="text-success opacity-60" />
                        ) : (
                          <Icon name="X" size={12} className="text-error opacity-60" />
                        )}
                      </div>
                      {currentBooking && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-xs font-bold text-error bg-error-foreground px-1 brutalist-border border-error">
                            {currentBooking?.attendees}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomGrid;