import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const UserFilters = ({ onFilterChange, onSavePreset, savedPresets = [] }) => {
  const [filters, setFilters] = useState({
    search: '',
    department: '',
    role: '',
    status: '',
    lastLoginDays: '',
    bookingActivity: ''
  });
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [presetName, setPresetName] = useState('');
  const [showSavePreset, setShowSavePreset] = useState(false);

  const departmentOptions = [
    { value: '', label: 'All Departments' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Sales' },
    { value: 'hr', label: 'Human Resources' },
    { value: 'finance', label: 'Finance' },
    { value: 'operations', label: 'Operations' }
  ];

  const roleOptions = [
    { value: '', label: 'All Roles' },
    { value: 'employee', label: 'Employee' },
    { value: 'manager', label: 'Manager' },
    { value: 'admin', label: 'Administrator' }
  ];

  const statusOptions = [
    { value: '', label: 'All Statuses' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' }
  ];

  const lastLoginOptions = [
    { value: '', label: 'Any Time' },
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 90 days' },
    { value: '365', label: 'Last year' }
  ];

  const bookingActivityOptions = [
    { value: '', label: 'Any Activity' },
    { value: 'high', label: 'High (80%+ quota)' },
    { value: 'medium', label: 'Medium (50-80% quota)' },
    { value: 'low', label: 'Low (&lt;50% quota)' },
    { value: 'none', label: 'No bookings' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      search: '',
      department: '',
      role: '',
      status: '',
      lastLoginDays: '',
      bookingActivity: ''
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const handleSavePreset = () => {
    if (presetName?.trim()) {
      onSavePreset(presetName?.trim(), filters);
      setPresetName('');
      setShowSavePreset(false);
    }
  };

  const handleLoadPreset = (preset) => {
    setFilters(preset?.filters);
    onFilterChange(preset?.filters);
  };

  const hasActiveFilters = Object.values(filters)?.some(value => value !== '');

  return (
    <div className="bg-card brutalist-border border-border">
      {/* Basic Filters */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-700 text-lg text-card-foreground">
            USER FILTERS
          </h3>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAdvanced(!showAdvanced)}
              iconName={showAdvanced ? 'ChevronUp' : 'ChevronDown'}
              iconSize={14}
            >
              Advanced
            </Button>
            {hasActiveFilters && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearFilters}
                iconName="X"
                iconSize={14}
              >
                Clear All
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Input
            placeholder="Search users..."
            value={filters?.search}
            onChange={(e) => handleFilterChange('search', e?.target?.value)}
            className="col-span-1 md:col-span-2"
          />
          
          <Select
            placeholder="Department"
            options={departmentOptions}
            value={filters?.department}
            onChange={(value) => handleFilterChange('department', value)}
          />
          
          <Select
            placeholder="Role"
            options={roleOptions}
            value={filters?.role}
            onChange={(value) => handleFilterChange('role', value)}
          />
        </div>
      </div>
      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="p-4 bg-muted border-b border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <Select
              label="Status"
              options={statusOptions}
              value={filters?.status}
              onChange={(value) => handleFilterChange('status', value)}
            />
            
            <Select
              label="Last Login"
              options={lastLoginOptions}
              value={filters?.lastLoginDays}
              onChange={(value) => handleFilterChange('lastLoginDays', value)}
            />
            
            <Select
              label="Booking Activity"
              options={bookingActivityOptions}
              value={filters?.bookingActivity}
              onChange={(value) => handleFilterChange('bookingActivity', value)}
            />
          </div>

          {/* Save Filter Preset */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {showSavePreset ? (
                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Preset name..."
                    value={presetName}
                    onChange={(e) => setPresetName(e?.target?.value)}
                    className="w-48"
                  />
                  <Button
                    variant="default"
                    size="sm"
                    onClick={handleSavePreset}
                    disabled={!presetName?.trim()}
                    iconName="Save"
                    iconSize={14}
                  >
                    Save
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setShowSavePreset(false);
                      setPresetName('');
                    }}
                    iconName="X"
                    iconSize={14}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSavePreset(true)}
                  disabled={!hasActiveFilters}
                  iconName="Bookmark"
                  iconSize={14}
                >
                  Save Preset
                </Button>
              )}
            </div>

            {/* Saved Presets */}
            {savedPresets?.length > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-sm font-mono text-muted-foreground">PRESETS:</span>
                {savedPresets?.map((preset) => (
                  <Button
                    key={preset?.id}
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLoadPreset(preset)}
                    className="text-xs"
                  >
                    {preset?.name}
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="p-4 bg-primary/5">
          <div className="flex items-center space-x-4">
            <Icon name="Filter" size={16} className="text-primary" />
            <span className="text-sm font-mono text-primary">ACTIVE FILTERS:</span>
            <div className="flex flex-wrap gap-2">
              {filters?.search && (
                <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-mono brutalist-border border-primary">
                  SEARCH: {filters?.search}
                </span>
              )}
              {filters?.department && (
                <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-mono brutalist-border border-primary">
                  DEPT: {filters?.department?.toUpperCase()}
                </span>
              )}
              {filters?.role && (
                <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-mono brutalist-border border-primary">
                  ROLE: {filters?.role?.toUpperCase()}
                </span>
              )}
              {filters?.status && (
                <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-mono brutalist-border border-primary">
                  STATUS: {filters?.status?.toUpperCase()}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserFilters;