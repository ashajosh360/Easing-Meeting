import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterPanel = ({ onFiltersChange, savedTemplates = [] }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: 'last_30_days',
    department: 'all',
    roomType: 'all',
    location: 'all',
    customStartDate: '',
    customEndDate: '',
    minCapacity: '',
    maxCapacity: '',
    includeWeekends: true,
    includeHolidays: false
  });

  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'last_7_days', label: 'Last 7 Days' },
    { value: 'last_30_days', label: 'Last 30 Days' },
    { value: 'last_90_days', label: 'Last 90 Days' },
    { value: 'this_month', label: 'This Month' },
    { value: 'last_month', label: 'Last Month' },
    { value: 'this_quarter', label: 'This Quarter' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Sales' },
    { value: 'hr', label: 'Human Resources' },
    { value: 'finance', label: 'Finance' },
    { value: 'operations', label: 'Operations' },
    { value: 'executive', label: 'Executive' }
  ];

  const roomTypeOptions = [
    { value: 'all', label: 'All Room Types' },
    { value: 'conference', label: 'Conference Rooms' },
    { value: 'meeting', label: 'Meeting Rooms' },
    { value: 'huddle', label: 'Huddle Spaces' },
    { value: 'boardroom', label: 'Boardrooms' },
    { value: 'training', label: 'Training Rooms' },
    { value: 'phone_booth', label: 'Phone Booths' }
  ];

  const locationOptions = [
    { value: 'all', label: 'All Locations' },
    { value: 'floor_1', label: 'Floor 1' },
    { value: 'floor_2', label: 'Floor 2' },
    { value: 'floor_3', label: 'Floor 3' },
    { value: 'floor_4', label: 'Floor 4' },
    { value: 'basement', label: 'Basement' },
    { value: 'building_a', label: 'Building A' },
    { value: 'building_b', label: 'Building B' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange && onFiltersChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      dateRange: 'last_30_days',
      department: 'all',
      roomType: 'all',
      location: 'all',
      customStartDate: '',
      customEndDate: '',
      minCapacity: '',
      maxCapacity: '',
      includeWeekends: true,
      includeHolidays: false
    };
    setFilters(resetFilters);
    onFiltersChange && onFiltersChange(resetFilters);
  };

  const handleSaveTemplate = () => {
    const templateName = prompt('Enter template name:');
    if (templateName) {
      // Mock save functionality
      console.log('Saving template:', templateName, filters);
      alert(`Template "${templateName}" saved successfully!`);
    }
  };

  const handleLoadTemplate = (template) => {
    setFilters(template?.filters);
    onFiltersChange && onFiltersChange(template?.filters);
  };

  return (
    <div className="bg-card brutalist-border border-border brutalist-shadow">
      <div className="p-4 border-b-3 border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Filter" size={20} className="text-foreground" />
            <h2 className="font-heading font-700 text-lg text-foreground">
              ANALYTICS FILTERS
            </h2>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              iconName="RotateCcw"
              iconPosition="left"
            >
              Reset
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleSaveTemplate}
              iconName="Save"
              iconPosition="left"
            >
              Save Template
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
              iconPosition="right"
            >
              {isExpanded ? 'Collapse' : 'Expand'}
            </Button>
          </div>
        </div>
      </div>
      <div className={`transition-all duration-300 ${isExpanded ? 'max-h-none' : 'max-h-32 overflow-hidden'}`}>
        <div className="p-6">
          {/* Quick Filters Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Select
              label="Date Range"
              options={dateRangeOptions}
              value={filters?.dateRange}
              onChange={(value) => handleFilterChange('dateRange', value)}
            />
            
            <Select
              label="Department"
              options={departmentOptions}
              value={filters?.department}
              onChange={(value) => handleFilterChange('department', value)}
            />
            
            <Select
              label="Room Type"
              options={roomTypeOptions}
              value={filters?.roomType}
              onChange={(value) => handleFilterChange('roomType', value)}
            />
            
            <Select
              label="Location"
              options={locationOptions}
              value={filters?.location}
              onChange={(value) => handleFilterChange('location', value)}
            />
          </div>

          {/* Advanced Filters */}
          {isExpanded && (
            <>
              {/* Custom Date Range */}
              {filters?.dateRange === 'custom' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <Input
                    label="Start Date"
                    type="date"
                    value={filters?.customStartDate}
                    onChange={(e) => handleFilterChange('customStartDate', e?.target?.value)}
                  />
                  
                  <Input
                    label="End Date"
                    type="date"
                    value={filters?.customEndDate}
                    onChange={(e) => handleFilterChange('customEndDate', e?.target?.value)}
                  />
                </div>
              )}

              {/* Capacity Range */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <Input
                  label="Minimum Capacity"
                  type="number"
                  placeholder="e.g., 4"
                  value={filters?.minCapacity}
                  onChange={(e) => handleFilterChange('minCapacity', e?.target?.value)}
                />
                
                <Input
                  label="Maximum Capacity"
                  type="number"
                  placeholder="e.g., 20"
                  value={filters?.maxCapacity}
                  onChange={(e) => handleFilterChange('maxCapacity', e?.target?.value)}
                />
              </div>

              {/* Additional Options */}
              <div className="flex flex-wrap gap-4 mb-6">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={filters?.includeWeekends}
                    onChange={(e) => handleFilterChange('includeWeekends', e?.target?.checked)}
                    className="w-4 h-4 brutalist-border border-border"
                  />
                  <span className="font-mono text-sm text-foreground">Include Weekends</span>
                </label>
                
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={filters?.includeHolidays}
                    onChange={(e) => handleFilterChange('includeHolidays', e?.target?.checked)}
                    className="w-4 h-4 brutalist-border border-border"
                  />
                  <span className="font-mono text-sm text-foreground">Include Holidays</span>
                </label>
              </div>

              {/* Saved Templates */}
              {savedTemplates?.length > 0 && (
                <div>
                  <h3 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider mb-3">
                    Saved Templates
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {savedTemplates?.map((template, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => handleLoadTemplate(template)}
                        iconName="FileText"
                        iconPosition="left"
                      >
                        {template?.name}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      {/* Active Filters Summary */}
      <div className="px-6 py-3 bg-muted border-t-3 border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="font-mono text-xs text-muted-foreground uppercase">
              Active Filters:
            </span>
            <div className="flex flex-wrap gap-2">
              {Object.entries(filters)?.map(([key, value]) => {
                if (!value || value === 'all' || value === '' || 
                    (typeof value === 'boolean' && !value)) return null;
                
                return (
                  <span
                    key={key}
                    className="px-2 py-1 bg-primary text-primary-foreground brutalist-border border-primary font-mono text-xs"
                  >
                    {key}: {typeof value === 'boolean' ? 'Yes' : value}
                  </span>
                );
              })}
            </div>
          </div>
          
          <div className="font-mono text-xs text-muted-foreground">
            Last Updated: {new Date()?.toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;