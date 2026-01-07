import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HorizontalFilterToolbar from './components/HorizontalFilterToolbar';
import RoomDataGrid from './components/RoomDataGrid';
import RoomDetailPanel from './components/RoomDetailPanel';
import EquipmentInventory from './components/EquipmentInventory';
import IntegrationStatus from './components/IntegrationStatus';
import Button from '../../components/ui/Button';



const RoomManagementConsole = () => {
  const [activeTab, setActiveTab] = useState('rooms');
  const [showFilters, setShowFilters] = useState(true);
  const [selectedRooms, setSelectedRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [userRole] = useState('admin'); // Mock user role
  const [isOnline] = useState(true);

  // Mock room data
  const [rooms] = useState([
    {
      id: 'rm001',
      name: 'Executive Boardroom',
      location: 'Floor 3, East Wing',
      capacity: 16,
      equipment: ['projector', 'whiteboard', 'conference_phone', 'video_conference'],
      status: 'active',
      utilization: 85,
      hourlyRate: 75,
      bookingHistory: [],
      maintenanceLog: []
    },
    {
      id: 'rm002',
      name: 'Conference Room A',
      location: 'Floor 2, North Wing',
      capacity: 12,
      equipment: ['tv', 'whiteboard', 'speakers'],
      status: 'active',
      utilization: 72,
      hourlyRate: 50,
      bookingHistory: [],
      maintenanceLog: []
    },
    {
      id: 'rm003',
      name: 'Meeting Room B',
      location: 'Floor 2, South Wing',
      capacity: 8,
      equipment: ['projector', 'flipchart'],
      status: 'maintenance',
      utilization: 0,
      hourlyRate: 35,
      bookingHistory: [],
      maintenanceLog: []
    },
    {
      id: 'rm004',
      name: 'Training Room C',
      location: 'Floor 1, Central',
      capacity: 24,
      equipment: ['projector', 'whiteboard', 'microphone', 'speakers'],
      status: 'active',
      utilization: 68,
      hourlyRate: 60,
      bookingHistory: [],
      maintenanceLog: []
    },
    {
      id: 'rm005',
      name: 'Small Meeting Room D',
      location: 'Floor 2, West Wing',
      capacity: 4,
      equipment: ['tv', 'whiteboard'],
      status: 'active',
      utilization: 45,
      hourlyRate: 25,
      bookingHistory: [],
      maintenanceLog: []
    },
    {
      id: 'rm006',
      name: 'Innovation Lab',
      location: 'Floor 1, East Wing',
      capacity: 20,
      equipment: ['projector', 'whiteboard', 'flipchart', 'speakers'],
      status: 'active',
      utilization: 91,
      hourlyRate: 80,
      bookingHistory: [],
      maintenanceLog: []
    }
  ]);

  // Filter state
  const [filters, setFilters] = useState({
    search: '',
    locations: [],
    equipment: [],
    status: [],
    capacityMin: '',
    capacityMax: '',
    utilizationMin: 0,
    utilizationMax: 100,
    rateMin: '',
    rateMax: ''
  });

  // Saved filter presets
  const [savedPresets] = useState([
    { id: 1, name: 'High Utilization', filters: { utilizationMin: 80, utilizationMax: 100 } },
    { id: 2, name: 'Large Conference', filters: { capacityMin: '12', equipment: ['projector'] } },
    { id: 3, name: 'Maintenance', filters: { status: ['maintenance'] } }
  ]);

  const tabs = [
    { id: 'rooms', label: 'Room Inventory', icon: 'Building' },
    { id: 'equipment', label: 'Equipment', icon: 'Monitor' },
    { id: 'integrations', label: 'Integrations', icon: 'Zap' }
  ];

  // Filter rooms based on current filters
  const filteredRooms = rooms?.filter(room => {
    if (filters?.search && !room?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) &&
        !room?.location?.toLowerCase()?.includes(filters?.search?.toLowerCase())) {
      return false;
    }
    if (filters?.status?.length > 0 && !filters?.status?.includes(room?.status)) {
      return false;
    }
    if (filters?.capacityMin && room?.capacity < parseInt(filters?.capacityMin)) {
      return false;
    }
    if (filters?.capacityMax && room?.capacity > parseInt(filters?.capacityMax)) {
      return false;
    }
    if (room?.utilization < filters?.utilizationMin || room?.utilization > filters?.utilizationMax) {
      return false;
    }
    if (filters?.rateMin && room?.hourlyRate < parseFloat(filters?.rateMin)) {
      return false;
    }
    if (filters?.rateMax && room?.hourlyRate > parseFloat(filters?.rateMax)) {
      return false;
    }
    return true;
  });

  const handleRoomUpdate = (roomId, updates) => {
    console.log('Updating room:', roomId, updates);
  };

  const handleBulkUpdate = (action) => {
    console.log('Bulk update:', action, selectedRooms);
  };

  const handleRoomSelect = (roomId, checked) => {
    if (checked) {
      setSelectedRooms([...selectedRooms, roomId]);
    } else {
      setSelectedRooms(selectedRooms?.filter(id => id !== roomId));
    }
  };

  const handleRoomSelectAll = (checked) => {
    if (checked) {
      setSelectedRooms(filteredRooms?.map(room => room?.id));
    } else {
      setSelectedRooms([]);
    }
  };

  const handleSavePreset = (name, filterData) => {
    console.log('Saving preset:', name, filterData);
  };

  const handleLoadPreset = (preset) => {
    setFilters({ ...filters, ...preset?.filters });
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.ctrlKey || e?.metaKey) {
        switch (e?.key) {
          case 'f':
            e?.preventDefault();
            setShowFilters(!showFilters);
            break;
          case 'n':
            e?.preventDefault();
            console.log('New room shortcut');
            break;
          case 'e':
            e?.preventDefault();
            console.log('Export shortcut');
            break;
          default:
            break;
        }
      }
      if (e?.key === 'Escape') {
        setSelectedRoom(null);
        setSelectedRooms([]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showFilters]);

  return (
    <>
      <Helmet>
        <title>Room Management Console - BrutalistBooker</title>
        <meta name="description" content="Comprehensive room management interface for configuring spaces, equipment, policies, and integration settings." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header userRole={userRole} isOnline={isOnline} />
        
        <main className="pt-16 brutalist-transition">
          {/* Full width layout without sidebar */}
          <div className="flex flex-col h-[calc(100vh-4rem)]">
            {/* Tab Navigation */}
            <div className="flex items-center justify-between p-6 border-b-3 border-border bg-card">
              <div className="flex items-center space-x-1">
                {tabs?.map((tab) => (
                  <Button
                    key={tab?.id}
                    variant={activeTab === tab?.id ? 'default' : 'ghost'}
                    onClick={() => setActiveTab(tab?.id)}
                    className="brutalist-border border-transparent hover:border-border brutalist-transition"
                    iconName={tab?.icon}
                    iconPosition="left"
                  >
                    {tab?.label}
                  </Button>
                ))}
              </div>

              <div className="flex items-center space-x-2">
                {activeTab === 'rooms' && (
                  <Button
                    variant="ghost"
                    onClick={() => setShowFilters(!showFilters)}
                    iconName={showFilters ? 'EyeOff' : 'Eye'}
                    iconPosition="left"
                  >
                    {showFilters ? 'Hide' : 'Show'} Filters
                  </Button>
                )}
                <Button
                  variant="outline"
                  iconName="Download"
                  iconPosition="left"
                >
                  Export
                </Button>
                {userRole === 'admin' && activeTab === 'rooms' && (
                  <Button
                    variant="default"
                    iconName="Plus"
                    iconPosition="left"
                  >
                    Add Room
                  </Button>
                )}
              </div>
            </div>

            {/* Horizontal Filter Toolbar */}
            {showFilters && activeTab === 'rooms' && (
              <HorizontalFilterToolbar
                filters={filters}
                onFiltersChange={setFilters}
                onSavePreset={handleSavePreset}
                savedPresets={savedPresets}
                onLoadPreset={handleLoadPreset}
              />
            )}

            {/* Main Content - Full Width */}
            <div className="flex-1 overflow-auto">
              {activeTab === 'rooms' && (
                <div className="p-6">
                  <RoomDataGrid
                    rooms={filteredRooms}
                    onRoomUpdate={handleRoomUpdate}
                    onBulkUpdate={handleBulkUpdate}
                    selectedRooms={selectedRooms}
                    onRoomSelect={handleRoomSelect}
                    onRoomSelectAll={handleRoomSelectAll}
                    userRole={userRole}
                  />
                </div>
              )}

              {activeTab === 'equipment' && (
                <div className="p-6">
                  <EquipmentInventory userRole={userRole} />
                </div>
              )}

              {activeTab === 'integrations' && (
                <div className="p-6">
                  <IntegrationStatus userRole={userRole} />
                </div>
              )}
            </div>
          </div>

          {/* Room Detail Panel */}
          {selectedRoom && (
            <RoomDetailPanel
              room={selectedRoom}
              onClose={() => setSelectedRoom(null)}
              userRole={userRole}
            />
          )}

          {/* Keyboard Shortcuts Help */}
          <div className="fixed bottom-4 right-4 p-3 bg-muted brutalist-border border-border text-xs text-muted-foreground font-mono">
            <div className="space-y-1">
              <div>Ctrl+F: Toggle Filters</div>
              <div>Ctrl+N: New Room</div>
              <div>Ctrl+E: Export</div>
              <div>ESC: Clear Selection</div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default RoomManagementConsole;