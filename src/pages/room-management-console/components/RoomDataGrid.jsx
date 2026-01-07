import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const RoomDataGrid = ({ 
  rooms, 
  onRoomUpdate, 
  onBulkUpdate, 
  selectedRooms, 
  onRoomSelect,
  onRoomSelectAll,
  userRole 
}) => {
  const [editingRoom, setEditingRoom] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [editValues, setEditValues] = useState({});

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

  const sortedRooms = useMemo(() => {
    const sortableRooms = [...rooms];
    if (sortConfig?.key) {
      sortableRooms?.sort((a, b) => {
        if (a?.[sortConfig?.key] < b?.[sortConfig?.key]) {
          return sortConfig?.direction === 'asc' ? -1 : 1;
        }
        if (a?.[sortConfig?.key] > b?.[sortConfig?.key]) {
          return sortConfig?.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableRooms;
  }, [rooms, sortConfig]);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleEdit = (room) => {
    setEditingRoom(room?.id);
    setEditValues({
      name: room?.name,
      capacity: room?.capacity,
      location: room?.location,
      equipment: room?.equipment,
      status: room?.status,
      hourlyRate: room?.hourlyRate
    });
  };

  const handleSave = () => {
    if (editingRoom && userRole === 'admin') {
      onRoomUpdate(editingRoom, editValues);
      setEditingRoom(null);
      setEditValues({});
    }
  };

  const handleCancel = () => {
    setEditingRoom(null);
    setEditValues({});
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'maintenance': return 'text-warning';
      case 'inactive': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getUtilizationColor = (utilization) => {
    if (utilization >= 80) return 'text-error';
    if (utilization >= 60) return 'text-warning';
    return 'text-success';
  };

  return (
    <div className="bg-card brutalist-border border-border">
      {/* Bulk Actions Toolbar */}
      {selectedRooms?.length > 0 && userRole === 'admin' && (
        <div className="p-4 bg-muted border-b-3 border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="font-heading font-700 text-sm">
                {selectedRooms?.length} ROOMS SELECTED
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBulkUpdate('maintenance')}
                iconName="Wrench"
                iconPosition="left"
              >
                Set Maintenance
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBulkUpdate('active')}
                iconName="CheckCircle"
                iconPosition="left"
              >
                Activate
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => onBulkUpdate('inactive')}
                iconName="XCircle"
                iconPosition="left"
              >
                Deactivate
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Data Grid */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="w-12 p-4 border-b-3 border-border">
                <Checkbox
                  checked={selectedRooms?.length === rooms?.length}
                  indeterminate={selectedRooms?.length > 0 && selectedRooms?.length < rooms?.length}
                  onChange={onRoomSelectAll}
                  disabled={userRole !== 'admin'}
                />
              </th>
              {[
                { key: 'name', label: 'ROOM NAME' },
                { key: 'location', label: 'LOCATION' },
                { key: 'capacity', label: 'CAPACITY' },
                { key: 'equipment', label: 'EQUIPMENT' },
                { key: 'status', label: 'STATUS' },
                { key: 'utilization', label: 'UTILIZATION' },
                { key: 'hourlyRate', label: 'RATE/HR' },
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
            {sortedRooms?.map((room, index) => (
              <tr
                key={room?.id}
                className={`${
                  index % 2 === 0 ? 'bg-background' : 'bg-muted/50'
                } hover:bg-muted brutalist-transition`}
              >
                <td className="p-4 border-b border-border">
                  <Checkbox
                    checked={selectedRooms?.includes(room?.id)}
                    onChange={(e) => onRoomSelect(room?.id, e?.target?.checked)}
                    disabled={userRole !== 'admin'}
                  />
                </td>
                <td className="p-4 border-b border-border">
                  {editingRoom === room?.id ? (
                    <Input
                      type="text"
                      value={editValues?.name}
                      onChange={(e) => setEditValues({ ...editValues, name: e?.target?.value })}
                      className="w-full"
                    />
                  ) : (
                    <div>
                      <div className="font-medium text-foreground">{room?.name}</div>
                      <div className="text-xs text-muted-foreground font-mono">
                        ID: {room?.id}
                      </div>
                    </div>
                  )}
                </td>
                <td className="p-4 border-b border-border">
                  {editingRoom === room?.id ? (
                    <Input
                      type="text"
                      value={editValues?.location}
                      onChange={(e) => setEditValues({ ...editValues, location: e?.target?.value })}
                      className="w-full"
                    />
                  ) : (
                    <span className="text-sm text-foreground">{room?.location}</span>
                  )}
                </td>
                <td className="p-4 border-b border-border">
                  {editingRoom === room?.id ? (
                    <Input
                      type="number"
                      value={editValues?.capacity}
                      onChange={(e) => setEditValues({ ...editValues, capacity: parseInt(e?.target?.value) })}
                      className="w-20"
                    />
                  ) : (
                    <span className="font-mono text-sm text-foreground">{room?.capacity}</span>
                  )}
                </td>
                <td className="p-4 border-b border-border">
                  {editingRoom === room?.id ? (
                    <Select
                      options={equipmentOptions}
                      value={editValues?.equipment}
                      onChange={(value) => setEditValues({ ...editValues, equipment: value })}
                      multiple
                      className="w-48"
                    />
                  ) : (
                    <div className="flex flex-wrap gap-1">
                      {room?.equipment?.slice(0, 3)?.map((eq) => (
                        <span
                          key={eq}
                          className="px-2 py-1 text-xs bg-secondary text-secondary-foreground brutalist-border border-secondary"
                        >
                          {eq?.toUpperCase()}
                        </span>
                      ))}
                      {room?.equipment?.length > 3 && (
                        <span className="px-2 py-1 text-xs bg-muted text-muted-foreground brutalist-border border-border">
                          +{room?.equipment?.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </td>
                <td className="p-4 border-b border-border">
                  {editingRoom === room?.id ? (
                    <Select
                      options={statusOptions}
                      value={editValues?.status}
                      onChange={(value) => setEditValues({ ...editValues, status: value })}
                      className="w-32"
                    />
                  ) : (
                    <span className={`font-mono text-sm font-700 ${getStatusColor(room?.status)}`}>
                      {room?.status?.toUpperCase()}
                    </span>
                  )}
                </td>
                <td className="p-4 border-b border-border">
                  <div className="flex items-center space-x-2">
                    <span className={`font-mono text-sm font-700 ${getUtilizationColor(room?.utilization)}`}>
                      {room?.utilization}%
                    </span>
                    <div className="w-16 h-2 bg-muted brutalist-border border-border">
                      <div
                        className={`h-full ${
                          room?.utilization >= 80 ? 'bg-error' :
                          room?.utilization >= 60 ? 'bg-warning' : 'bg-success'
                        }`}
                        style={{ width: `${room?.utilization}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="p-4 border-b border-border">
                  {editingRoom === room?.id ? (
                    <Input
                      type="number"
                      value={editValues?.hourlyRate}
                      onChange={(e) => setEditValues({ ...editValues, hourlyRate: parseFloat(e?.target?.value) })}
                      className="w-20"
                    />
                  ) : (
                    <span className="font-mono text-sm text-foreground">
                      ${room?.hourlyRate}
                    </span>
                  )}
                </td>
                <td className="p-4 border-b border-border">
                  <div className="flex items-center space-x-2">
                    {editingRoom === room?.id ? (
                      <>
                        <Button
                          variant="success"
                          size="sm"
                          onClick={handleSave}
                          iconName="Check"
                          iconPosition="left"
                        >
                          Save
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleCancel}
                          iconName="X"
                          iconPosition="left"
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <>
                        {userRole === 'admin' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(room)}
                            iconName="Edit"
                            iconPosition="left"
                          >
                            Edit
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Eye"
                          iconPosition="left"
                        >
                          View
                        </Button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="flex items-center justify-between p-4 border-t-3 border-border">
        <div className="text-sm text-muted-foreground font-mono">
          SHOWING {sortedRooms?.length} OF {rooms?.length} ROOMS
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" disabled iconName="ChevronLeft">
            Previous
          </Button>
          <span className="px-3 py-1 bg-primary text-primary-foreground brutalist-border border-primary font-mono text-sm">
            1
          </span>
          <Button variant="outline" size="sm" disabled iconName="ChevronRight">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RoomDataGrid;