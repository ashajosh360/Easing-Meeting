import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UserDetailPanel = ({ user, onClose, onUpdate }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!user) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'User' },
    { id: 'bookings', label: 'Booking History', icon: 'Calendar' },
    { id: 'permissions', label: 'Permissions', icon: 'Shield' },
    { id: 'audit', label: 'Audit Trail', icon: 'FileText' }
  ];

  const mockBookingHistory = [
    {
      id: 1,
      room: 'Conference Room A',
      date: '2025-01-05',
      time: '09:00 - 10:30',
      status: 'completed',
      attendees: 8
    },
    {
      id: 2,
      room: 'Meeting Room B',
      date: '2025-01-03',
      time: '14:00 - 15:00',
      status: 'completed',
      attendees: 4
    },
    {
      id: 3,
      room: 'Conference Room C',
      date: '2025-01-02',
      time: '11:00 - 12:00',
      status: 'cancelled',
      attendees: 6
    }
  ];

  const mockPermissions = [
    { module: 'Room Booking', permission: 'create', granted: true },
    { module: 'Room Booking', permission: 'edit_own', granted: true },
    { module: 'Room Booking', permission: 'delete_own', granted: true },
    { module: 'Room Booking', permission: 'view_all', granted: false },
    { module: 'User Management', permission: 'view', granted: false },
    { module: 'Analytics', permission: 'view', granted: user?.role !== 'employee' },
    { module: 'System Config', permission: 'edit', granted: user?.role === 'admin' }
  ];

  const mockAuditTrail = [
    {
      id: 1,
      action: 'Account Created',
      timestamp: '2024-12-15 09:30:00',
      admin: 'System',
      details: 'User account created via bulk import'
    },
    {
      id: 2,
      action: 'Role Changed',
      timestamp: '2024-12-20 14:15:00',
      admin: 'John Admin',
      details: 'Role changed from Employee to Manager'
    },
    {
      id: 3,
      action: 'Quota Updated',
      timestamp: '2025-01-01 10:00:00',
      admin: 'System',
      details: 'Monthly quota reset to 20 bookings'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'cancelled': return 'text-destructive';
      case 'pending': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Basic Information */}
      <div className="bg-muted p-4 brutalist-border border-border">
        <h4 className="font-heading font-700 text-card-foreground mb-4">BASIC INFORMATION</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-mono text-muted-foreground">FULL NAME</label>
            <div className="font-medium text-card-foreground">{user?.name}</div>
          </div>
          <div>
            <label className="text-sm font-mono text-muted-foreground">EMAIL</label>
            <div className="font-medium text-card-foreground font-mono">{user?.email}</div>
          </div>
          <div>
            <label className="text-sm font-mono text-muted-foreground">DEPARTMENT</label>
            <div className="font-medium text-card-foreground capitalize">{user?.department}</div>
          </div>
          <div>
            <label className="text-sm font-mono text-muted-foreground">ROLE</label>
            <div className="font-medium text-card-foreground capitalize">{user?.role}</div>
          </div>
          <div>
            <label className="text-sm font-mono text-muted-foreground">STATUS</label>
            <div className="font-medium text-card-foreground capitalize">{user?.status}</div>
          </div>
          <div>
            <label className="text-sm font-mono text-muted-foreground">LAST LOGIN</label>
            <div className="font-medium text-card-foreground">{user?.lastLogin}</div>
          </div>
        </div>
      </div>

      {/* Usage Statistics */}
      <div className="bg-muted p-4 brutalist-border border-border">
        <h4 className="font-heading font-700 text-card-foreground mb-4">USAGE STATISTICS</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-heading font-700 text-card-foreground">
              {user?.totalBookings}
            </div>
            <div className="text-sm font-mono text-muted-foreground">TOTAL BOOKINGS</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-700 text-card-foreground">
              {user?.bookingsThisMonth}
            </div>
            <div className="text-sm font-mono text-muted-foreground">THIS MONTH</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-700 text-card-foreground">
              {user?.bookingQuota}
            </div>
            <div className="text-sm font-mono text-muted-foreground">MONTHLY QUOTA</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-700 text-card-foreground">
              {Math.round((user?.bookingsThisMonth / user?.bookingQuota) * 100)}%
            </div>
            <div className="text-sm font-mono text-muted-foreground">QUOTA USED</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBookings = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-heading font-700 text-card-foreground">BOOKING HISTORY</h4>
        <span className="text-sm font-mono text-muted-foreground">
          SHOWING LAST 10 BOOKINGS
        </span>
      </div>
      
      <div className="space-y-2">
        {mockBookingHistory?.map((booking) => (
          <div key={booking?.id} className="bg-muted p-4 brutalist-border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Icon name="Calendar" size={16} className="text-muted-foreground" />
                <div>
                  <div className="font-medium text-card-foreground">{booking?.room}</div>
                  <div className="text-sm text-muted-foreground">
                    {booking?.date} • {booking?.time}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-sm text-muted-foreground">
                  {booking?.attendees} attendees
                </div>
                <span className={`text-sm font-mono uppercase ${getStatusColor(booking?.status)}`}>
                  {booking?.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPermissions = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-heading font-700 text-card-foreground">USER PERMISSIONS</h4>
        <Button variant="outline" size="sm" iconName="Edit" iconSize={14}>
          Edit Permissions
        </Button>
      </div>
      
      <div className="space-y-2">
        {mockPermissions?.map((perm, index) => (
          <div key={index} className="bg-muted p-4 brutalist-border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Icon 
                  name={perm?.granted ? "CheckCircle" : "XCircle"} 
                  size={16} 
                  className={perm?.granted ? "text-success" : "text-destructive"} 
                />
                <div>
                  <div className="font-medium text-card-foreground">{perm?.module}</div>
                  <div className="text-sm text-muted-foreground font-mono uppercase">
                    {perm?.permission}
                  </div>
                </div>
              </div>
              <span className={`text-sm font-mono uppercase ${
                perm?.granted ? 'text-success' : 'text-destructive'
              }`}>
                {perm?.granted ? 'GRANTED' : 'DENIED'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAuditTrail = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-heading font-700 text-card-foreground">AUDIT TRAIL</h4>
        <span className="text-sm font-mono text-muted-foreground">
          LAST 30 DAYS
        </span>
      </div>
      
      <div className="space-y-2">
        {mockAuditTrail?.map((entry) => (
          <div key={entry?.id} className="bg-muted p-4 brutalist-border border-border">
            <div className="flex items-start space-x-4">
              <Icon name="FileText" size={16} className="text-muted-foreground mt-1" />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium text-card-foreground">{entry?.action}</div>
                  <div className="text-sm font-mono text-muted-foreground">
                    {entry?.timestamp}
                  </div>
                </div>
                <div className="text-sm text-muted-foreground mb-1">
                  By: {entry?.admin}
                </div>
                <div className="text-sm text-card-foreground">
                  {entry?.details}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview': return renderOverview();
      case 'bookings': return renderBookings();
      case 'permissions': return renderPermissions();
      case 'audit': return renderAuditTrail();
      default: return renderOverview();
    }
  };

  return (
    <div className="fixed inset-0 z-150 bg-background/80 flex items-center justify-center p-4">
      <div className="bg-card brutalist-border border-border w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-muted brutalist-border border-border flex items-center justify-center">
              <Icon name="User" size={20} className="text-muted-foreground" />
            </div>
            <div>
              <h2 className="font-heading font-700 text-xl text-card-foreground">
                {user?.name}
              </h2>
              <div className="text-sm text-muted-foreground font-mono">
                {user?.email} • {user?.department?.toUpperCase()}
              </div>
            </div>
          </div>
          <Button variant="ghost" onClick={onClose} iconName="X" iconSize={20} />
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-6 py-4 font-medium brutalist-transition ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground border-b-3 border-primary'
                  : 'text-muted-foreground hover:text-card-foreground hover:bg-muted'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span className="font-mono text-sm uppercase">{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default UserDetailPanel;