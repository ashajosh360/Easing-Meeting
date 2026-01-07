import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import CalendarHeader from './components/CalendarHeader';
import TimeSlotGrid from './components/TimeSlotGrid';
import QuickActionToolbar from './components/QuickActionToolbar';
import BookingDetailsModal from './components/BookingDetailsModal';



const BookingCalendarGrid = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewType, setViewType] = useState('week');
  const [selectedFilters, setSelectedFilters] = useState({
    department: 'all',
    capacity: 'all',
    equipment: 'all'
  });
  const [selectedBookings, setSelectedBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [userRole] = useState('manager'); // Mock user role

  // Mock rooms data
  const rooms = [
    {
      id: 'room-001',
      name: 'Conference A',
      capacity: 12,
      department: 'engineering',
      equipment: ['projector', 'whiteboard', 'video-conf'],
      floor: 2,
      building: 'Main'
    },
    {
      id: 'room-002',
      name: 'Meeting B',
      capacity: 6,
      department: 'marketing',
      equipment: ['whiteboard', 'phone'],
      floor: 1,
      building: 'Main'
    },
    {
      id: 'room-003',
      name: 'Boardroom',
      capacity: 20,
      department: 'all',
      equipment: ['projector', 'video-conf', 'phone', 'whiteboard'],
      floor: 3,
      building: 'Main'
    },
    {
      id: 'room-004',
      name: 'Focus Room',
      capacity: 4,
      department: 'engineering',
      equipment: ['whiteboard'],
      floor: 2,
      building: 'Main'
    },
    {
      id: 'room-005',
      name: 'Training Room',
      capacity: 25,
      department: 'hr',
      equipment: ['projector', 'whiteboard', 'video-conf'],
      floor: 1,
      building: 'Annex'
    }
  ];

  // Mock bookings data
  const [bookings, setBookings] = useState([
    {
      id: 'booking-001',
      roomId: 'room-001',
      title: 'Sprint Planning',
      organizer: 'John Smith',
      department: 'engineering',
      date: new Date(2025, 8, 8), // September 8, 2025
      startTime: '09:00',
      endTime: '10:30',
      attendees: 8,
      status: 'confirmed',
      priority: 'high',
      equipment: ['projector', 'whiteboard'],
      description: `Sprint planning session for Q4 2025 development cycle.\n\nAgenda:\n- Review previous sprint outcomes\n- Define sprint goals and objectives\n- Task estimation and assignment\n- Risk assessment and mitigation`,
      isPrivate: false,
      createdAt: new Date(2025, 8, 1),
      modifiedAt: new Date(2025, 8, 5)
    },
    {
      id: 'booking-002',
      roomId: 'room-002',
      title: 'Marketing Review',
      organizer: 'Sarah Johnson',
      department: 'marketing',
      date: new Date(2025, 8, 8),
      startTime: '11:00',
      endTime: '12:00',
      attendees: 5,
      status: 'pending',
      priority: 'normal',
      equipment: ['whiteboard'],
      description: `Weekly marketing campaign review and performance analysis.\n\nTopics:\n- Campaign performance metrics\n- Budget allocation review\n- Upcoming campaign planning\n- Competitor analysis`,
      isPrivate: false,
      createdAt: new Date(2025, 8, 6),
      modifiedAt: null
    },
    {
      id: 'booking-003',
      roomId: 'room-003',
      title: 'Board Meeting',
      organizer: 'Michael Chen',
      department: 'executive',
      date: new Date(2025, 8, 9),
      startTime: '14:00',
      endTime: '16:00',
      attendees: 15,
      status: 'confirmed',
      priority: 'urgent',
      equipment: ['projector', 'video-conf'],
      description: `Quarterly board meeting for strategic planning and financial review.\n\nAgenda:\n- Financial performance Q3\n- Strategic initiatives update\n- Market expansion plans\n- Risk management review`,
      isPrivate: true,
      createdAt: new Date(2025, 8, 2),
      modifiedAt: new Date(2025, 8, 7)
    },
    {
      id: 'booking-004',
      roomId: 'room-001',
      title: 'Team Standup',
      organizer: 'current-user',
      department: 'engineering',
      date: new Date(2025, 8, 10),
      startTime: '09:30',
      endTime: '10:00',
      attendees: 6,
      status: 'confirmed',
      priority: 'normal',
      equipment: [],
      description: `Daily team standup meeting for development team.\n\nFormat:\n- What did you do yesterday?\n- What will you do today?\n- Any blockers or impediments?\n- Quick wins and celebrations`,
      isPrivate: false,
      createdAt: new Date(2025, 8, 3),
      modifiedAt: null
    },
    {
      id: 'booking-005',
      roomId: 'room-005',
      title: 'New Employee Orientation',
      organizer: 'Lisa Wong',
      department: 'hr',
      date: new Date(2025, 8, 11),
      startTime: '10:00',
      endTime: '15:00',
      attendees: 12,
      status: 'confirmed',
      priority: 'high',
      equipment: ['projector', 'video-conf'],
      description: `Comprehensive orientation program for new hires.\n\nSchedule:\n- Company overview and culture\n- HR policies and procedures\n- IT setup and security training\n- Department introductions\n- Q&A session`,
      isPrivate: false,
      createdAt: new Date(2025, 7, 28),
      modifiedAt: new Date(2025, 8, 4)
    }
  ]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.target?.tagName === 'INPUT' || e?.target?.tagName === 'TEXTAREA') return;
      
      switch (e?.key) {
        case 'Escape':
          setSelectedBookings([]);
          setIsModalOpen(false);
          break;
        case ' ':
          e?.preventDefault();
          // Space key functionality would be handled by grid component
          break;
        case 'Enter':
          if (selectedBookings?.length === 1) {
            handleBookingClick(bookings?.find(b => b?.id === selectedBookings?.[0]));
          }
          break;
        case 'Delete':
          if (selectedBookings?.length > 0) {
            handleBulkAction('cancel', selectedBookings);
          }
          break;
      }
      
      if (e?.ctrlKey && e?.key === 'a') {
        e?.preventDefault();
        setSelectedBookings(bookings?.map(b => b?.id));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedBookings, bookings]);

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleRefresh();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleDateChange = (newDate) => {
    setCurrentDate(newDate);
  };

  const handleTodayClick = () => {
    setCurrentDate(new Date());
  };

  const handleViewChange = (newView) => {
    setViewType(newView);
  };

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'reset') {
      setSelectedFilters({
        department: 'all',
        capacity: 'all',
        equipment: 'all'
      });
    } else {
      setSelectedFilters(prev => ({
        ...prev,
        [filterType]: value
      }));
    }
  };

  const handleBookingClick = (booking) => {
    setSelectedBooking(booking);
    setIsModalOpen(true);
  };

  const handleTimeSlotClick = (roomId, date, timeSlot) => {
    // Navigate to quick booking form with pre-filled data
    const params = new URLSearchParams({
      roomId,
      date: date.toISOString().split('T')[0],
      startTime: timeSlot.time
    });
    navigate(`/quick-room-booking-form?${params?.toString()}`);
  };

  const handleBookingDrag = async (booking, newRoomId, newDate, newTimeSlot) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      let updatedBookings = bookings?.map(b => 
        b?.id === booking?.id 
          ? {
              ...b,
              roomId: newRoomId,
              date: newDate,
              startTime: newTimeSlot?.time,
              modifiedAt: new Date()
            }
          : b
      );
      
      setBookings(updatedBookings);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to move booking:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBulkAction = async (action, bookingIds) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      let updatedBookings = [...bookings];
      
      switch (action) {
        case 'cancel':
          updatedBookings = bookings?.map(b => 
            bookingIds?.includes(b?.id) 
              ? { ...b, status: 'cancelled', modifiedAt: new Date() }
              : b
          );
          break;
        case 'approve':
          updatedBookings = bookings?.map(b => 
            bookingIds?.includes(b?.id) && b?.status === 'pending'
              ? { ...b, status: 'confirmed', modifiedAt: new Date() }
              : b
          );
          break;
        case 'reject':
          updatedBookings = bookings?.map(b => 
            bookingIds?.includes(b?.id) && b?.status === 'pending'
              ? { ...b, status: 'rejected', modifiedAt: new Date() }
              : b
          );
          break;
      }
      
      setBookings(updatedBookings);
      setSelectedBookings([]);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to perform bulk action:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickBook = () => {
    navigate('/quick-room-booking-form');
  };

  const handleRefresh = useCallback(async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to refresh data:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleExport = async () => {
    setIsLoading(true);
    try {
      // Simulate export generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create mock CSV data
      const csvData = bookings?.map(booking => ({
        'Booking ID': booking?.id,
        'Room': rooms?.find(r => r?.id === booking?.roomId)?.name || 'Unknown',
        'Title': booking?.title,
        'Organizer': booking?.organizer,
        'Date': booking?.date?.toLocaleDateString(),
        'Start Time': booking?.startTime,
        'End Time': booking?.endTime,
        'Status': booking?.status,
        'Attendees': booking?.attendees
      }));
      
      console.log('Export data:', csvData);
      // In real app, would trigger file download
      alert('Calendar data exported successfully!');
    } catch (error) {
      console.error('Failed to export data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookingUpdate = async (updatedBooking) => {
    let updatedBookings = bookings?.map(b => 
      b?.id === updatedBooking?.id 
        ? { ...updatedBooking, modifiedAt: new Date() }
        : b
    );
    setBookings(updatedBookings);
    setSelectedBooking(updatedBooking);
    setLastUpdated(new Date());
  };

  const handleBookingCancel = async (bookingId) => {
    let updatedBookings = bookings?.map(b => 
      b?.id === bookingId 
        ? { ...b, status: 'cancelled', modifiedAt: new Date() }
        : b
    );
    setBookings(updatedBookings);
    setLastUpdated(new Date());
  };

  const handleBookingApprove = async (bookingId) => {
    let updatedBookings = bookings?.map(b => 
      b?.id === bookingId 
        ? { ...b, status: 'confirmed', modifiedAt: new Date() }
        : b
    );
    setBookings(updatedBookings);
    setLastUpdated(new Date());
  };

  const handleBookingReject = async (bookingId) => {
    let updatedBookings = bookings?.map(b => 
      b?.id === bookingId 
        ? { ...b, status: 'rejected', modifiedAt: new Date() }
        : b
    );
    setBookings(updatedBookings);
    setLastUpdated(new Date());
  };

  return (
    <>
      <Helmet>
        <title>Booking Calendar - BrutalistBooker</title>
        <meta name="description" content="Interactive calendar grid for viewing, managing, and creating room bookings with drag-and-drop scheduling interface." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header userRole={userRole} />
        
        {/* Page Title */}
        <h1 className="text-3xl font-bold text-foreground px-6 py-2 pt-4" style={{ fontSize: '30px' }}>
          Booking Calendar Grid
        </h1>
        
        <main className="pt-0 brutalist-transition">
          <div className="h-screen flex flex-col">
            {/* Calendar Header */}
            <CalendarHeader
              currentDate={currentDate}
              viewType={viewType}
              onViewChange={handleViewChange}
              onDateChange={handleDateChange}
              onTodayClick={handleTodayClick}
              selectedFilters={selectedFilters}
              onFilterChange={handleFilterChange}
              onExport={handleExport}
            />
            
            {/* Quick Action Toolbar */}
            <QuickActionToolbar
              selectedBookings={selectedBookings}
              onBulkAction={handleBulkAction}
              onQuickBook={handleQuickBook}
              onRefresh={handleRefresh}
              isLoading={isLoading}
              lastUpdated={lastUpdated}
              userRole={userRole}
            />
            
            {/* Time Slot Grid */}
            <TimeSlotGrid
              viewType={viewType}
              currentDate={currentDate}
              rooms={rooms}
              bookings={bookings}
              onBookingClick={handleBookingClick}
              onTimeSlotClick={handleTimeSlotClick}
              onBookingDrag={handleBookingDrag}
              selectedFilters={selectedFilters}
              userRole={userRole}
            />
          </div>
        </main>

        {/* Booking Details Modal */}
        <BookingDetailsModal
          booking={selectedBooking}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedBooking(null);
          }}
          onUpdate={handleBookingUpdate}
          onCancel={handleBookingCancel}
          onApprove={handleBookingApprove}
          onReject={handleBookingReject}
          userRole={userRole}
          rooms={rooms}
        />
      </div>
    </>
  );
};

export default BookingCalendarGrid;