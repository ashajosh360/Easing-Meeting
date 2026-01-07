import React from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const CalendarHeader = ({
  currentDate,
  viewType,
  onViewChange,
  onDateChange,
  onTodayClick,
  selectedFilters,
  onFilterChange,
  onExport
}) => {
  const viewOptions = [
    { value: 'day', label: 'Day View' },
    { value: 'week', label: 'Week View' },
    { value: 'month', label: 'Month View' }
  ];

  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Sales' },
    { value: 'hr', label: 'Human Resources' },
    { value: 'finance', label: 'Finance' }
  ];

  const capacityOptions = [
    { value: 'all', label: 'All Capacities' },
    { value: '2-4', label: '2-4 People' },
    { value: '5-8', label: '5-8 People' },
    { value: '9-15', label: '9-15 People' },
    { value: '16+', label: '16+ People' }
  ];

  const equipmentOptions = [
    { value: 'all', label: 'All Equipment' },
    { value: 'projector', label: 'Projector' },
    { value: 'whiteboard', label: 'Whiteboard' },
    { value: 'video-conf', label: 'Video Conference' },
    { value: 'phone', label: 'Conference Phone' }
  ];

  const formatDateDisplay = () => {
    const options = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return currentDate?.toLocaleDateString('en-US', options);
  };

  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    
    switch (viewType) {
      case 'day':
        newDate?.setDate(newDate?.getDate() + (direction === 'next' ? 1 : -1));
        break;
      case 'week':
        newDate?.setDate(newDate?.getDate() + (direction === 'next' ? 7 : -7));
        break;
      case 'month':
        newDate?.setMonth(newDate?.getMonth() + (direction === 'next' ? 1 : -1));
        break;
    }
    
    onDateChange(newDate);
  };

  return (
    <div className="bg-card brutalist-border border-b-3 border-border p-4">
      {/* Top Row - Date Navigation and View Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4 space-y-4 lg:space-y-0">
        {/* Date Navigation */}
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigateDate('prev')}
            iconName="ChevronLeft"
            iconPosition="left"
            className="brutalist-border border-border hover:border-primary"
          >
            Previous
          </Button>
          
          <div className="flex items-center space-x-2">
            <div className="text-lg font-heading font-700 text-foreground">
              {formatDateDisplay()}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onTodayClick}
              className="text-sm font-mono text-muted-foreground hover:text-foreground"
            >
              TODAY
            </Button>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigateDate('next')}
            iconName="ChevronRight"
            iconPosition="right"
            className="brutalist-border border-border hover:border-primary"
          >
            Next
          </Button>
        </div>

        {/* View Controls */}
        <div className="flex items-center space-x-4">
          <Select
            options={viewOptions}
            value={viewType}
            onChange={onViewChange}
            className="w-32"
          />
          
          <Button
            variant="outline"
            size="sm"
            onClick={onExport}
            iconName="Download"
            iconPosition="left"
            className="brutalist-border border-border hover:border-success"
          >
            Export
          </Button>
        </div>
      </div>
      {/* Bottom Row - Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Select
          label="Department"
          options={departmentOptions}
          value={selectedFilters?.department}
          onChange={(value) => onFilterChange('department', value)}
          className="w-full"
        />
        
        <Select
          label="Capacity"
          options={capacityOptions}
          value={selectedFilters?.capacity}
          onChange={(value) => onFilterChange('capacity', value)}
          className="w-full"
        />
        
        <Select
          label="Equipment"
          options={equipmentOptions}
          value={selectedFilters?.equipment}
          onChange={(value) => onFilterChange('equipment', value)}
          className="w-full"
        />
        
        <div className="flex items-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFilterChange('reset')}
            iconName="X"
            iconPosition="left"
            className="w-full brutalist-border border-transparent hover:border-border"
          >
            Clear Filters
          </Button>
        </div>
      </div>
      {/* Active Filters Display */}
      {(selectedFilters?.department !== 'all' || 
        selectedFilters?.capacity !== 'all' || 
        selectedFilters?.equipment !== 'all') && (
        <div className="mt-4 pt-4 border-t-3 border-border">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-mono text-muted-foreground uppercase">
              Active Filters:
            </span>
            
            {selectedFilters?.department !== 'all' && (
              <div className="flex items-center space-x-1 bg-primary text-primary-foreground px-2 py-1 brutalist-border border-primary">
                <span className="text-xs font-mono uppercase">
                  {departmentOptions?.find(opt => opt?.value === selectedFilters?.department)?.label}
                </span>
                <button
                  onClick={() => onFilterChange('department', 'all')}
                  className="hover:bg-primary-foreground hover:text-primary"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            
            {selectedFilters?.capacity !== 'all' && (
              <div className="flex items-center space-x-1 bg-secondary text-secondary-foreground px-2 py-1 brutalist-border border-secondary">
                <span className="text-xs font-mono uppercase">
                  {capacityOptions?.find(opt => opt?.value === selectedFilters?.capacity)?.label}
                </span>
                <button
                  onClick={() => onFilterChange('capacity', 'all')}
                  className="hover:bg-secondary-foreground hover:text-secondary"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            
            {selectedFilters?.equipment !== 'all' && (
              <div className="flex items-center space-x-1 bg-accent text-accent-foreground px-2 py-1 brutalist-border border-accent">
                <span className="text-xs font-mono uppercase">
                  {equipmentOptions?.find(opt => opt?.value === selectedFilters?.equipment)?.label}
                </span>
                <button
                  onClick={() => onFilterChange('equipment', 'all')}
                  className="hover:bg-accent-foreground hover:text-accent"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarHeader;