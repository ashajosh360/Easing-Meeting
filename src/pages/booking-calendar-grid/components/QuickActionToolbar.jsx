import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const QuickActionToolbar = ({
  selectedBookings,
  onBulkAction,
  onQuickBook,
  onRefresh,
  isLoading,
  lastUpdated,
  userRole
}) => {
  const [bulkAction, setBulkAction] = useState('');

  const bulkActionOptions = [
    { value: '', label: 'Select Action...' },
    { value: 'cancel', label: 'Cancel Bookings' },
    { value: 'extend', label: 'Extend Duration' },
    { value: 'move', label: 'Move to Different Room' },
    { value: 'approve', label: 'Approve Bookings' },
    { value: 'reject', label: 'Reject Bookings' }
  ]?.filter(option => {
    // Filter actions based on user role
    if (userRole === 'employee') {
      return ['', 'cancel', 'extend']?.includes(option?.value);
    }
    return true;
  });

  const handleBulkAction = () => {
    if (bulkAction && selectedBookings?.length > 0) {
      onBulkAction(bulkAction, selectedBookings);
      setBulkAction('');
    }
  };

  const formatLastUpdated = () => {
    if (!lastUpdated) return 'Never';
    const now = new Date();
    const diff = Math.floor((now - lastUpdated) / 1000);
    
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return lastUpdated?.toLocaleDateString();
  };

  return (
    <div className="bg-card brutalist-border border-b-3 border-border p-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Left Side - Quick Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <Button
            variant="default"
            size="sm"
            onClick={onQuickBook}
            iconName="Plus"
            iconPosition="left"
            className="brutalist-border border-primary hover:border-primary-foreground"
          >
            Quick Book
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={onRefresh}
            loading={isLoading}
            iconName="RefreshCw"
            iconPosition="left"
            className="brutalist-border border-border hover:border-primary"
          >
            Refresh
          </Button>
          
          {/* Bulk Actions */}
          {selectedBookings?.length > 0 && (
            <div className="flex items-center space-x-2">
              <Select
                options={bulkActionOptions}
                value={bulkAction}
                onChange={setBulkAction}
                placeholder="Bulk Actions"
                className="w-48"
              />
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleBulkAction}
                disabled={!bulkAction}
                iconName="Zap"
                iconPosition="left"
                className="brutalist-border border-border hover:border-warning"
              >
                Apply
              </Button>
            </div>
          )}
        </div>

        {/* Right Side - Status and Info */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6">
          {/* Selection Counter */}
          {selectedBookings?.length > 0 && (
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary brutalist-border border-primary" />
              <span className="text-sm font-mono text-foreground">
                {selectedBookings?.length} SELECTED
              </span>
            </div>
          )}
          
          {/* Last Updated */}
          <div className="flex items-center space-x-2">
            <Icon 
              name={isLoading ? "Loader2" : "Clock"} 
              size={14} 
              className={`text-muted-foreground ${isLoading ? 'animate-spin' : ''}`} 
            />
            <span className="text-sm font-mono text-muted-foreground">
              UPDATED: {formatLastUpdated()}
            </span>
          </div>
          
          {/* Connection Status */}
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success brutalist-border border-success animate-pulse" />
            <span className="text-sm font-mono text-muted-foreground">
              LIVE SYNC
            </span>
          </div>
        </div>
      </div>
      {/* Keyboard Shortcuts Help */}
      <div className="mt-4 pt-4 border-t-3 border-border">
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground">
          <div className="flex items-center space-x-1">
            <kbd className="px-1 py-0.5 bg-muted brutalist-border border-border">SPACE</kbd>
            <span>Select</span>
          </div>
          <div className="flex items-center space-x-1">
            <kbd className="px-1 py-0.5 bg-muted brutalist-border border-border">ENTER</kbd>
            <span>Details</span>
          </div>
          <div className="flex items-center space-x-1">
            <kbd className="px-1 py-0.5 bg-muted brutalist-border border-border">ESC</kbd>
            <span>Clear Selection</span>
          </div>
          <div className="flex items-center space-x-1">
            <kbd className="px-1 py-0.5 bg-muted brutalist-border border-border">CTRL+A</kbd>
            <span>Select All</span>
          </div>
          <div className="flex items-center space-x-1">
            <kbd className="px-1 py-0.5 bg-muted brutalist-border border-border">DEL</kbd>
            <span>Cancel</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActionToolbar;