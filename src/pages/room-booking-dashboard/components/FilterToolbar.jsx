import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const FilterToolbar = ({ 
  onFilterChange, 
  onSavedViewSelect, 
  onBulkAction,
  selectedRoomsCount,
  userRole 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [capacityRange, setCapacityRange] = useState([1, 50]);
  const [selectedEquipment, setSelectedEquipment] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [savedView, setSavedView] = useState('default');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const equipmentOptions = [
    { value: 'projector', label: 'Projector' },
    { value: 'tv', label: 'TV/Monitor' },
    { value: 'phone', label: 'Conference Phone' },
    { value: 'whiteboard', label: 'Whiteboard' },
    { value: 'coffee', label: 'Coffee Station' },
    { value: 'flipchart', label: 'Flipchart' },
    { value: 'microphone', label: 'Microphone' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Rooms' },
    { value: 'available', label: 'Available Only' },
    { value: 'occupied', label: 'Occupied Only' },
    { value: 'maintenance', label: 'Under Maintenance' }
  ];

  const savedViewOptions = [
    { value: 'default', label: 'Default View' },
    { value: 'available-large', label: 'Available Large Rooms' },
    { value: 'equipped-rooms', label: 'Fully Equipped Rooms' },
    { value: 'ground-floor', label: 'Ground Floor Only' },
    { value: 'executive-rooms', label: 'Executive Rooms' }
  ];

  const bulkActionOptions = [
    { value: 'book-recurring', label: 'Book Recurring Meeting' },
    { value: 'block-maintenance', label: 'Block for Maintenance' },
    { value: 'export-schedule', label: 'Export Schedule' }
  ];

  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchTerm(value);
    
    // Debounced search
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
      onFilterChange({
        search: value,
        capacity: capacityRange,
        equipment: selectedEquipment,
        status: selectedStatus
      });
    }, 300);
  };

  const handleCapacityChange = (e) => {
    const value = parseInt(e?.target?.value);
    const newRange = [capacityRange?.[0], value];
    setCapacityRange(newRange);
    onFilterChange({
      search: searchTerm,
      capacity: newRange,
      equipment: selectedEquipment,
      status: selectedStatus
    });
  };

  const handleEquipmentToggle = (equipment) => {
    const newSelected = selectedEquipment?.includes(equipment)
      ? selectedEquipment?.filter(eq => eq !== equipment)
      : [...selectedEquipment, equipment];
    
    setSelectedEquipment(newSelected);
    onFilterChange({
      search: searchTerm,
      capacity: capacityRange,
      equipment: newSelected,
      status: selectedStatus
    });
  };

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
    onFilterChange({
      search: searchTerm,
      capacity: capacityRange,
      equipment: selectedEquipment,
      status: status
    });
  };

  const handleSavedViewChange = (view) => {
    setSavedView(view);
    onSavedViewSelect(view);
  };

  const handleBulkAction = (action) => {
    onBulkAction(action);
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setCapacityRange([1, 50]);
    setSelectedEquipment([]);
    setSelectedStatus('all');
    setSavedView('default');
    onFilterChange({
      search: '',
      capacity: [1, 50],
      equipment: [],
      status: 'all'
    });
  };

  return (
    <div className="bg-card brutalist-border border-b-3 border-border">
      {/* Main Toolbar */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search rooms..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="pl-10 pr-4 py-2 w-64 bg-input text-foreground brutalist-border border-border focus:border-primary focus:outline-none brutalist-transition"
              />
            </div>

            {/* Saved Views */}
            <Select
              options={savedViewOptions}
              value={savedView}
              onChange={handleSavedViewChange}
              placeholder="Select view"
              className="w-48"
            />

            {/* Advanced Filters Toggle */}
            <Button
              variant={showAdvancedFilters ? 'default' : 'outline'}
              size="sm"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className="brutalist-border border-border"
            >
              <Icon name="Filter" size={16} className="mr-2" />
              Filters
              {(selectedEquipment?.length > 0 || selectedStatus !== 'all' || capacityRange?.[1] < 50) && (
                <span className="ml-2 w-2 h-2 bg-warning brutalist-border border-warning" />
              )}
            </Button>

            {/* Clear Filters */}
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="brutalist-border border-transparent hover:border-border"
            >
              <Icon name="X" size={16} className="mr-1" />
              Clear
            </Button>
          </div>

          {/* Bulk Actions */}
          {selectedRoomsCount > 0 && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">
                {selectedRoomsCount} room{selectedRoomsCount > 1 ? 's' : ''} selected
              </span>
              <Select
                options={bulkActionOptions}
                value=""
                onChange={handleBulkAction}
                placeholder="Bulk actions"
                className="w-48"
              />
            </div>
          )}
        </div>

        {/* Advanced Filters */}
        {showAdvancedFilters && (
          <div className="border-t-3 border-border pt-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Capacity Filter */}
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  Maximum Capacity: {capacityRange?.[1]} seats
                </label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={capacityRange?.[1]}
                  onChange={handleCapacityChange}
                  className="w-full h-2 bg-muted brutalist-border border-border appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>1</span>
                  <span>50</span>
                </div>
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  Room Status
                </label>
                <div className="space-y-2">
                  {statusOptions?.map((option) => (
                    <label key={option?.value} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        value={option?.value}
                        checked={selectedStatus === option?.value}
                        onChange={(e) => handleStatusChange(e?.target?.value)}
                        className="w-4 h-4 brutalist-border border-border"
                      />
                      <span className="text-sm text-card-foreground">{option?.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Equipment Filter */}
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">
                  Required Equipment
                </label>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {equipmentOptions?.map((option) => (
                    <label key={option?.value} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedEquipment?.includes(option?.value)}
                        onChange={() => handleEquipmentToggle(option?.value)}
                        className="w-4 h-4 brutalist-border border-border"
                      />
                      <span className="text-sm text-card-foreground">{option?.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Filters Summary */}
            {(selectedEquipment?.length > 0 || selectedStatus !== 'all' || capacityRange?.[1] < 50 || searchTerm) && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center space-x-2 flex-wrap">
                  <span className="text-sm font-medium text-card-foreground">Active filters:</span>
                  
                  {searchTerm && (
                    <span className="px-2 py-1 text-xs bg-primary text-primary-foreground brutalist-border border-primary">
                      Search: "{searchTerm}"
                    </span>
                  )}
                  
                  {capacityRange?.[1] < 50 && (
                    <span className="px-2 py-1 text-xs bg-primary text-primary-foreground brutalist-border border-primary">
                      Max capacity: {capacityRange?.[1]}
                    </span>
                  )}
                  
                  {selectedStatus !== 'all' && (
                    <span className="px-2 py-1 text-xs bg-primary text-primary-foreground brutalist-border border-primary">
                      Status: {statusOptions?.find(s => s?.value === selectedStatus)?.label}
                    </span>
                  )}
                  
                  {selectedEquipment?.map((eq) => (
                    <span key={eq} className="px-2 py-1 text-xs bg-primary text-primary-foreground brutalist-border border-primary">
                      {equipmentOptions?.find(e => e?.value === eq)?.label}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      {/* Quick Stats Bar */}
      <div className="px-4 py-2 bg-muted border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-6">
            <span className="text-muted-foreground">
              <strong className="text-card-foreground">16</strong> total rooms
            </span>
            <span className="text-muted-foreground">
              <strong className="text-success">11</strong> available
            </span>
            <span className="text-muted-foreground">
              <strong className="text-error">5</strong> occupied
            </span>
            <span className="text-muted-foreground">
              <strong className="text-warning">0</strong> maintenance
            </span>
          </div>
          
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <span>Last sync: 2 min ago</span>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success brutalist-border border-success" />
              <span>Live data</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterToolbar;