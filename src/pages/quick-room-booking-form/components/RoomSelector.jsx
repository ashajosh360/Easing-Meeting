import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const RoomSelector = ({ 
  formData, 
  onFormChange, 
  errors = {},
  selectedRoom,
  onRoomSelect 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCapacity, setFilterCapacity] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [filterEquipment, setFilterEquipment] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // Mock room data
  const mockRooms = [
    {
      id: 'conf-a-001',
      name: 'Conference Room Alpha',
      location: 'Floor 1 - East Wing',
      capacity: 12,
      equipment: ['projector', 'whiteboard', 'video-conference', 'audio-system'],
      features: ['Natural Light', 'Climate Control', 'Accessibility'],
      availability: 'available',
      hourlyRate: 25,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop',
      description: 'Modern conference room with floor-to-ceiling windows and state-of-the-art presentation equipment.',
      isPremium: false
    },
    {
      id: 'conf-b-002',
      name: 'Executive Boardroom Beta',
      location: 'Floor 3 - Executive Suite',
      capacity: 20,
      equipment: ['projector', 'whiteboard', 'video-conference', 'audio-system', 'smart-display'],
      features: ['Premium Furniture', 'Catering Service', 'Private Entrance'],
      availability: 'available',
      hourlyRate: 75,
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=250&fit=crop',
      description: 'Luxury boardroom designed for high-level meetings and client presentations.',
      isPremium: true
    },
    {
      id: 'meet-c-003',
      name: 'Meeting Room Charlie',
      location: 'Floor 2 - Central Hub',
      capacity: 8,
      equipment: ['whiteboard', 'video-conference'],
      features: ['Quiet Zone', 'Natural Light'],
      availability: 'occupied',
      hourlyRate: 15,
      image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=400&h=250&fit=crop',
      description: 'Compact meeting space perfect for team discussions and small group collaborations.',
      isPremium: false
    },
    {
      id: 'train-d-004',
      name: 'Training Room Delta',
      location: 'Floor 1 - Training Center',
      capacity: 30,
      equipment: ['projector', 'whiteboard', 'audio-system', 'microphone'],
      features: ['Theater Seating', 'Recording Equipment', 'Breakout Areas'],
      availability: 'maintenance',
      hourlyRate: 40,
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=250&fit=crop',
      description: 'Large training facility with flexible seating arrangements and professional recording capabilities.',
      isPremium: false
    },
    {
      id: 'collab-e-005',
      name: 'Collaboration Hub Echo',
      location: 'Floor 2 - Innovation Wing',
      capacity: 15,
      equipment: ['smart-display', 'whiteboard', 'video-conference'],
      features: ['Flexible Furniture', 'Creative Tools', 'Brainstorming Walls'],
      availability: 'available',
      hourlyRate: 30,
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=250&fit=crop',
      description: 'Dynamic space designed for creative collaboration and innovative thinking sessions.',
      isPremium: false
    },
    {
      id: 'phone-f-006',
      name: 'Phone Booth Foxtrot',
      location: 'Floor 1 - Quiet Zone',
      capacity: 2,
      equipment: ['phone', 'privacy-glass'],
      features: ['Soundproof', 'Privacy', 'Quick Access'],
      availability: 'available',
      hourlyRate: 5,
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=250&fit=crop',
      description: 'Private phone booth for confidential calls and focused work sessions.',
      isPremium: false
    }
  ];

  const locationOptions = [
    { value: '', label: 'All Locations' },
    { value: 'floor-1', label: 'Floor 1' },
    { value: 'floor-2', label: 'Floor 2' },
    { value: 'floor-3', label: 'Floor 3' }
  ];

  const capacityOptions = [
    { value: '', label: 'Any Capacity' },
    { value: '1-5', label: '1-5 people' },
    { value: '6-10', label: '6-10 people' },
    { value: '11-20', label: '11-20 people' },
    { value: '21+', label: '21+ people' }
  ];

  const equipmentOptions = [
    { value: 'projector', label: 'Projector' },
    { value: 'whiteboard', label: 'Whiteboard' },
    { value: 'video-conference', label: 'Video Conference' },
    { value: 'audio-system', label: 'Audio System' },
    { value: 'smart-display', label: 'Smart Display' },
    { value: 'microphone', label: 'Microphone' }
  ];

  // Filter rooms based on search and filters
  const filteredRooms = mockRooms?.filter(room => {
    const matchesSearch = room?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         room?.location?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    
    const matchesCapacity = !filterCapacity || 
      (filterCapacity === '1-5' && room?.capacity <= 5) ||
      (filterCapacity === '6-10' && room?.capacity >= 6 && room?.capacity <= 10) ||
      (filterCapacity === '11-20' && room?.capacity >= 11 && room?.capacity <= 20) ||
      (filterCapacity === '21+' && room?.capacity >= 21);

    const matchesLocation = !filterLocation || 
      room?.location?.toLowerCase()?.includes(filterLocation?.replace('floor-', 'floor '));

    const matchesEquipment = filterEquipment?.length === 0 ||
      filterEquipment?.every(eq => room?.equipment?.includes(eq));

    return matchesSearch && matchesCapacity && matchesLocation && matchesEquipment;
  });

  const getAvailabilityStatus = (availability) => {
    switch (availability) {
      case 'available':
        return { color: 'text-success', bg: 'bg-success/10', border: 'border-success', label: 'AVAILABLE' };
      case 'occupied':
        return { color: 'text-error', bg: 'bg-error/10', border: 'border-error', label: 'OCCUPIED' };
      case 'maintenance':
        return { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning', label: 'MAINTENANCE' };
      default:
        return { color: 'text-muted-foreground', bg: 'bg-muted', border: 'border-border', label: 'UNKNOWN' };
    }
  };

  const getEquipmentIcon = (equipment) => {
    const iconMap = {
      'projector': 'Monitor',
      'whiteboard': 'PenTool',
      'video-conference': 'Video',
      'audio-system': 'Volume2',
      'smart-display': 'Tv',
      'microphone': 'Mic',
      'phone': 'Phone',
      'privacy-glass': 'Eye'
    };
    return iconMap?.[equipment] || 'Settings';
  };

  const handleEquipmentFilter = (equipment, checked) => {
    if (checked) {
      setFilterEquipment([...filterEquipment, equipment]);
    } else {
      setFilterEquipment(filterEquipment?.filter(eq => eq !== equipment));
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilterCapacity('');
    setFilterLocation('');
    setFilterEquipment([]);
  };

  const getSuggestedRooms = () => {
    const attendeeCount = formData?.attendeeCount || 0;
    return filteredRooms?.filter(room => room?.capacity >= attendeeCount && room?.availability === 'available')?.sort((a, b) => {
        // Prioritize rooms that match capacity closely
        const aCapacityMatch = Math.abs(a?.capacity - attendeeCount);
        const bCapacityMatch = Math.abs(b?.capacity - attendeeCount);
        return aCapacityMatch - bCapacityMatch;
      })?.slice(0, 3);
  };

  const suggestedRooms = getSuggestedRooms();

  return (
    <div className="bg-card brutalist-border border-border p-6">
      <div className="mb-6">
        <h2 className="font-heading font-900 text-xl text-foreground mb-2">
          ROOM SELECTION
        </h2>
        <div className="w-12 h-1 bg-primary" />
      </div>
      {/* Search and Filters */}
      <div className="space-y-4 mb-6">
        <Input
          label="SEARCH ROOMS"
          type="search"
          placeholder="Search by name or location"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e?.target?.value)}
          className="mb-4"
        />

        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="w-full justify-between brutalist-border border-border"
        >
          <span>ADVANCED FILTERS</span>
          <Icon name={showFilters ? 'ChevronUp' : 'ChevronDown'} size={16} />
        </Button>

        {showFilters && (
          <div className="bg-muted brutalist-border border-border p-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="CAPACITY"
                placeholder="Filter by capacity"
                options={capacityOptions}
                value={filterCapacity}
                onChange={setFilterCapacity}
              />

              <Select
                label="LOCATION"
                placeholder="Filter by location"
                options={locationOptions}
                value={filterLocation}
                onChange={setFilterLocation}
              />
            </div>

            <div>
              <label className="block text-sm font-heading font-700 text-foreground mb-3">
                REQUIRED EQUIPMENT
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {equipmentOptions?.map((equipment) => (
                  <Checkbox
                    key={equipment?.value}
                    label={equipment?.label}
                    checked={filterEquipment?.includes(equipment?.value)}
                    onChange={(e) => handleEquipmentFilter(equipment?.value, e?.target?.checked)}
                  />
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              onClick={clearFilters}
              className="brutalist-border border-border"
            >
              CLEAR FILTERS
            </Button>
          </div>
        )}
      </div>
      {/* Smart Suggestions */}
      {suggestedRooms?.length > 0 && formData?.attendeeCount && (
        <div className="mb-6 bg-primary/10 brutalist-border border-primary p-4">
          <h3 className="font-heading font-700 text-sm text-foreground mb-3 flex items-center">
            <Icon name="Lightbulb" size={16} className="mr-2" />
            SMART SUGGESTIONS FOR {formData?.attendeeCount} ATTENDEES
          </h3>
          <div className="grid grid-cols-1 gap-2">
            {suggestedRooms?.map((room) => (
              <button
                key={room?.id}
                type="button"
                onClick={() => onRoomSelect(room)}
                className="text-left p-3 bg-card brutalist-border border-border hover:border-primary brutalist-transition"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-medium text-sm text-foreground">{room?.name}</span>
                    <span className="text-xs text-muted-foreground ml-2">
                      Capacity: {room?.capacity} | ${room?.hourlyRate}/hr
                    </span>
                  </div>
                  <Icon name="ArrowRight" size={16} className="text-primary" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Room Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-heading font-700 text-foreground">
            {filteredRooms?.length} ROOMS FOUND
          </span>
          {selectedRoom && (
            <span className="text-sm font-mono text-primary">
              SELECTED: {selectedRoom?.name}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 max-h-96 overflow-y-auto">
          {filteredRooms?.map((room) => {
            const status = getAvailabilityStatus(room?.availability);
            const isSelected = selectedRoom?.id === room?.id;
            const isDisabled = room?.availability !== 'available';

            return (
              <div
                key={room?.id}
                className={`
                  brutalist-border brutalist-transition cursor-pointer
                  ${isSelected 
                    ? 'border-primary bg-primary/10' 
                    : isDisabled 
                      ? 'border-border bg-muted opacity-75 cursor-not-allowed' :'border-border bg-card hover:border-primary'
                  }
                `}
                onClick={() => !isDisabled && onRoomSelect(room)}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-heading font-700 text-lg text-foreground mb-1">
                        {room?.name}
                        {room?.isPremium && (
                          <span className="ml-2 inline-flex items-center px-2 py-1 text-xs font-bold text-warning-foreground bg-warning brutalist-border border-warning">
                            PREMIUM
                          </span>
                        )}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {room?.location}
                      </p>
                      <p className="text-sm text-foreground">
                        {room?.description}
                      </p>
                    </div>
                    
                    <div className={`px-3 py-1 brutalist-border ${status?.border} ${status?.bg}`}>
                      <span className={`text-xs font-mono font-700 ${status?.color}`}>
                        {status?.label}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <Icon name="Users" size={16} className="text-muted-foreground" />
                      <span className="text-sm font-mono text-foreground">
                        {room?.capacity} people
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Icon name="DollarSign" size={16} className="text-muted-foreground" />
                      <span className="text-sm font-mono text-foreground">
                        ${room?.hourlyRate}/hour
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Icon name="MapPin" size={16} className="text-muted-foreground" />
                      <span className="text-sm font-mono text-foreground">
                        {room?.location?.split(' - ')?.[0]}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Icon name="Star" size={16} className="text-muted-foreground" />
                      <span className="text-sm font-mono text-foreground">
                        {room?.features?.length} features
                      </span>
                    </div>
                  </div>

                  {/* Equipment Icons */}
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="text-xs font-heading font-700 text-muted-foreground">
                      EQUIPMENT:
                    </span>
                    <div className="flex items-center space-x-2">
                      {room?.equipment?.map((eq) => (
                        <div
                          key={eq}
                          className="w-8 h-8 bg-muted brutalist-border border-border flex items-center justify-center"
                          title={eq?.replace('-', ' ')?.toUpperCase()}
                        >
                          <Icon name={getEquipmentIcon(eq)} size={14} className="text-foreground" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {room?.features?.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 text-xs font-mono bg-secondary text-secondary-foreground brutalist-border border-secondary"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {isSelected && (
                    <div className="mt-4 pt-4 border-t-3 border-primary">
                      <div className="flex items-center space-x-2 text-primary">
                        <Icon name="CheckCircle" size={16} />
                        <span className="text-sm font-heading font-700">
                          ROOM SELECTED
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredRooms?.length === 0 && (
          <div className="text-center py-12 bg-muted brutalist-border border-border">
            <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="font-heading font-700 text-lg text-foreground mb-2">
              NO ROOMS FOUND
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your search criteria or filters
            </p>
            <Button
              variant="outline"
              onClick={clearFilters}
              className="brutalist-border border-border"
            >
              CLEAR ALL FILTERS
            </Button>
          </div>
        )}
      </div>
      {errors?.selectedRoom && (
        <p className="mt-4 text-sm text-error font-medium">
          {errors?.selectedRoom}
        </p>
      )}
    </div>
  );
};

export default RoomSelector;