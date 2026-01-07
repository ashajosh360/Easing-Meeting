import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActionToolbar = ({ 
  selectedCount, 
  onBulkApprove, 
  onBulkReject, 
  onBulkRequestInfo, 
  onClearSelection,
  totalCount 
}) => {
  const [bulkAction, setBulkAction] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  const bulkActionOptions = [
    { value: '', label: 'Select bulk action...' },
    { value: 'approve', label: 'Approve Selected' },
    { value: 'reject', label: 'Reject Selected' },
    { value: 'request_info', label: 'Request More Info' }
  ];

  const handleBulkAction = (action) => {
    setPendingAction(action);
    setShowConfirmation(true);
  };

  const confirmBulkAction = () => {
    switch (pendingAction) {
      case 'approve':
        onBulkApprove();
        break;
      case 'reject':
        onBulkReject();
        break;
      case 'request_info':
        onBulkRequestInfo();
        break;
    }
    setShowConfirmation(false);
    setPendingAction(null);
    setBulkAction('');
  };

  const cancelBulkAction = () => {
    setShowConfirmation(false);
    setPendingAction(null);
    setBulkAction('');
  };

  const getActionLabel = (action) => {
    switch (action) {
      case 'approve': return 'APPROVE';
      case 'reject': return 'REJECT';
      case 'request_info': return 'REQUEST INFO FOR';
      default: return 'PROCESS';
    }
  };

  const getActionColor = (action) => {
    switch (action) {
      case 'approve': return 'success';
      case 'reject': return 'destructive';
      case 'request_info': return 'warning';
      default: return 'default';
    }
  };

  if (selectedCount === 0) {
    return (
      <div className="bg-card brutalist-border border-3 border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="CheckSquare" size={20} className="text-muted-foreground" />
            <span className="font-heading font-700 text-sm text-muted-foreground">
              SELECT ITEMS FOR BULK ACTIONS
            </span>
          </div>
          <div className="text-sm text-muted-foreground font-mono">
            TOTAL: {totalCount} APPROVALS
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card brutalist-border border-3 border-border">
      {!showConfirmation ? (
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <Icon name="CheckSquare" size={20} className="text-primary" />
                <span className="font-heading font-700 text-sm">
                  {selectedCount} ITEM{selectedCount !== 1 ? 'S' : ''} SELECTED
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Select
                  options={bulkActionOptions}
                  value={bulkAction}
                  onChange={setBulkAction}
                  placeholder="Choose action..."
                  className="min-w-[200px]"
                />
                
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => handleBulkAction(bulkAction)}
                  disabled={!bulkAction}
                  iconName="Play"
                  iconPosition="left"
                >
                  EXECUTE
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {/* Quick Action Buttons */}
              <Button
                variant="success"
                size="sm"
                onClick={() => handleBulkAction('approve')}
                iconName="Check"
                iconPosition="left"
              >
                APPROVE ALL
              </Button>
              
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleBulkAction('reject')}
                iconName="X"
                iconPosition="left"
              >
                REJECT ALL
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={onClearSelection}
                iconName="Square"
                iconPosition="left"
              >
                CLEAR
              </Button>
            </div>
          </div>

          {/* Keyboard Shortcuts Info */}
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-center space-x-6 text-xs text-muted-foreground font-mono">
              <span><kbd className="px-1 bg-muted brutalist-border">CTRL+A</kbd> SELECT ALL</span>
              <span><kbd className="px-1 bg-muted brutalist-border">F1</kbd> APPROVE</span>
              <span><kbd className="px-1 bg-muted brutalist-border">F2</kbd> REJECT</span>
              <span><kbd className="px-1 bg-muted brutalist-border">F3</kbd> REQUEST INFO</span>
              <span><kbd className="px-1 bg-muted brutalist-border">ESC</kbd> CLEAR SELECTION</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 bg-warning/10 border-warning">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Icon name="AlertTriangle" size={20} className="text-warning" />
              <div>
                <div className="font-heading font-700 text-sm">
                  CONFIRM BULK ACTION
                </div>
                <div className="text-sm text-muted-foreground">
                  {getActionLabel(pendingAction)} {selectedCount} selected booking{selectedCount !== 1 ? 's' : ''}?
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant={getActionColor(pendingAction)}
                size="sm"
                onClick={confirmBulkAction}
                iconName="Check"
                iconPosition="left"
              >
                CONFIRM
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={cancelBulkAction}
                iconName="X"
                iconPosition="left"
              >
                CANCEL
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BulkActionToolbar;