import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LocationFilter = ({ onLocationChange, selectedLocation }) => {
  const [expandedNodes, setExpandedNodes] = useState(new Set(['building-1', 'building-2']));
  const [filterText, setFilterText] = useState('');

  const locationData = [
    {
      id: 'building-1',
      name: 'Main Building',
      type: 'building',
      capacity: 450,
      available: 320,
      children: [
        {
          id: 'floor-1-1',
          name: 'Ground Floor',
          type: 'floor',
          capacity: 120,
          available: 85,
          children: [
            { id: 'room-101', name: 'Conference Room A', type: 'room', capacity: 12, available: 1, equipment: ['projector', 'whiteboard'] },
            { id: 'room-102', name: 'Meeting Room B', type: 'room', capacity: 8, available: 1, equipment: ['tv', 'phone'] },
            { id: 'room-103', name: 'Board Room', type: 'room', capacity: 20, available: 0, equipment: ['projector', 'tv', 'phone'] },
            { id: 'room-104', name: 'Training Room', type: 'room', capacity: 30, available: 1, equipment: ['projector', 'whiteboard', 'microphone'] }
          ]
        },
        {
          id: 'floor-1-2',
          name: 'First Floor',
          type: 'floor',
          capacity: 180,
          available: 125,
          children: [
            { id: 'room-201', name: 'Executive Suite', type: 'room', capacity: 15, available: 0, equipment: ['projector', 'tv', 'phone', 'coffee'] },
            { id: 'room-202', name: 'Team Room Alpha', type: 'room', capacity: 10, available: 1, equipment: ['tv', 'whiteboard'] },
            { id: 'room-203', name: 'Team Room Beta', type: 'room', capacity: 10, available: 1, equipment: ['tv', 'whiteboard'] },
            { id: 'room-204', name: 'Innovation Lab', type: 'room', capacity: 25, available: 1, equipment: ['projector', 'whiteboard', 'flipchart'] }
          ]
        }
      ]
    },
    {
      id: 'building-2',
      name: 'Annex Building',
      type: 'building',
      capacity: 280,
      available: 195,
      children: [
        {
          id: 'floor-2-1',
          name: 'Ground Floor',
          type: 'floor',
          capacity: 140,
          available: 98,
          children: [
            { id: 'room-301', name: 'Creative Studio', type: 'room', capacity: 16, available: 1, equipment: ['projector', 'whiteboard', 'flipchart'] },
            { id: 'room-302', name: 'Focus Room 1', type: 'room', capacity: 4, available: 1, equipment: ['tv'] },
            { id: 'room-303', name: 'Focus Room 2', type: 'room', capacity: 4, available: 0, equipment: ['tv'] },
            { id: 'room-304', name: 'Collaboration Hub', type: 'room', capacity: 18, available: 1, equipment: ['projector', 'tv', 'whiteboard'] }
          ]
        }
      ]
    }
  ];

  const toggleNode = (nodeId) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded?.has(nodeId)) {
      newExpanded?.delete(nodeId);
    } else {
      newExpanded?.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const handleLocationSelect = (location) => {
    onLocationChange(location);
  };

  const getFilteredData = (data, searchText) => {
    if (!searchText) return data;
    
    return data?.filter(item => {
      const matchesName = item?.name?.toLowerCase()?.includes(searchText?.toLowerCase());
      const hasMatchingChildren = item?.children && 
        getFilteredData(item?.children, searchText)?.length > 0;
      return matchesName || hasMatchingChildren;
    })?.map(item => ({
      ...item,
      children: item?.children ? getFilteredData(item?.children, searchText) : undefined
    }));
  };

  const renderLocationNode = (node, level = 0) => {
    const isExpanded = expandedNodes?.has(node?.id);
    const isSelected = selectedLocation?.id === node?.id;
    const hasChildren = node?.children && node?.children?.length > 0;
    
    const getNodeIcon = () => {
      switch (node?.type) {
        case 'building': return 'Building';
        case 'floor': return 'Layers';
        case 'room': return 'DoorOpen';
        default: return 'MapPin';
      }
    };

    const getAvailabilityColor = () => {
      if (node?.type === 'room') {
        return node?.available > 0 ? 'text-success' : 'text-error';
      }
      const ratio = node?.available / node?.capacity;
      if (ratio > 0.7) return 'text-success';
      if (ratio > 0.3) return 'text-warning';
      return 'text-error';
    };

    return (
      <div key={node?.id} className="select-none">
        <div
          className={`flex items-center py-2 px-2 cursor-pointer brutalist-transition hover:bg-muted group ${
            isSelected ? 'bg-primary text-primary-foreground brutalist-border border-primary' : 'brutalist-border border-transparent'
          }`}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
          onClick={() => handleLocationSelect(node)}
        >
          {hasChildren && (
            <Button
              variant="ghost"
              size="icon"
              className="w-4 h-4 mr-1 brutalist-border border-transparent hover:border-border"
              onClick={(e) => {
                e?.stopPropagation();
                toggleNode(node?.id);
              }}
            >
              <Icon name={isExpanded ? 'ChevronDown' : 'ChevronRight'} size={12} />
            </Button>
          )}
          
          {!hasChildren && <div className="w-5 mr-1" />}
          
          <Icon name={getNodeIcon()} size={16} className="mr-2 flex-shrink-0" />
          
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">{node?.name}</div>
            {node?.type !== 'room' && (
              <div className="text-xs opacity-75">
                {node?.available}/{node?.capacity} available
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2 ml-2">
            {node?.type === 'room' && (
              <>
                <div className={`text-xs font-mono ${getAvailabilityColor()}`}>
                  {node?.available > 0 ? 'OPEN' : 'BUSY'}
                </div>
                {node?.equipment && node?.equipment?.length > 0 && (
                  <div className="flex space-x-1">
                    {node?.equipment?.slice(0, 2)?.map((eq, idx) => (
                      <div key={idx} className="w-2 h-2 bg-muted-foreground" />
                    ))}
                    {node?.equipment?.length > 2 && (
                      <span className="text-xs text-muted-foreground">+{node?.equipment?.length - 2}</span>
                    )}
                  </div>
                )}
              </>
            )}
            
            {node?.type !== 'room' && (
              <div className={`w-3 h-3 brutalist-border ${getAvailabilityColor()?.replace('text-', 'border-')} ${getAvailabilityColor()?.replace('text-', 'bg-')}`} />
            )}
          </div>
        </div>
        {hasChildren && isExpanded && (
          <div>
            {node?.children?.map(child => renderLocationNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const filteredData = getFilteredData(locationData, filterText);

  return (
    <div className="h-full flex flex-col bg-card brutalist-border border-r-3 border-border">
      {/* Header */}
      <div className="p-4 border-b-3 border-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-heading font-700 text-lg text-card-foreground">LOCATIONS</h2>
          <Button
            variant="ghost"
            size="icon"
            className="brutalist-border border-transparent hover:border-border"
            onClick={() => setExpandedNodes(new Set())}
            title="Collapse All"
          >
            <Icon name="Minimize2" size={16} />
          </Button>
        </div>
        
        {/* Search Filter */}
        <div className="relative">
          <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Filter locations..."
            value={filterText}
            onChange={(e) => setFilterText(e?.target?.value)}
            className="w-full pl-10 pr-4 py-2 bg-input text-foreground brutalist-border border-border focus:border-primary focus:outline-none brutalist-transition text-sm"
          />
        </div>
      </div>
      {/* Location Tree */}
      <div className="flex-1 overflow-y-auto">
        {filteredData?.length > 0 ? (
          <div className="py-2">
            {filteredData?.map(node => renderLocationNode(node))}
          </div>
        ) : (
          <div className="p-4 text-center text-muted-foreground">
            <Icon name="Search" size={24} className="mx-auto mb-2 opacity-50" />
            <div className="text-sm">No locations found</div>
          </div>
        )}
      </div>
      {/* Quick Stats */}
      <div className="border-t-3 border-border p-4">
        <div className="text-xs font-heading font-700 text-muted-foreground uppercase tracking-wider mb-2">
          SYSTEM STATUS
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-card-foreground">Total Rooms</span>
            <span className="text-sm font-mono text-card-foreground">16</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-card-foreground">Available Now</span>
            <span className="text-sm font-mono text-success">11</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-card-foreground">In Use</span>
            <span className="text-sm font-mono text-error">5</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationFilter;