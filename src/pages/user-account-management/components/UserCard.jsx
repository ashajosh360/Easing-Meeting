import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const UserCard = ({ user, onUpdate, onDelete, isSelected, onSelect, canEdit = true }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name,
    email: user?.email,
    department: user?.department,
    role: user?.role,
    bookingQuota: user?.bookingQuota,
    status: user?.status
  });

  const roleOptions = [
    { value: 'employee', label: 'Employee' },
    { value: 'manager', label: 'Manager' },
    { value: 'admin', label: 'Administrator' }
  ];

  const departmentOptions = [
    { value: 'engineering', label: 'Engineering' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Sales' },
    { value: 'hr', label: 'Human Resources' },
    { value: 'finance', label: 'Finance' },
    { value: 'operations', label: 'Operations' }
  ];

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' }
  ];

  const handleSave = () => {
    onUpdate(user?.id, editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: user?.name,
      email: user?.email,
      department: user?.department,
      role: user?.role,
      bookingQuota: user?.bookingQuota,
      status: user?.status
    });
    setIsEditing(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-success text-success-foreground';
      case 'inactive': return 'bg-muted text-muted-foreground';
      case 'suspended': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'bg-destructive text-destructive-foreground';
      case 'manager': return 'bg-warning text-warning-foreground';
      case 'employee': return 'bg-secondary text-secondary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className={`bg-card brutalist-border border-border p-4 brutalist-transition ${
      isSelected ? 'border-primary bg-primary/5' : 'hover:border-muted'
    }`}>
      {/* Selection Checkbox */}
      <div className="flex items-start space-x-4">
        <div className="flex items-center pt-1">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={(e) => onSelect(user?.id, e?.target?.checked)}
            className="w-4 h-4 brutalist-border border-border bg-background"
          />
        </div>

        {/* User Avatar */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-muted brutalist-border border-border flex items-center justify-center">
            <Icon name="User" size={20} className="text-muted-foreground" />
          </div>
        </div>

        {/* User Information */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Input
                  label="Full Name"
                  value={editData?.name}
                  onChange={(e) => setEditData({...editData, name: e?.target?.value})}
                  className="text-sm"
                />
                <Input
                  label="Email"
                  type="email"
                  value={editData?.email}
                  onChange={(e) => setEditData({...editData, email: e?.target?.value})}
                  className="text-sm"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <Select
                  label="Department"
                  options={departmentOptions}
                  value={editData?.department}
                  onChange={(value) => setEditData({...editData, department: value})}
                />
                <Select
                  label="Role"
                  options={roleOptions}
                  value={editData?.role}
                  onChange={(value) => setEditData({...editData, role: value})}
                />
                <Select
                  label="Status"
                  options={statusOptions}
                  value={editData?.status}
                  onChange={(value) => setEditData({...editData, status: value})}
                />
              </div>
              
              <Input
                label="Monthly Booking Quota"
                type="number"
                value={editData?.bookingQuota}
                onChange={(e) => setEditData({...editData, bookingQuota: parseInt(e?.target?.value)})}
                className="w-32"
              />
            </div>
          ) : (
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="font-heading font-700 text-lg text-card-foreground truncate">
                  {user?.name}
                </h3>
                <span className={`px-2 py-1 text-xs font-mono uppercase brutalist-border ${getStatusColor(user?.status)}`}>
                  {user?.status}
                </span>
                <span className={`px-2 py-1 text-xs font-mono uppercase brutalist-border ${getRoleColor(user?.role)}`}>
                  {user?.role}
                </span>
              </div>
              
              <div className="text-sm text-muted-foreground space-y-1">
                <div className="flex items-center space-x-2">
                  <Icon name="Mail" size={14} />
                  <span className="font-mono">{user?.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Building" size={14} />
                  <span className="capitalize">{user?.department}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={14} />
                  <span>Quota: {user?.bookingsThisMonth}/{user?.bookingQuota} bookings</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={14} />
                  <span>Last login: {user?.lastLogin}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex-shrink-0">
          {isEditing ? (
            <div className="flex space-x-2">
              <Button
                variant="default"
                size="sm"
                onClick={handleSave}
                iconName="Check"
                iconSize={14}
              >
                Save
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCancel}
                iconName="X"
                iconSize={14}
              >
                Cancel
              </Button>
            </div>
          ) : (
            <div className="flex space-x-2">
              {canEdit && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditing(true)}
                  iconName="Edit"
                  iconSize={14}
                  title="Edit User"
                />
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(user?.id)}
                iconName="Trash2"
                iconSize={14}
                title="Delete User"
              />
              <Button
                variant="ghost"
                size="sm"
                iconName="MoreVertical"
                iconSize={14}
                title="More Actions"
              />
            </div>
          )}
        </div>
      </div>
      {/* Usage Statistics */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-heading font-700 text-card-foreground">
              {user?.totalBookings}
            </div>
            <div className="text-xs text-muted-foreground font-mono uppercase">
              Total Bookings
            </div>
          </div>
          <div>
            <div className="text-lg font-heading font-700 text-card-foreground">
              {user?.bookingsThisMonth}
            </div>
            <div className="text-xs text-muted-foreground font-mono uppercase">
              This Month
            </div>
          </div>
          <div>
            <div className="text-lg font-heading font-700 text-card-foreground">
              {Math.round((user?.bookingsThisMonth / user?.bookingQuota) * 100)}%
            </div>
            <div className="text-xs text-muted-foreground font-mono uppercase">
              Quota Used
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;