import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const BulkOperationsToolbar = ({ 
  selectedUsers, 
  onBulkUpdate, 
  onBulkDelete, 
  onClearSelection,
  totalUsers 
}) => {
  const [bulkAction, setBulkAction] = useState('');
  const [bulkValue, setBulkValue] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  const bulkActionOptions = [
    { value: '', label: 'Select Action...' },
    { value: 'role', label: 'Change Role' },
    { value: 'department', label: 'Change Department' },
    { value: 'status', label: 'Change Status' },
    { value: 'quota', label: 'Update Quota' },
    { value: 'reset_password', label: 'Reset Password' },
    { value: 'unlock_account', label: 'Unlock Account' }
  ];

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

  const getValueOptions = () => {
    switch (bulkAction) {
      case 'role': return roleOptions;
      case 'department': return departmentOptions;
      case 'status': return statusOptions;
      default: return [];
    }
  };

  const handleApplyBulkAction = () => {
    if (!bulkAction || selectedUsers?.length === 0) return;
    
    if (bulkAction === 'delete') {
      setShowConfirm(true);
      return;
    }

    const updateData = {};
    if (bulkAction === 'quota') {
      updateData[bulkAction] = parseInt(bulkValue);
    } else if (['reset_password', 'unlock_account']?.includes(bulkAction)) {
      updateData.action = bulkAction;
    } else {
      updateData[bulkAction] = bulkValue;
    }

    onBulkUpdate(selectedUsers, updateData);
    setBulkAction('');
    setBulkValue('');
  };

  const handleConfirmDelete = () => {
    onBulkDelete(selectedUsers);
    setShowConfirm(false);
    setBulkAction('');
  };

  const renderValueInput = () => {
    if (['reset_password', 'unlock_account']?.includes(bulkAction)) {
      return null;
    }

    if (bulkAction === 'quota') {
      return (
        <Input
          type="number"
          placeholder="Enter quota"
          value={bulkValue}
          onChange={(e) => setBulkValue(e?.target?.value)}
          className="w-32"
        />
      );
    }

    const options = getValueOptions();
    if (options?.length > 0) {
      return (
        <Select
          placeholder="Select value..."
          options={options}
          value={bulkValue}
          onChange={setBulkValue}
          className="w-48"
        />
      );
    }

    return null;
  };

  if (selectedUsers?.length === 0) {
    return (
      <div className="bg-muted brutalist-border border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Icon name="Users" size={20} className="text-muted-foreground" />
            <span className="font-mono text-sm text-muted-foreground">
              NO USERS SELECTED - SELECT USERS TO ENABLE BULK OPERATIONS
            </span>
          </div>
          <div className="text-sm font-mono text-muted-foreground">
            TOTAL: {totalUsers} USERS
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card brutalist-border border-border p-4">
      {showConfirm ? (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Icon name="AlertTriangle" size={20} className="text-destructive" />
            <span className="font-heading font-700 text-destructive">
              DELETE {selectedUsers?.length} USERS? THIS ACTION CANNOT BE UNDONE.
            </span>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
              iconName="Trash2"
              iconSize={14}
            >
              Confirm Delete
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowConfirm(false)}
              iconName="X"
              iconSize={14}
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Icon name="CheckSquare" size={20} className="text-primary" />
              <span className="font-heading font-700 text-card-foreground">
                {selectedUsers?.length} USERS SELECTED
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <Select
                placeholder="Select bulk action..."
                options={bulkActionOptions}
                value={bulkAction}
                onChange={setBulkAction}
                className="w-48"
              />

              {renderValueInput()}

              <Button
                variant="default"
                onClick={handleApplyBulkAction}
                disabled={!bulkAction || (bulkAction !== 'reset_password' && bulkAction !== 'unlock_account' && !bulkValue)}
                iconName="Play"
                iconSize={14}
              >
                Apply
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="destructive"
              onClick={() => {
                setBulkAction('delete');
                setShowConfirm(true);
              }}
              iconName="Trash2"
              iconSize={14}
            >
              Delete Selected
            </Button>
            <Button
              variant="outline"
              onClick={onClearSelection}
              iconName="X"
              iconSize={14}
            >
              Clear Selection
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BulkOperationsToolbar;