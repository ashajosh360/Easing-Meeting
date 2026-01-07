import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const NotificationTable = ({ 
  notifications, 
  selectedNotifications, 
  onSelectionChange, 
  onSort, 
  sortConfig,
  onRetryDelivery,
  onViewDetails 
}) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'text-success bg-success';
      case 'sent': return 'text-primary bg-primary';
      case 'opened': return 'text-success bg-success';
      case 'clicked': return 'text-success bg-success';
      case 'failed': return 'text-error bg-error';
      case 'bounced': return 'text-error bg-error';
      case 'pending': return 'text-warning bg-warning';
      default: return 'text-muted bg-muted';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return 'text-error bg-error';
      case 'high': return 'text-warning bg-warning';
      case 'normal': return 'text-primary bg-primary';
      case 'low': return 'text-muted bg-muted';
      default: return 'text-muted bg-muted';
    }
  };

  const getChannelIcon = (channel) => {
    switch (channel) {
      case 'email': return 'Mail';
      case 'slack': return 'MessageSquare';
      case 'sms': return 'Phone';
      case 'push': return 'Bell';
      case 'in_app': return 'Monitor';
      default: return 'Send';
    }
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp)?.toLocaleString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      onSelectionChange(notifications?.map(n => n?.id));
    } else {
      onSelectionChange([]);
    }
  };

  const handleSelectNotification = (notificationId, checked) => {
    if (checked) {
      onSelectionChange([...selectedNotifications, notificationId]);
    } else {
      onSelectionChange(selectedNotifications?.filter(id => id !== notificationId));
    }
  };

  const isAllSelected = notifications?.length > 0 && selectedNotifications?.length === notifications?.length;
  const isPartiallySelected = selectedNotifications?.length > 0 && selectedNotifications?.length < notifications?.length;

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  return (
    <div className="flex-1 bg-background">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted border-b-3 border-border">
            <tr>
              <th className="w-12 p-3 text-left">
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={isPartiallySelected}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="p-3 text-left">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSort('type')}
                  className="font-heading font-700 text-sm text-muted-foreground hover:text-foreground brutalist-border border-transparent hover:border-border"
                >
                  TYPE
                  <Icon name={getSortIcon('type')} size={14} className="ml-1" />
                </Button>
              </th>
              <th className="p-3 text-left">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSort('recipient')}
                  className="font-heading font-700 text-sm text-muted-foreground hover:text-foreground brutalist-border border-transparent hover:border-border"
                >
                  RECIPIENT
                  <Icon name={getSortIcon('recipient')} size={14} className="ml-1" />
                </Button>
              </th>
              <th className="p-3 text-left">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSort('channel')}
                  className="font-heading font-700 text-sm text-muted-foreground hover:text-foreground brutalist-border border-transparent hover:border-border"
                >
                  CHANNEL
                  <Icon name={getSortIcon('channel')} size={14} className="ml-1" />
                </Button>
              </th>
              <th className="p-3 text-left">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSort('status')}
                  className="font-heading font-700 text-sm text-muted-foreground hover:text-foreground brutalist-border border-transparent hover:border-border"
                >
                  STATUS
                  <Icon name={getSortIcon('status')} size={14} className="ml-1" />
                </Button>
              </th>
              <th className="p-3 text-left">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSort('priority')}
                  className="font-heading font-700 text-sm text-muted-foreground hover:text-foreground brutalist-border border-transparent hover:border-border"
                >
                  PRIORITY
                  <Icon name={getSortIcon('priority')} size={14} className="ml-1" />
                </Button>
              </th>
              <th className="p-3 text-left">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSort('timestamp')}
                  className="font-heading font-700 text-sm text-muted-foreground hover:text-foreground brutalist-border border-transparent hover:border-border"
                >
                  TIMESTAMP
                  <Icon name={getSortIcon('timestamp')} size={14} className="ml-1" />
                </Button>
              </th>
              <th className="w-32 p-3 text-left">
                <span className="font-heading font-700 text-sm text-muted-foreground">ACTIONS</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {notifications?.map((notification) => (
              <tr
                key={notification?.id}
                className={`border-b border-border hover:bg-muted brutalist-transition ${
                  selectedNotifications?.includes(notification?.id) ? 'bg-accent/10' : ''
                }`}
                onMouseEnter={() => setHoveredRow(notification?.id)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                <td className="p-3">
                  <Checkbox
                    checked={selectedNotifications?.includes(notification?.id)}
                    onChange={(e) => handleSelectNotification(notification?.id, e?.target?.checked)}
                  />
                </td>
                <td className="p-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary brutalist-border border-primary" />
                    <span className="font-medium text-sm text-foreground">
                      {notification?.type?.replace('_', ' ')?.toUpperCase()}
                    </span>
                  </div>
                </td>
                <td className="p-3">
                  <div>
                    <div className="font-medium text-sm text-foreground">{notification?.recipient}</div>
                    <div className="text-xs text-muted-foreground font-mono">{notification?.recipientEmail}</div>
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex items-center space-x-2">
                    <Icon name={getChannelIcon(notification?.channel)} size={16} className="text-muted-foreground" />
                    <span className="text-sm text-foreground font-mono uppercase">{notification?.channel}</span>
                  </div>
                </td>
                <td className="p-3">
                  <div className={`inline-flex items-center px-2 py-1 brutalist-border text-xs font-mono font-700 uppercase ${getStatusColor(notification?.status)}`}>
                    <div className="w-2 h-2 bg-current mr-2" />
                    {notification?.status}
                  </div>
                </td>
                <td className="p-3">
                  <div className={`inline-flex items-center px-2 py-1 brutalist-border text-xs font-mono font-700 uppercase ${getPriorityColor(notification?.priority)}`}>
                    {notification?.priority}
                  </div>
                </td>
                <td className="p-3">
                  <div className="text-sm font-mono text-foreground">
                    {formatTimestamp(notification?.timestamp)}
                  </div>
                  {notification?.deliveredAt && (
                    <div className="text-xs font-mono text-muted-foreground">
                      Delivered: {formatTimestamp(notification?.deliveredAt)}
                    </div>
                  )}
                </td>
                <td className="p-3">
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onViewDetails(notification)}
                      className="brutalist-border border-transparent hover:border-border"
                    >
                      <Icon name="Eye" size={14} />
                    </Button>
                    {(notification?.status === 'failed' || notification?.status === 'bounced') && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onRetryDelivery(notification?.id)}
                        className="brutalist-border border-transparent hover:border-warning text-warning"
                      >
                        <Icon name="RotateCcw" size={14} />
                      </Button>
                    )}
                    {hoveredRow === notification?.id && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="brutalist-border border-transparent hover:border-border"
                      >
                        <Icon name="MoreHorizontal" size={14} />
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {notifications?.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16">
          <Icon name="Bell" size={48} className="text-muted-foreground mb-4" />
          <h3 className="font-heading font-700 text-lg text-foreground mb-2">NO NOTIFICATIONS FOUND</h3>
          <p className="text-muted-foreground text-center max-w-md">
            No notifications match your current filters. Try adjusting your search criteria or clearing filters.
          </p>
        </div>
      )}
    </div>
  );
};

export default NotificationTable;