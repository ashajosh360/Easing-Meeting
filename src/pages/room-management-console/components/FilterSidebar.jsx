import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox, CheckboxGroup } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ filters, onFiltersChange, onSavePreset, savedPresets, onLoadPreset }) => {
  const [presetName, setPresetName] = useState('');
  const [showSavePreset, setShowSavePreset] = useState(false);

  const locationOptions = [
    { value: 'floor_1', label: 'Floor 1' },
    { value: 'floor_2', label: 'Floor 2' },
    { value: 'floor_3', label: 'Floor 3' },
    { value: 'basement', label: 'Basement' },
    { value: 'rooftop', label: 'Rooftop' }
  ];

  const equipmentOptions = [
    { value: 'projector', label: 'Projector' },
    { value: 'whiteboard', label: 'Whiteboard' },
    { value: 'tv', label: 'TV Display' },
    { value: 'conference_phone', label: 'Conference Phone' },
    { value: 'video_conference', label: 'Video Conference' },
    { value: 'microphone', label: 'Microphone' },
    { value: 'speakers', label: 'Speakers' },
    { value: 'flipchart', label: 'Flipchart' }
  ];

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'inactive', label: 'Inactive' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const handleClearFilters = () => {
    onFiltersChange({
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
  };

  const handleSavePreset = () => {
    if (presetName?.trim()) {
      onSavePreset(presetName?.trim(), filters);
      setPresetName('');
      setShowSavePreset(false);
    }
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters?.search) count++;
    if (filters?.locations?.length > 0) count++;
    if (filters?.equipment?.length > 0) count++;
    if (filters?.status?.length > 0) count++;
    if (filters?.capacityMin || filters?.capacityMax) count++;
    if (filters?.utilizationMin > 0 || filters?.utilizationMax < 100) count++;
    if (filters?.rateMin || filters?.rateMax) count++;
    return count;
  };

  return (
    <div className="w-80 bg-card brutalist-border border-r-3 border-border h-full overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b-3 border-border bg-muted">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-700 text-lg text-foreground">
            FILTERS
          </h3>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-1 bg-primary text-primary-foreground brutalist-border border-primary text-xs font-mono">
              {getActiveFilterCount()}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              iconName="X"
            >
              Clear
            </Button>
          </div>
        </div>

        {/* Search */}
        <Input
          type="search"
          placeholder="Search rooms..."
          value={filters?.search}
          onChange={(e) => handleFilterChange('search', e?.target?.value)}
          className="mb-4"
        />
      </div>
      {/* Filter Sections */}
      <div className="p-4 space-y-6">
        {/* Saved Presets */}
        <div>
          <h4 className="font-heading font-700 text-sm text-muted-foreground mb-3 uppercase tracking-wider">
            Saved Presets
          </h4>
          <div className="space-y-2">
            {savedPresets?.map((preset) => (
              <Button
                key={preset?.id}
                variant="outline"
                size="sm"
                onClick={() => onLoadPreset(preset)}
                className="w-full justify-start"
                iconName="Bookmark"
                iconPosition="left"
              >
                {preset?.name}
              </Button>
            ))}
            {!showSavePreset ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSavePreset(true)}
                className="w-full justify-start"
                iconName="Plus"
                iconPosition="left"
              >
                Save Current
              </Button>
            ) : (
              <div className="space-y-2">
                <Input
                  type="text"
                  placeholder="Preset name..."
                  value={presetName}
                  onChange={(e) => setPresetName(e?.target?.value)}
                />
                <div className="flex space-x-2">
                  <Button
                    variant="success"
                    size="sm"
                    onClick={handleSavePreset}
                    iconName="Check"
                  >
                    Save
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowSavePreset(false)}
                    iconName="X"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Location Filter */}
        <div>
          <h4 className="font-heading font-700 text-sm text-muted-foreground mb-3 uppercase tracking-wider">
            Location
          </h4>
          <Select
            options={locationOptions}
            value={filters?.locations}
            onChange={(value) => handleFilterChange('locations', value)}
            multiple
            searchable
            placeholder="Select locations..."
          />
        </div>

        {/* Equipment Filter */}
        <div>
          <h4 className="font-heading font-700 text-sm text-muted-foreground mb-3 uppercase tracking-wider">
            Equipment
          </h4>
          <Select
            options={equipmentOptions}
            value={filters?.equipment}
            onChange={(value) => handleFilterChange('equipment', value)}
            multiple
            searchable
            placeholder="Select equipment..."
          />
        </div>

        {/* Status Filter */}
        <div>
          <h4 className="font-heading font-700 text-sm text-muted-foreground mb-3 uppercase tracking-wider">
            Status
          </h4>
          <CheckboxGroup>
            {statusOptions?.map((option) => (
              <Checkbox
                key={option?.value}
                label={option?.label}
                checked={filters?.status?.includes(option?.value)}
                onChange={(e) => {
                  const newStatus = e?.target?.checked
                    ? [...(filters?.status || []), option?.value]
                    : (filters?.status || [])?.filter(s => s !== option?.value);
                  handleFilterChange('status', newStatus);
                }}
              />
            ))}
          </CheckboxGroup>
        </div>

        {/* Capacity Range */}
        <div>
          <h4 className="font-heading font-700 text-sm text-muted-foreground mb-3 uppercase tracking-wider">
            Capacity Range
          </h4>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={filters?.capacityMin}
              onChange={(e) => handleFilterChange('capacityMin', e?.target?.value)}
            />
            <Input
              type="number"
              placeholder="Max"
              value={filters?.capacityMax}
              onChange={(e) => handleFilterChange('capacityMax', e?.target?.value)}
            />
          </div>
        </div>

        {/* Utilization Range */}
        <div>
          <h4 className="font-heading font-700 text-sm text-muted-foreground mb-3 uppercase tracking-wider">
            Utilization Range
          </h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Min: {filters?.utilizationMin}%</span>
              <span className="text-sm text-muted-foreground">Max: {filters?.utilizationMax}%</span>
            </div>
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="100"
                value={filters?.utilizationMin}
                onChange={(e) => handleFilterChange('utilizationMin', parseInt(e?.target?.value))}
                className="w-full h-2 bg-muted brutalist-border border-border appearance-none slider"
              />
              <input
                type="range"
                min="0"
                max="100"
                value={filters?.utilizationMax}
                onChange={(e) => handleFilterChange('utilizationMax', parseInt(e?.target?.value))}
                className="w-full h-2 bg-muted brutalist-border border-border appearance-none slider"
              />
            </div>
          </div>
        </div>

        {/* Rate Range */}
        <div>
          <h4 className="font-heading font-700 text-sm text-muted-foreground mb-3 uppercase tracking-wider">
            Hourly Rate Range
          </h4>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Min $"
              value={filters?.rateMin}
              onChange={(e) => handleFilterChange('rateMin', e?.target?.value)}
            />
            <Input
              type="number"
              placeholder="Max $"
              value={filters?.rateMax}
              onChange={(e) => handleFilterChange('rateMax', e?.target?.value)}
            />
          </div>
        </div>
      </div>
      {/* Footer */}
      <div className="p-4 border-t-3 border-border bg-muted mt-auto">
        <div className="text-xs text-muted-foreground font-mono">
          LAST UPDATED: {new Date()?.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;