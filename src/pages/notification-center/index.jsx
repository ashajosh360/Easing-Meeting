import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';

import NotificationTable from './components/NotificationTable';
import BulkOperationsToolbar from './components/BulkOperationsToolbar';
import NotificationTemplates from './components/NotificationTemplates';
import DeliveryAnalytics from './components/DeliveryAnalytics';
import IntegrationStatusPanel from './components/IntegrationStatusPanel';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import HorizontalNotificationFilters from './components/HorizontalNotificationFilters';

const NotificationCenter = () => {
  const [activeTab, setActiveTab] = useState('notifications');
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'timestamp', direction: 'desc' });
  const [savedFilters, setSavedFilters] = useState([]);
  const [currentFilters, setCurrentFilters] = useState({});

  // Mock notification data
  useEffect(() => {
    const mockNotifications = [
      {
        id: 'notif_001',
        type: 'booking_confirmation',
        recipient: 'John Smith',
        recipientEmail: 'john.smith@company.com',
        channel: 'email',
        status: 'delivered',
        priority: 'normal',
        subject: 'Room Booking Confirmed - Conference Room A',
        content: `Your room booking has been confirmed.\n\nDetails:\nRoom: Conference Room A\nDate: 09/06/2025\nTime: 10:00 - 11:00\nAttendees: 8\n\nBooking ID: BK-2025-001247`,
        timestamp: new Date(Date.now() - 1800000),
        deliveredAt: new Date(Date.now() - 1740000),
        openedAt: new Date(Date.now() - 1680000)
      },
      {
        id: 'notif_002',
        type: 'booking_reminder',
        recipient: 'Sarah Johnson',
        recipientEmail: 'sarah.johnson@company.com',
        channel: 'slack',
        status: 'delivered',
        priority: 'high',
        subject: 'Reminder: Room Booking in 15 minutes',
        content: `This is a reminder about your upcoming room booking.\n\nBooking Details:\nRoom: Meeting Room B\nDate: 09/06/2025\nTime: 14:00 - 15:30\nLocation: 2nd Floor\n\nBooking starts in 15 minutes.`,
        timestamp: new Date(Date.now() - 900000),
        deliveredAt: new Date(Date.now() - 840000),
        openedAt: new Date(Date.now() - 780000)
      },
      {
        id: 'notif_003',
        type: 'booking_cancellation',
        recipient: 'Michael Brown',
        recipientEmail: 'michael.brown@company.com',
        channel: 'email',
        status: 'failed',
        priority: 'normal',
        subject: 'Room Booking Cancelled - Executive Boardroom',
        content: `Your room booking has been cancelled.\n\nCancelled Booking:\nRoom: Executive Boardroom\nDate: 09/07/2025\nTime: 09:00 - 10:30\nReason: Room maintenance required\n\nBooking ID: BK-2025-001248`,
        timestamp: new Date(Date.now() - 3600000),
        deliveredAt: null,
        openedAt: null
      },
      {
        id: 'notif_004',
        type: 'system_alert',
        recipient: 'IT Admin Team',
        recipientEmail: 'it-admin@company.com',
        channel: 'slack',
        status: 'delivered',
        priority: 'critical',
        subject: 'System Alert: High booking volume detected',
        content: `System alert notification.\n\nAlert Details:\nType: High booking volume\nThreshold: 95% capacity\nCurrent: 97% capacity\nTime: 09/06/2025 13:45\n\nImmediate attention required for capacity management.`,
        timestamp: new Date(Date.now() - 2700000),
        deliveredAt: new Date(Date.now() - 2640000),
        openedAt: new Date(Date.now() - 2580000)
      },
      {
        id: 'notif_005',
        type: 'approval_request',
        recipient: 'David Wilson',
        recipientEmail: 'david.wilson@company.com',
        channel: 'email',
        status: 'opened',
        priority: 'high',
        subject: 'Approval Required: Executive Boardroom Booking',
        content: `A booking requires your approval.\n\nBooking Request:\nRequested by: Emily Davis\nRoom: Executive Boardroom\nDate: 09/08/2025\nTime: 15:00 - 17:00\nPurpose: Board Meeting\nAttendees: 12\n\nReason for approval: Premium room booking\n\nPlease review and approve/reject this request.`,
        timestamp: new Date(Date.now() - 5400000),
        deliveredAt: new Date(Date.now() - 5340000),
        openedAt: new Date(Date.now() - 4800000)
      },
      {
        id: 'notif_006',
        type: 'booking_confirmation',
        recipient: 'Lisa Anderson',
        recipientEmail: 'lisa.anderson@company.com',
        channel: 'sms',
        status: 'delivered',
        priority: 'normal',
        subject: 'Room Booking Confirmed',
        content: `Room booking confirmed: Training Room C, 09/06/2025, 16:00-17:30. Booking ID: BK-2025-001249`,
        timestamp: new Date(Date.now() - 7200000),
        deliveredAt: new Date(Date.now() - 7140000),
        openedAt: null
      },
      {
        id: 'notif_007',
        type: 'maintenance_notice',
        recipient: 'All Users',
        recipientEmail: 'all-users@company.com',
        channel: 'in_app',
        status: 'sent',
        priority: 'low',
        subject: 'Scheduled Maintenance: Room Booking System',
        content: `Scheduled maintenance notification.\n\nMaintenance Details:\nSystem: Room Booking Platform\nStart: 09/07/2025 02:00\nEnd: 09/07/2025 04:00\nImpact: System will be unavailable\n\nDuring this time, booking services may be unavailable.\n\nWe apologize for any inconvenience.`,
        timestamp: new Date(Date.now() - 10800000),
        deliveredAt: new Date(Date.now() - 10740000),
        openedAt: null
      },
      {
        id: 'notif_008',
        type: 'booking_reminder',
        recipient: 'Robert Taylor',
        recipientEmail: 'robert.taylor@company.com',
        channel: 'push',
        status: 'bounced',
        priority: 'normal',
        subject: 'Reminder: Room Booking Tomorrow',
        content: `This is a reminder about your upcoming room booking.\n\nBooking Details:\nRoom: Innovation Lab\nDate: 09/07/2025\nTime: 10:00 - 12:00\nLocation: 3rd Floor\n\nBooking starts tomorrow at 10:00 AM.`,
        timestamp: new Date(Date.now() - 14400000),
        deliveredAt: null,
        openedAt: null
      }
    ];

    setNotifications(mockNotifications);
    setFilteredNotifications(mockNotifications);

    // Mock saved filters
    setSavedFilters([
      { id: 'filter_1', name: 'Failed Deliveries', filters: { deliveryStatus: ['failed', 'bounced'] } },
      { id: 'filter_2', name: 'High Priority', filters: { priority: 'high' } },
      { id: 'filter_3', name: 'Booking Notifications', filters: { messageTypes: ['booking_confirmation', 'booking_reminder', 'booking_cancellation'] } }
    ]);
  }, []);

  // Filter notifications based on current filters
  useEffect(() => {
    let filtered = [...notifications];

    // Apply filters
    if (currentFilters?.searchTerm) {
      const searchTerm = currentFilters?.searchTerm?.toLowerCase();
      filtered = filtered?.filter(notif => 
        notif?.subject?.toLowerCase()?.includes(searchTerm) ||
        notif?.content?.toLowerCase()?.includes(searchTerm) ||
        notif?.recipient?.toLowerCase()?.includes(searchTerm) ||
        notif?.recipientEmail?.toLowerCase()?.includes(searchTerm)
      );
    }

    if (currentFilters?.messageTypes?.length > 0) {
      filtered = filtered?.filter(notif => currentFilters?.messageTypes?.includes(notif?.type));
    }

    if (currentFilters?.deliveryStatus?.length > 0) {
      filtered = filtered?.filter(notif => currentFilters?.deliveryStatus?.includes(notif?.status));
    }

    if (currentFilters?.deliveryChannels?.length > 0) {
      filtered = filtered?.filter(notif => currentFilters?.deliveryChannels?.includes(notif?.channel));
    }

    if (currentFilters?.priority) {
      filtered = filtered?.filter(notif => notif?.priority === currentFilters?.priority);
    }

    if (currentFilters?.recipients) {
      const recipientTerm = currentFilters?.recipients?.toLowerCase();
      filtered = filtered?.filter(notif => 
        notif?.recipient?.toLowerCase()?.includes(recipientTerm) ||
        notif?.recipientEmail?.toLowerCase()?.includes(recipientTerm)
      );
    }

    if (currentFilters?.dateRange?.start) {
      const startDate = new Date(currentFilters.dateRange.start);
      filtered = filtered?.filter(notif => notif?.timestamp >= startDate);
    }

    if (currentFilters?.dateRange?.end) {
      const endDate = new Date(currentFilters.dateRange.end);
      endDate?.setHours(23, 59, 59, 999);
      filtered = filtered?.filter(notif => notif?.timestamp <= endDate);
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      let aValue = a?.[sortConfig?.key];
      let bValue = b?.[sortConfig?.key];

      if (sortConfig?.key === 'timestamp' || sortConfig?.key === 'deliveredAt') {
        aValue = aValue ? new Date(aValue)?.getTime() : 0;
        bValue = bValue ? new Date(bValue)?.getTime() : 0;
      }

      if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (sortConfig?.direction === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredNotifications(filtered);
  }, [notifications, currentFilters, sortConfig]);

  const handleFiltersChange = (filters) => {
    setCurrentFilters(filters);
  };

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig?.key === key && prevConfig?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSaveFilter = (name, filters) => {
    const newFilter = {
      id: `filter_${Date.now()}`,
      name,
      filters
    };
    setSavedFilters(prev => [...prev, newFilter]);
  };

  const handleLoadFilter = (savedFilter) => {
    setCurrentFilters(savedFilter?.filters);
  };

  const handleBulkSend = () => {
    console.log('Bulk send notifications:', selectedNotifications);
    // In real app, would trigger bulk send API
  };

  const handleBulkRetry = () => {
    console.log('Bulk retry notifications:', selectedNotifications);
    // In real app, would trigger bulk retry API
  };

  const handleBulkDelete = () => {
    console.log('Bulk delete notifications:', selectedNotifications);
    setNotifications(prev => prev?.filter(notif => !selectedNotifications?.includes(notif?.id)));
    setSelectedNotifications([]);
  };

  const handleBulkStatusUpdate = (status) => {
    console.log('Bulk status update:', selectedNotifications, status);
    // In real app, would trigger bulk status update API
  };

  const handleRetryDelivery = (notificationId) => {
    console.log('Retry delivery for:', notificationId);
    // In real app, would trigger retry API
  };

  const handleViewDetails = (notification) => {
    console.log('View notification details:', notification);
    // In real app, would open notification details modal
  };

  const handleCreateFromTemplate = (template) => {
    console.log('Create notification from template:', template);
    // In real app, would open notification creation form with template
  };

  const handleEditTemplate = (template) => {
    console.log('Edit template:', template);
    // In real app, would open template editor
  };

  const tabs = [
    { id: 'notifications', label: 'NOTIFICATIONS', icon: 'Bell' },
    { id: 'templates', label: 'TEMPLATES', icon: 'FileText' },
    { id: 'analytics', label: 'ANALYTICS', icon: 'BarChart3' },
    { id: 'integrations', label: 'INTEGRATIONS', icon: 'Zap' }
  ];

  return (
    <>
      <Helmet>
        <title>Notification Center - BrutalistBooker</title>
        <meta name="description" content="Centralized notification management with delivery tracking, template customization, and multi-channel distribution." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header userRole="admin" isOnline={true} />
        
        <main className="pt-4 brutalist-transition">
          <div className="flex flex-col h-[calc(100vh-4rem)]">
            {/* Page Header */}
            <div className="p-4 border-b border-border">
              <h1 style={{fontSize: '30px'}} className="font-heading font-900 text-foreground mb-2">
                NOTIFICATION CENTER
              </h1>
              <p className="text-muted-foreground">
                Centralized notification management with delivery tracking and multi-channel distribution
              </p>
            </div>

            {/* Tab Navigation */}
            <div className="bg-muted border-b-3 border-border">
              <div className="flex items-center space-x-1 p-2">
                {tabs?.map((tab) => (
                  <Button
                    key={tab?.id}
                    variant={activeTab === tab?.id ? 'default' : 'ghost'}
                    onClick={() => setActiveTab(tab?.id)}
                    className="brutalist-border border-transparent hover:border-border data-[active=true]:border-primary"
                    data-active={activeTab === tab?.id}
                  >
                    <Icon name={tab?.icon} size={16} className="mr-2" />
                    {tab?.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-hidden">
              {activeTab === 'notifications' && (
                <div className="flex flex-col h-full">
                  <HorizontalNotificationFilters
                    onFiltersChange={handleFiltersChange}
                    savedFilters={savedFilters}
                    onSaveFilter={handleSaveFilter}
                    onLoadFilter={handleLoadFilter}
                  />
                  <div className="flex-1 flex flex-col">
                    <BulkOperationsToolbar
                      selectedCount={selectedNotifications?.length}
                      onBulkSend={handleBulkSend}
                      onBulkRetry={handleBulkRetry}
                      onBulkDelete={handleBulkDelete}
                      onBulkStatusUpdate={handleBulkStatusUpdate}
                      onClearSelection={() => setSelectedNotifications([])}
                    />
                    <NotificationTable
                      notifications={filteredNotifications}
                      selectedNotifications={selectedNotifications}
                      onSelectionChange={setSelectedNotifications}
                      onSort={handleSort}
                      sortConfig={sortConfig}
                      onRetryDelivery={handleRetryDelivery}
                      onViewDetails={handleViewDetails}
                    />
                  </div>
                </div>
              )}

              {activeTab === 'templates' && (
                <div className="h-full overflow-y-auto p-6">
                  <NotificationTemplates
                    onCreateFromTemplate={handleCreateFromTemplate}
                    onEditTemplate={handleEditTemplate}
                  />
                </div>
              )}

              {activeTab === 'analytics' && (
                <div className="h-full overflow-y-auto p-6">
                  <DeliveryAnalytics />
                </div>
              )}

              {activeTab === 'integrations' && (
                <div className="h-full overflow-y-auto p-6">
                  <IntegrationStatusPanel />
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default NotificationCenter;