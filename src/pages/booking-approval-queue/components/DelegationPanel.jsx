import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const DelegationPanel = ({ 
  isOpen, 
  onClose, 
  currentDelegations, 
  onCreateDelegation, 
  onRevokeDelegation 
}) => {
  const [delegationType, setDelegationType] = useState('temporary');
  const [delegateTo, setDelegateTo] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [permissions, setPermissions] = useState({
    approve: true,
    reject: true,
    requestInfo: true,
    viewAll: false
  });
  const [reason, setReason] = useState('');

  const delegationTypeOptions = [
    { value: 'temporary', label: 'Temporary Delegation' },
    { value: 'permanent', label: 'Permanent Transfer' },
    { value: 'backup', label: 'Backup Authority' }
  ];

  const availableUsers = [
    { value: 'sarah.johnson', label: 'Sarah Johnson - Senior Manager' },
    { value: 'mike.chen', label: 'Mike Chen - Team Lead' },
    { value: 'lisa.rodriguez', label: 'Lisa Rodriguez - Operations Manager' },
    { value: 'david.kim', label: 'David Kim - Assistant Manager' },
    { value: 'emma.wilson', label: 'Emma Wilson - Department Head' }
  ];

  const handleCreateDelegation = () => {
    const delegation = {
      type: delegationType,
      delegateTo,
      startDate,
      endDate: delegationType === 'permanent' ? null : endDate,
      permissions,
      reason,
      createdAt: new Date()?.toISOString()
    };
    
    onCreateDelegation(delegation);
    resetForm();
  };

  const resetForm = () => {
    setDelegationType('temporary');
    setDelegateTo('');
    setStartDate('');
    setEndDate('');
    setPermissions({
      approve: true,
      reject: true,
      requestInfo: true,
      viewAll: false
    });
    setReason('');
  };

  const handlePermissionChange = (permission, checked) => {
    setPermissions(prev => ({
      ...prev,
      [permission]: checked
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center bg-black/50">
      <div className="bg-card brutalist-border border-3 border-border w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b-3 border-border">
          <div className="flex items-center space-x-3">
            <Icon name="UserCheck" size={20} />
            <h2 className="font-heading font-700 text-lg">APPROVAL DELEGATION</h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
          />
        </div>

        <div className="p-6 space-y-6">
          {/* Current Delegations */}
          {currentDelegations?.length > 0 && (
            <div>
              <h3 className="font-heading font-700 text-sm mb-3">ACTIVE DELEGATIONS</h3>
              <div className="space-y-2">
                {currentDelegations?.map((delegation) => (
                  <div
                    key={delegation?.id}
                    className="flex items-center justify-between p-3 bg-muted brutalist-border border-2 border-border"
                  >
                    <div className="flex-1">
                      <div className="font-medium text-sm">{delegation?.delegateToName}</div>
                      <div className="text-xs text-muted-foreground">
                        {delegation?.type?.toUpperCase()} | 
                        {delegation?.endDate ? ` Until ${new Date(delegation.endDate)?.toLocaleDateString()}` : ' Permanent'}
                      </div>
                    </div>
                    <Button
                      variant="destructive"
                      size="xs"
                      onClick={() => onRevokeDelegation(delegation?.id)}
                      iconName="Trash2"
                      iconPosition="left"
                    >
                      REVOKE
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Create New Delegation */}
          <div>
            <h3 className="font-heading font-700 text-sm mb-4">CREATE NEW DELEGATION</h3>
            
            <div className="space-y-4">
              <Select
                label="Delegation Type"
                options={delegationTypeOptions}
                value={delegationType}
                onChange={setDelegationType}
                required
              />

              <Select
                label="Delegate To"
                options={availableUsers}
                value={delegateTo}
                onChange={setDelegateTo}
                searchable
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Start Date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e?.target?.value)}
                  required
                />
                {delegationType !== 'permanent' && (
                  <Input
                    label="End Date"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e?.target?.value)}
                    required
                  />
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">PERMISSIONS</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Checkbox
                    label="Approve Bookings"
                    description="Allow approval of booking requests"
                    checked={permissions?.approve}
                    onChange={(e) => handlePermissionChange('approve', e?.target?.checked)}
                  />
                  <Checkbox
                    label="Reject Bookings"
                    description="Allow rejection of booking requests"
                    checked={permissions?.reject}
                    onChange={(e) => handlePermissionChange('reject', e?.target?.checked)}
                  />
                  <Checkbox
                    label="Request Information"
                    description="Allow requesting additional info"
                    checked={permissions?.requestInfo}
                    onChange={(e) => handlePermissionChange('requestInfo', e?.target?.checked)}
                  />
                  <Checkbox
                    label="View All Departments"
                    description="Access to all department requests"
                    checked={permissions?.viewAll}
                    onChange={(e) => handlePermissionChange('viewAll', e?.target?.checked)}
                  />
                </div>
              </div>

              <Input
                label="Reason for Delegation"
                type="text"
                placeholder="e.g., Vacation, Conference, Medical leave"
                value={reason}
                onChange={(e) => setReason(e?.target?.value)}
                required
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t-3 border-border">
            <Button
              variant="outline"
              onClick={onClose}
              iconName="X"
              iconPosition="left"
            >
              CANCEL
            </Button>
            <Button
              variant="default"
              onClick={handleCreateDelegation}
              disabled={!delegateTo || !startDate || (!endDate && delegationType !== 'permanent') || !reason}
              iconName="UserCheck"
              iconPosition="left"
            >
              CREATE DELEGATION
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DelegationPanel;