import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';


const TimeSlotGrid = ({
  viewType,
  currentDate,
  rooms,
  bookings,
  onBookingClick,
  onTimeSlotClick,
  onBookingDrag,
  selectedFilters,
  userRole
}) => {
  const [draggedBooking, setDraggedBooking] = useState(null);
  const [dragOverSlot, setDragOverSlot] = useState(null);
  const gridRef = useRef(null);

  // Generate time slots based on view type
  const generateTimeSlots = () => {
    const slots = [];
    const startHour = 7; // 7 AM
    const endHour = 20; // 8 PM
    
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour?.toString()?.padStart(2, '0')}:${minute?.toString()?.padStart(2, '0')}`;
        slots?.push({
          time,
          hour,
          minute,
          display: formatTimeDisplay(hour, minute)
        });
      }
    }
    return slots;
  };

  const formatTimeDisplay = (hour, minute) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minute?.toString()?.padStart(2, '0')} ${period}`;
  };

  // Generate date columns based on view type
  const generateDateColumns = () => {
    const columns = [];
    const baseDate = new Date(currentDate);
    
    switch (viewType) {
      case 'day':
        columns?.push({
          date: new Date(baseDate),
          display: baseDate?.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'short', 
            day: 'numeric' 
          })
        });
        break;
        
      case 'week':
        // Start from Monday
        const startOfWeek = new Date(baseDate);
        startOfWeek?.setDate(baseDate?.getDate() - baseDate?.getDay() + 1);
        
        for (let i = 0; i < 7; i++) {
          const date = new Date(startOfWeek);
          date?.setDate(startOfWeek?.getDate() + i);
          columns?.push({
            date: new Date(date),
            display: date?.toLocaleDateString('en-US', { 
              weekday: 'short', 
              month: 'short', 
              day: 'numeric' 
            })
          });
        }
        break;
        
      case 'month':
        // Show first 7 days of month for demo
        const startOfMonth = new Date(baseDate.getFullYear(), baseDate.getMonth(), 1);
        for (let i = 0; i < 7; i++) {
          const date = new Date(startOfMonth);
          date?.setDate(startOfMonth?.getDate() + i);
          columns?.push({
            date: new Date(date),
            display: date?.toLocaleDateString('en-US', { 
              weekday: 'short', 
              day: 'numeric' 
            })
          });
        }
        break;
    }
    
    return columns;
  };

  const timeSlots = generateTimeSlots();
  const dateColumns = generateDateColumns();

  // Filter rooms based on selected filters
  const filteredRooms = rooms?.filter(room => {
    if (selectedFilters?.department !== 'all' && room?.department !== selectedFilters?.department) {
      return false;
    }
    
    if (selectedFilters?.capacity !== 'all') {
      const [min, max] = selectedFilters?.capacity?.split('-')?.map(n => parseInt(n?.replace('+', '')));
      if (selectedFilters?.capacity?.includes('+')) {
        if (room?.capacity < min) return false;
      } else {
        if (room?.capacity < min || room?.capacity > max) return false;
      }
    }
    
    if (selectedFilters?.equipment !== 'all' && !room?.equipment?.includes(selectedFilters?.equipment)) {
      return false;
    }
    
    return true;
  });

  // Get booking for specific room, date, and time
  const getBookingForSlot = (roomId, date, timeSlot) => {
    return bookings?.find(booking => 
      booking?.roomId === roomId &&
      booking?.date?.toDateString() === date?.toDateString() &&
      booking?.startTime <= timeSlot?.time &&
      booking?.endTime > timeSlot?.time
    );
  };

  // Check if user can see booking details
  const canViewBooking = (booking) => {
    if (userRole === 'admin') return true;
    if (booking?.isPrivate && booking?.organizer !== 'current-user') return false;
    return true;
  };

  // Handle drag start
  const handleDragStart = (e, booking) => {
    setDraggedBooking(booking);
    e.dataTransfer.effectAllowed = 'move';
  };

  // Handle drag over
  const handleDragOver = (e, roomId, date, timeSlot) => {
    e?.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverSlot({ roomId, date: date?.toISOString(), timeSlot: timeSlot?.time });
  };

  // Handle drop
  const handleDrop = (e, roomId, date, timeSlot) => {
    e?.preventDefault();
    if (draggedBooking) {
      onBookingDrag(draggedBooking, roomId, date, timeSlot);
      setDraggedBooking(null);
      setDragOverSlot(null);
    }
  };

  // Handle drag end
  const handleDragEnd = () => {
    setDraggedBooking(null);
    setDragOverSlot(null);
  };

  const renderBookingBlock = (booking, isFirst = false) => {
    const canView = canViewBooking(booking);
    const isDragging = draggedBooking?.id === booking?.id;
    
    return (
      <div
        key={booking?.id}
        draggable={userRole !== 'employee'}
        onDragStart={(e) => handleDragStart(e, booking)}
        onDragEnd={handleDragEnd}
        onClick={() => onBookingClick(booking)}
        className={`absolute left-0 right-0 z-10 cursor-pointer brutalist-border border-2 brutalist-transition ${
          isDragging ? 'opacity-50' : ''
        } ${
          booking?.status === 'confirmed' ?'bg-success border-success text-success-foreground' 
            : booking?.status === 'pending' ?'bg-warning border-warning text-warning-foreground' :'bg-error border-error text-error-foreground'
        } ${isFirst ? 'hover:z-20' : ''}`}
        style={{
          top: '2px',
          height: 'calc(100% - 4px)',
          minHeight: '28px'
        }}
        title={canView ? `${booking?.title} - ${booking?.organizer}` : 'Private Meeting'}
      >
        <div className="p-1 h-full flex flex-col justify-center">
          <div className="text-xs font-mono font-bold truncate">
            {canView ? booking?.title : 'PRIVATE'}
          </div>
          {canView && (
            <div className="text-xs opacity-75 truncate">
              {booking?.organizer}
            </div>
          )}
          <div className="text-xs font-mono">
            {booking?.startTime} - {booking?.endTime}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-auto bg-background" ref={gridRef}>
      <div className="min-w-full">
        {/* Header Row - Room Names */}
        <div className="sticky top-0 z-20 bg-card brutalist-border border-b-3 border-border">
          <div className="flex">
            {/* Time Column Header */}
            <div className="w-20 flex-shrink-0 p-2 brutalist-border border-r-3 border-border bg-muted">
              <div className="text-xs font-mono font-bold text-muted-foreground uppercase">
                TIME
              </div>
            </div>
            
            {/* Date Headers */}
            {dateColumns?.map((dateCol, dateIndex) => (
              <div key={dateIndex} className="flex-1 min-w-0">
                <div className="p-2 text-center brutalist-border border-r-3 border-border bg-muted">
                  <div className="text-xs font-mono font-bold text-muted-foreground uppercase mb-1">
                    {dateCol?.display}
                  </div>
                </div>
                
                {/* Room Headers for this date */}
                <div className="flex">
                  {filteredRooms?.map((room, roomIndex) => (
                    <div
                      key={room?.id}
                      className={`flex-1 min-w-32 p-2 text-center brutalist-border border-border ${
                        roomIndex < filteredRooms?.length - 1 ? 'border-r-3' : ''
                      } bg-card`}
                    >
                      <div className="text-xs font-heading font-700 text-foreground truncate">
                        {room?.name}
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center justify-center space-x-1 mt-1">
                        <Icon name="Users" size={10} />
                        <span>{room?.capacity}</span>
                        {room?.equipment?.includes('projector') && (
                          <Icon name="Monitor" size={10} />
                        )}
                        {room?.equipment?.includes('video-conf') && (
                          <Icon name="Video" size={10} />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Time Slots Grid */}
        <div className="relative">
          {timeSlots?.map((timeSlot, timeIndex) => (
            <div
              key={timeSlot?.time}
              className={`flex min-h-12 ${
                timeIndex % 2 === 0 ? 'bg-background' : 'bg-muted/20'
              } ${timeIndex < timeSlots?.length - 1 ? 'border-b border-border' : ''}`}
            >
              {/* Time Label */}
              <div className="w-20 flex-shrink-0 p-2 brutalist-border border-r-3 border-border bg-muted flex items-center">
                <div className="text-xs font-mono text-muted-foreground">
                  {timeSlot?.display}
                </div>
              </div>
              
              {/* Date Columns */}
              {dateColumns?.map((dateCol, dateIndex) => (
                <div key={dateIndex} className="flex-1 min-w-0 flex">
                  {filteredRooms?.map((room, roomIndex) => {
                    const booking = getBookingForSlot(room?.id, dateCol?.date, timeSlot);
                    const isFirstSlotOfBooking = booking && booking?.startTime === timeSlot?.time;
                    const isDragOver = dragOverSlot?.roomId === room?.id && 
                                     dragOverSlot?.date === dateCol?.date?.toISOString() && 
                                     dragOverSlot?.timeSlot === timeSlot?.time;
                    
                    return (
                      <div
                        key={room?.id}
                        className={`flex-1 min-w-32 relative brutalist-border border-border ${
                          roomIndex < filteredRooms?.length - 1 ? 'border-r-3' : ''
                        } ${isDragOver ? 'bg-primary/20' : ''} hover:bg-muted/30 cursor-pointer`}
                        onClick={() => !booking && onTimeSlotClick(room?.id, dateCol?.date, timeSlot)}
                        onDragOver={(e) => handleDragOver(e, room?.id, dateCol?.date, timeSlot)}
                        onDrop={(e) => handleDrop(e, room?.id, dateCol?.date, timeSlot)}
                      >
                        {booking && isFirstSlotOfBooking && renderBookingBlock(booking, true)}
                        {/* Conflict Indicator */}
                        {isDragOver && draggedBooking && (
                          <div className="absolute inset-0 bg-warning/30 brutalist-border border-2 border-warning flex items-center justify-center">
                            <Icon name="AlertTriangle" size={16} className="text-warning" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimeSlotGrid;