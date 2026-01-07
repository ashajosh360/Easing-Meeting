import React, { useState, useEffect } from 'react';

import Header from '../../components/ui/Header';
import LocationFilter from './components/LocationFilter';
import RoomGrid from './components/RoomGrid';
import RoomDetails from './components/RoomDetails';
import FilterToolbar from './components/FilterToolbar';
import SystemStatus from './components/SystemStatus';



const RoomBookingDashboard = () => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [selectedRooms, setSelectedRooms] = useState([]);
  const [showRoomDetails, setShowRoomDetails] = useState(false);
  const [userRole, setUserRole] = useState('manager'); // Mock user role
  const [isOnline, setIsOnline] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    capacity: [1, 50],
    equipment: [],
    status: 'all'
  });

  // Mock real-time connection status
  useEffect(() => {
    const interval = setInterval(() => {
      setIsOnline(Math.random() > 0.1); // 90% uptime simulation
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e?.ctrlKey || e?.metaKey) {
        switch (e?.key) {
          case 'b':
            e?.preventDefault();
            if (selectedRooms?.length > 0) {
              handleBulkAction('book-recurring');
            }
            break;
          case 'f':
            e?.preventDefault();
            document.querySelector('input[placeholder="Search rooms..."]')?.focus();
            break;
          default:
            break;
        }
      }
      
      if (e?.key === 'Escape') {
        setSelectedRoom(null);
        setShowRoomDetails(false);
        setSelectedRooms([]);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [selectedRooms]);

  const handleLocationChange = (location) => {
    setSelectedLocation(location);
    setSelectedRoom(null);
    setShowRoomDetails(false);
  };

  const handleRoomSelect = (room) => {
    setSelectedRoom(room);
    setShowRoomDetails(true);
  };

  const handleBulkSelect = (room) => {
    setSelectedRooms(prev => {
      if (prev?.includes(room?.id)) {
        return prev?.filter(id => id !== room?.id);
      } else {
        return [...prev, room?.id];
      }
    });
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSavedViewSelect = (view) => {
    // Apply predefined filter combinations based on saved view
    switch (view) {
      case 'available-large':
        setFilters({
          search: '',
          capacity: [15, 50],
          equipment: [],
          status: 'available'
        });
        break;
      case 'equipped-rooms':
        setFilters({
          search: '',
          capacity: [1, 50],
          equipment: ['projector', 'tv'],
          status: 'all'
        });
        break;
      case 'ground-floor':
        setSelectedLocation({ id: 'floor-1-1', name: 'Ground Floor', type: 'floor' });
        break;
      case 'executive-rooms':
        setFilters({
          search: 'executive',
          capacity: [10, 50],
          equipment: ['projector', 'tv', 'coffee'],
          status: 'all'
        });
        break;
      default:
        setFilters({
          search: '',
          capacity: [1, 50],
          equipment: [],
          status: 'all'
        });
        setSelectedLocation(null);
        break;
    }
  };

  const handleBulkAction = (action) => {
    switch (action) {
      case 'book-recurring':
        // Navigate to bulk booking form with selected rooms
        console.log('Bulk booking for rooms:', selectedRooms);
        break;
      case 'block-maintenance': console.log('Block rooms for maintenance:', selectedRooms);
        break;
      case 'export-schedule':
        console.log('Export schedule for rooms:', selectedRooms);
        break;
      default:
        break;
    }
  };

  const handleBookRoom = (bookingData) => {
    console.log('Booking room:', bookingData);
    // In real app, this would make API call
    alert(`Room booked successfully!\nRoom: ${selectedRoom?.name}\nDate: ${bookingData?.date}\nDuration: ${bookingData?.duration} minutes`);
  };

  const handleCloseDetails = () => {
    setSelectedRoom(null);
    setShowRoomDetails(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header userRole={userRole} isOnline={isOnline} />
      <main className="brutalist-transition">
        <div className="h-screen flex flex-col">
          {/* Page Header */}
          <div className="px-6 pt-2 pb-4 border-b border-border">
            <h1 style={{fontSize: '30px'}} className="font-heading font-900 text-foreground mb-2">
              ROOM BOOKING DASHBOARD
            </h1>
            <p className="text-muted-foreground">
              Real-time room availability and booking management interface
            </p>
          </div>

          {/* Filter Toolbar */}
          <FilterToolbar
            onFilterChange={handleFilterChange}
            onSavedViewSelect={handleSavedViewSelect}
            onBulkAction={handleBulkAction}
            selectedRoomsCount={selectedRooms?.length}
            userRole={userRole}
          />

          {/* Main Content Area */}
          <div className="flex-1 flex overflow-hidden">
            {/* Location Filter Panel */}
            <div className="w-1/4 min-w-64">
              <LocationFilter
                onLocationChange={handleLocationChange}
                selectedLocation={selectedLocation}
              />
            </div>

            {/* Room Grid Panel */}
            <div className={showRoomDetails ? 'w-1/2' : 'w-3/4'}>
              <RoomGrid
                selectedLocation={selectedLocation}
                onRoomSelect={handleRoomSelect}
                selectedRooms={selectedRooms}
                onBulkSelect={handleBulkSelect}
              />
            </div>

            {/* Room Details Panel */}
            {showRoomDetails && (
              <div className="w-1/4 min-w-80">
                <RoomDetails
                  selectedRoom={selectedRoom}
                  onBookRoom={handleBookRoom}
                  onCloseDetails={handleCloseDetails}
                />
              </div>
            )}
          </div>

          {/* Keyboard Shortcuts Help */}
          <div className="fixed bottom-4 left-4 z-30">
            <div className="bg-card brutalist-border border-border p-3 text-xs text-muted-foreground">
              <div className="font-heading font-700 mb-2 text-card-foreground">SHORTCUTS</div>
              <div className="space-y-1">
                <div><kbd className="bg-muted px-1">Ctrl+B</kbd> Bulk book</div>
                <div><kbd className="bg-muted px-1">Ctrl+F</kbd> Search</div>
                <div><kbd className="bg-muted px-1">Esc</kbd> Clear selection</div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* System Status Widget */}
      <SystemStatus userRole={userRole} />
    </div>
  );
};

export default RoomBookingDashboard;