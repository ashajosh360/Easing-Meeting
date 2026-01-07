import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const EquipmentInventory = ({ userRole }) => {
  const [selectedEquipment, setSelectedEquipment] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [filterStatus, setFilterStatus] = useState('all');

  const equipment = [
    {
      id: 'eq001',
      name: 'Epson PowerLite Pro G7905U',
      type: 'projector',
      status: 'active',
      location: 'Conference Room A',
      lastMaintenance: '2025-01-01',
      nextMaintenance: '2025-04-01',
      condition: 'excellent',
      serialNumber: 'EP7905U-001',
      purchaseDate: '2024-03-15',
      warrantyExpiry: '2027-03-15',
      cost: 2500
    },
    {
      id: 'eq002',
      name: 'Samsung 75" QLED Display',
      type: 'tv',
      status: 'active',
      location: 'Meeting Room B',
      lastMaintenance: '2024-12-15',
      nextMaintenance: '2025-06-15',
      condition: 'good',
      serialNumber: 'SM75Q-002',
      purchaseDate: '2024-01-20',
      warrantyExpiry: '2026-01-20',
      cost: 1800
    },
    {
      id: 'eq003',
      name: 'Polycom Trio 8800',
      type: 'conference_phone',
      status: 'maintenance',
      location: 'Executive Boardroom',
      lastMaintenance: '2025-01-05',
      nextMaintenance: '2025-02-05',
      condition: 'fair',
      serialNumber: 'PC8800-003',
      purchaseDate: '2023-08-10',
      warrantyExpiry: '2025-08-10',
      cost: 1200
    },
    {
      id: 'eq004',
      name: 'Logitech Rally Camera',
      type: 'video_conference',
      status: 'active',
      location: 'Training Room C',
      lastMaintenance: '2024-11-20',
      nextMaintenance: '2025-05-20',
      condition: 'excellent',
      serialNumber: 'LG-RALLY-004',
      purchaseDate: '2024-02-28',
      warrantyExpiry: '2026-02-28',
      cost: 1500
    },
    {
      id: 'eq005',
      name: 'Shure MXA310 Microphone',
      type: 'microphone',
      status: 'inactive',
      location: 'Storage',
      lastMaintenance: '2024-09-10',
      nextMaintenance: '2025-03-10',
      condition: 'poor',
      serialNumber: 'SH-MXA310-005',
      purchaseDate: '2023-05-15',
      warrantyExpiry: '2025-05-15',
      cost: 800
    },
    {
      id: 'eq006',
      name: 'Bose Professional Speakers',
      type: 'speakers',
      status: 'active',
      location: 'Auditorium',
      lastMaintenance: '2024-12-01',
      nextMaintenance: '2025-06-01',
      condition: 'good',
      serialNumber: 'BS-PRO-006',
      purchaseDate: '2023-11-30',
      warrantyExpiry: '2025-11-30',
      cost: 2200
    }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'inactive', label: 'Inactive' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'projector', label: 'Projector' },
    { value: 'tv', label: 'TV Display' },
    { value: 'conference_phone', label: 'Conference Phone' },
    { value: 'video_conference', label: 'Video Conference' },
    { value: 'microphone', label: 'Microphone' },
    { value: 'speakers', label: 'Speakers' }
  ];

  const filteredEquipment = equipment?.filter(eq => 
    filterStatus === 'all' || eq?.status === filterStatus
  );

  const sortedEquipment = [...filteredEquipment]?.sort((a, b) => {
    if (a?.[sortConfig?.key] < b?.[sortConfig?.key]) {
      return sortConfig?.direction === 'asc' ? -1 : 1;
    }
    if (a?.[sortConfig?.key] > b?.[sortConfig?.key]) {
      return sortConfig?.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedEquipment(sortedEquipment?.map(eq => eq?.id));
    } else {
      setSelectedEquipment([]);
    }
  };

  const handleSelectEquipment = (id, checked) => {
    if (checked) {
      setSelectedEquipment([...selectedEquipment, id]);
    } else {
      setSelectedEquipment(selectedEquipment?.filter(eqId => eqId !== id));
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'maintenance': return 'text-warning';
      case 'inactive': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getConditionColor = (condition) => {
    switch (condition) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-primary';
      case 'fair': return 'text-warning';
      case 'poor': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getMaintenanceStatus = (nextMaintenance) => {
    const next = new Date(nextMaintenance);
    const now = new Date();
    const diffDays = Math.ceil((next - now) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { status: 'overdue', color: 'text-error' };
    if (diffDays <= 7) return { status: 'due soon', color: 'text-warning' };
    return { status: 'scheduled', color: 'text-success' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-700 text-2xl text-foreground">
            EQUIPMENT INVENTORY
          </h2>
          <p className="text-muted-foreground mt-1">
            Manage equipment assets, maintenance schedules, and availability
          </p>
        </div>
        {userRole === 'admin' && (
          <div className="flex items-center space-x-2">
            <Button variant="outline" iconName="Download" iconPosition="left">
              Export
            </Button>
            <Button variant="default" iconName="Plus" iconPosition="left">
              Add Equipment
            </Button>
          </div>
        )}
      </div>
      {/* Filters */}
      <div className="flex items-center space-x-4 p-4 bg-muted brutalist-border border-border">
        <Select
          options={statusOptions}
          value={filterStatus}
          onChange={setFilterStatus}
          className="w-48"
        />
        <Input
          type="search"
          placeholder="Search equipment..."
          className="flex-1"
        />
        <Button variant="ghost" iconName="Filter">
          More Filters
        </Button>
      </div>
      {/* Bulk Actions */}
      {selectedEquipment?.length > 0 && userRole === 'admin' && (
        <div className="p-4 bg-primary/10 border-3 border-primary">
          <div className="flex items-center justify-between">
            <span className="font-heading font-700 text-sm">
              {selectedEquipment?.length} EQUIPMENT SELECTED
            </span>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" iconName="Wrench" iconPosition="left">
                Schedule Maintenance
              </Button>
              <Button variant="outline" size="sm" iconName="MapPin" iconPosition="left">
                Update Location
              </Button>
              <Button variant="destructive" size="sm" iconName="Trash2" iconPosition="left">
                Remove
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Equipment Grid */}
      <div className="bg-card brutalist-border border-border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="w-12 p-4 border-b-3 border-border">
                  <Checkbox
                    checked={selectedEquipment?.length === sortedEquipment?.length}
                    indeterminate={selectedEquipment?.length > 0 && selectedEquipment?.length < sortedEquipment?.length}
                    onChange={(e) => handleSelectAll(e?.target?.checked)}
                    disabled={userRole !== 'admin'}
                  />
                </th>
                {[
                  { key: 'name', label: 'EQUIPMENT' },
                  { key: 'type', label: 'TYPE' },
                  { key: 'status', label: 'STATUS' },
                  { key: 'location', label: 'LOCATION' },
                  { key: 'condition', label: 'CONDITION' },
                  { key: 'nextMaintenance', label: 'NEXT MAINTENANCE' },
                  { key: 'cost', label: 'VALUE' },
                  { key: 'actions', label: 'ACTIONS' }
                ]?.map((column) => (
                  <th
                    key={column?.key}
                    className="p-4 text-left border-b-3 border-border"
                  >
                    {column?.key !== 'actions' ? (
                      <button
                        onClick={() => handleSort(column?.key)}
                        className="flex items-center space-x-2 font-heading font-700 text-sm text-muted-foreground hover:text-foreground brutalist-transition"
                      >
                        <span>{column?.label}</span>
                        {sortConfig?.key === column?.key && (
                          <Icon
                            name={sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'}
                            size={16}
                          />
                        )}
                      </button>
                    ) : (
                      <span className="font-heading font-700 text-sm text-muted-foreground">
                        {column?.label}
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedEquipment?.map((eq, index) => {
                const maintenanceStatus = getMaintenanceStatus(eq?.nextMaintenance);
                
                return (
                  <tr
                    key={eq?.id}
                    className={`${
                      index % 2 === 0 ? 'bg-background' : 'bg-muted/50'
                    } hover:bg-muted brutalist-transition`}
                  >
                    <td className="p-4 border-b border-border">
                      <Checkbox
                        checked={selectedEquipment?.includes(eq?.id)}
                        onChange={(e) => handleSelectEquipment(eq?.id, e?.target?.checked)}
                        disabled={userRole !== 'admin'}
                      />
                    </td>
                    <td className="p-4 border-b border-border">
                      <div>
                        <div className="font-medium text-foreground">{eq?.name}</div>
                        <div className="text-xs text-muted-foreground font-mono">
                          S/N: {eq?.serialNumber}
                        </div>
                      </div>
                    </td>
                    <td className="p-4 border-b border-border">
                      <span className="px-2 py-1 text-xs bg-secondary text-secondary-foreground brutalist-border border-secondary">
                        {eq?.type?.replace('_', ' ')?.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 border-b border-border">
                      <span className={`font-mono text-sm font-700 ${getStatusColor(eq?.status)}`}>
                        {eq?.status?.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 border-b border-border">
                      <span className="text-sm text-foreground">{eq?.location}</span>
                    </td>
                    <td className="p-4 border-b border-border">
                      <span className={`font-mono text-sm font-700 ${getConditionColor(eq?.condition)}`}>
                        {eq?.condition?.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 border-b border-border">
                      <div>
                        <div className="text-sm text-foreground">
                          {new Date(eq.nextMaintenance)?.toLocaleDateString()}
                        </div>
                        <div className={`text-xs font-mono ${maintenanceStatus?.color}`}>
                          {maintenanceStatus?.status?.toUpperCase()}
                        </div>
                      </div>
                    </td>
                    <td className="p-4 border-b border-border">
                      <span className="font-mono text-sm text-foreground">
                        ${eq?.cost?.toLocaleString()}
                      </span>
                    </td>
                    <td className="p-4 border-b border-border">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Eye"
                          iconPosition="left"
                        >
                          View
                        </Button>
                        {userRole === 'admin' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            iconName="Edit"
                            iconPosition="left"
                          >
                            Edit
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary Stats */}
        <div className="p-4 border-t-3 border-border bg-muted">
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-mono font-700 text-foreground">
                {equipment?.length}
              </div>
              <div className="text-xs text-muted-foreground">TOTAL EQUIPMENT</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-mono font-700 text-success">
                {equipment?.filter(eq => eq?.status === 'active')?.length}
              </div>
              <div className="text-xs text-muted-foreground">ACTIVE</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-mono font-700 text-warning">
                {equipment?.filter(eq => eq?.status === 'maintenance')?.length}
              </div>
              <div className="text-xs text-muted-foreground">MAINTENANCE</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-mono font-700 text-foreground">
                ${equipment?.reduce((sum, eq) => sum + eq?.cost, 0)?.toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground">TOTAL VALUE</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EquipmentInventory;