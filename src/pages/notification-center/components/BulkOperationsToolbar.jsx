import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkOperationsToolbar = ({ 
  selectedCount, 
  onBulkSend, 
  onBulkRetry, 
  onBulkDelete, 
  onBulkStatusUpdate,
  onClearSelection 
}) => {
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [bulkStatus, setBulkStatus] = useState('');

  const statusOptions = [
    { value: 'pending', label: 'Mark as Pending' },
    { value: 'cancelled', label: 'Mark as Cancelled' },
    { value: 'archived', label: 'Mark as Archived' }
  ];

  const handleBulkStatusUpdate = () => {
    if (bulkStatus) {
      onBulkStatusUpdate(bulkStatus);
      setBulkStatus('');
    }
  };

  if (selectedCount === 0) {
    return (
      <div className="bg-muted border-b-3 border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Icon name="Bell" size={20} className="text-muted-foreground" />
              <span className="font-heading font-700 text-foreground">NOTIFICATION CENTER</span>
            </div>
            <div className="text-sm text-muted-foreground font-mono">
              SYSTEM COMMUNICATIONS MANAGEMENT
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="default"
              onClick={() => window.location.href = '/quick-room-booking-form'}
              className="brutalist-border border-primary"
            >
              <Icon name="Plus" size={16} className="mr-2" />
              NEW NOTIFICATION
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-accent/10 border-b-3 border-border p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name="CheckSquare" size={20} className="text-accent" />
            <span className="font-heading font-700 text-foreground">
              {selectedCount} SELECTED
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            className="brutalist-border border-transparent hover:border-border"
          >
            <Icon name="X" size={14} className="mr-1" />
            CLEAR
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          {/* Quick Actions */}
          <Button
            variant="outline"
            size="sm"
            onClick={onBulkSend}
            className="brutalist-border border-border hover:border-success"
          >
            <Icon name="Send" size={14} className="mr-2" />
            SEND ALL
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={onBulkRetry}
            className="brutalist-border border-border hover:border-warning"
          >
            <Icon name="RotateCcw" size={14} className="mr-2" />
            RETRY FAILED
          </Button>

          {/* Status Update */}
          <div className="flex items-center space-x-1">
            <Select
              options={statusOptions}
              value={bulkStatus}
              onChange={setBulkStatus}
              placeholder="Update status"
              className="w-40"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={handleBulkStatusUpdate}
              disabled={!bulkStatus}
              className="brutalist-border border-border hover:border-primary"
            >
              <Icon name="Check" size={14} />
            </Button>
          </div>

          {/* More Actions */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowBulkActions(!showBulkActions)}
              className="brutalist-border border-border hover:border-border"
            >
              <Icon name="MoreHorizontal" size={14} className="mr-1" />
              MORE
            </Button>

            {showBulkActions && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-popover brutalist-border border-border brutalist-shadow z-50">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    // Export functionality
                    setShowBulkActions(false);
                  }}
                  className="w-full justify-start brutalist-border border-transparent hover:border-border"
                >
                  <Icon name="Download" size={14} className="mr-2" />
                  Export Selected
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    // Duplicate functionality
                    setShowBulkActions(false);
                  }}
                  className="w-full justify-start brutalist-border border-transparent hover:border-border"
                >
                  <Icon name="Copy" size={14} className="mr-2" />
                  Duplicate
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    // Archive functionality
                    setShowBulkActions(false);
                  }}
                  className="w-full justify-start brutalist-border border-transparent hover:border-border"
                >
                  <Icon name="Archive" size={14} className="mr-2" />
                  Archive
                </Button>
                <div className="border-t border-border">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      onBulkDelete();
                      setShowBulkActions(false);
                    }}
                    className="w-full justify-start brutalist-border border-transparent hover:border-error text-error"
                  >
                    <Icon name="Trash2" size={14} className="mr-2" />
                    Delete Selected
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bulk Action Status */}
      <div className="mt-3 flex items-center space-x-4 text-sm">
        <div className="flex items-center space-x-2">
          <Icon name="Info" size={14} className="text-muted-foreground" />
          <span className="text-muted-foreground">
            Bulk operations will be applied to all selected notifications
          </span>
        </div>
        <div className="flex items-center space-x-4 text-xs font-mono">
          <span className="text-muted-foreground">PENDING: 0</span>
          <span className="text-muted-foreground">FAILED: 0</span>
          <span className="text-muted-foreground">SENT: 0</span>
        </div>
      </div>
    </div>
  );
};

export default BulkOperationsToolbar;