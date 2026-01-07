import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const HorizontalFilterToolbar = ({ filters, onFiltersChange, onSavePreset, savedPresets, onLoadPreset }) => {
  const [presetName, setPresetName] = useState('');
  const [showSavePreset, setShowSavePreset] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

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
    <div className="bg-card brutalist-border border-b-3 border-border">
      {/* Main Filter Row */}
      <div className="p-4">
        <div className="flex items-center gap-4 flex-wrap">
          {/* Filters Header */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <h3 className="font-heading font-700 text-sm text-foreground">
              FILTERS
            </h3>
            <span className="px-2 py-1 bg-primary text-primary-foreground brutalist-border border-primary text-xs font-mono">
              {getActiveFilterCount()}
            </span>
          </div>

          {/* Search */}
          <div className="flex-shrink-0 w-64">
            <Input
              type="search"
              placeholder="Search rooms..."
              value={filters?.search}
              onChange={(e) => handleFilterChange('search', e?.target?.value)}
              size="sm"
            />
          </div>

          {/* Saved Presets Dropdown */}
          <div className="flex-shrink-0">
            <Select
              options={savedPresets?.map(preset => ({
                value: preset?.id,
                label: preset?.name
              }))}
              value=""
              onChange={(value) => {
                const preset = savedPresets?.find(p => p?.id === value);
                if (preset) onLoadPreset(preset);
              }}
              placeholder="SAVED PRESETS"
              className="min-w-[140px]"
              size="sm"
            />
          </div>

          {/* Location Filter */}
          <div className="flex-shrink-0">
            <Select
              options={locationOptions}
              value={filters?.locations}
              onChange={(value) => handleFilterChange('locations', value)}
              multiple
              searchable
              placeholder="LOCATION"
              className="min-w-[120px]"
              size="sm"
            />
          </div>

          {/* Equipment Filter */}
          <div className="flex-shrink-0">
            <Select
              options={equipmentOptions}
              value={filters?.equipment}
              onChange={(value) => handleFilterChange('equipment', value)}
              multiple
              searchable
              placeholder="EQUIPMENT"
              className="min-w-[120px]"
              size="sm"
            />
          </div>

          {/* Status Filter */}
          <div className="flex-shrink-0">
            <Select
              options={statusOptions}
              value={filters?.status}
              onChange={(value) => handleFilterChange('status', value)}
              multiple
              placeholder="STATUS"
              className="min-w-[100px]"
              size="sm"
            />
          </div>

          {/* Capacity Range */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">CAPACITY:</span>
            <Input
              type="number"
              placeholder="Min"
              value={filters?.capacityMin}
              onChange={(e) => handleFilterChange('capacityMin', e?.target?.value)}
              className="w-16"
              size="sm"
            />
            <span className="text-muted-foreground">-</span>
            <Input
              type="number"
              placeholder="Max"
              value={filters?.capacityMax}
              onChange={(e) => handleFilterChange('capacityMax', e?.target?.value)}
              className="w-16"
              size="sm"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 ml-auto flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              iconName={showAdvancedFilters ? 'ChevronUp' : 'ChevronDown'}
              iconPosition="right"
            >
              Advanced
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              iconName="X"
            >
              Clear
            </Button>
            {!showSavePreset ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSavePreset(true)}
                iconName="Bookmark"
                iconPosition="left"
              >
                Save
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <Input
                  type="text"
                  placeholder="Preset name..."
                  value={presetName}
                  onChange={(e) => setPresetName(e?.target?.value)}
                  className="w-32"
                  size="sm"
                />
                <Button
                  variant="success"
                  size="sm"
                  onClick={handleSavePreset}
                  iconName="Check"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSavePreset(false)}
                  iconName="X"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Advanced Filters Panel */}
      {showAdvancedFilters && (
        <div className="border-t-3 border-border bg-muted p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Utilization Range */}
            <div>
              <h4 className="font-heading font-700 text-xs text-muted-foreground mb-3 uppercase tracking-wider">
                Utilization Range
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Min: {filters?.utilizationMin}%</span>
                  <span className="text-xs text-muted-foreground">Max: {filters?.utilizationMax}%</span>
                </div>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={filters?.utilizationMin}
                    onChange={(e) => handleFilterChange('utilizationMin', parseInt(e?.target?.value))}
                    className="w-full h-2 bg-background brutalist-border border-border appearance-none slider"
                  />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={filters?.utilizationMax}
                    onChange={(e) => handleFilterChange('utilizationMax', parseInt(e?.target?.value))}
                    className="w-full h-2 bg-background brutalist-border border-border appearance-none slider"
                  />
                </div>
              </div>
            </div>

            {/* Rate Range */}
            <div>
              <h4 className="font-heading font-700 text-xs text-muted-foreground mb-3 uppercase tracking-wider">
                Hourly Rate Range
              </h4>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  placeholder="Min $"
                  value={filters?.rateMin}
                  onChange={(e) => handleFilterChange('rateMin', e?.target?.value)}
                  size="sm"
                />
                <span className="text-muted-foreground">-</span>
                <Input
                  type="number"
                  placeholder="Max $"
                  value={filters?.rateMax}
                  onChange={(e) => handleFilterChange('rateMax', e?.target?.value)}
                  size="sm"
                />
              </div>
            </div>

            {/* Quick Status Checkboxes */}
            <div>
              <h4 className="font-heading font-700 text-xs text-muted-foreground mb-3 uppercase tracking-wider">
                Quick Status Filter
              </h4>
              <div className="flex flex-wrap gap-3">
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
                    size="sm"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HorizontalFilterToolbar;