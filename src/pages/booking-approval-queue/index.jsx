import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import ApprovalFilters from './components/ApprovalFilters';
import ApprovalTable from './components/ApprovalTable';
import BulkActionToolbar from './components/BulkActionToolbar';
import ApprovalStats from './components/ApprovalStats';
import DelegationPanel from './components/DelegationPanel';

const BookingApprovalQueue = () => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'submitted', direction: 'desc' });
  const [showDelegationPanel, setShowDelegationPanel] = useState(false);
  const [filters, setFilters] = useState({
    department: 'all',
    roomType: 'all',
    urgency: 'all',
    status: 'pending',
    dateFrom: '',
    dateTo: '',
    requestor: '',
    showVipOnly: false,
    showRecurring: false
  });

  // Mock data for approval queue
  const [approvals, setApprovals] = useState([
    {
      id: 'APR-2025-001',
      status: 'pending',
      priority: 'high',
      requestor: {
        name: 'Sarah Johnson',
        email: 'sarah.johnson@company.com',
        department: 'Engineering',
        bookingHistory: 23,
        complianceScore: 95
      },
      room: {
        name: 'Executive Boardroom A',
        capacity: 16,
        floor: 'Floor 12'
      },
      date: '2025-01-08',
      startTime: '14:00',
      endTime: '16:00',
      purpose: 'Quarterly Engineering Review',
      attendeeCount: 12,
      equipment: ['Projector', 'Video Conference', 'Whiteboard'],
      catering: true,
      specialRequests: 'Need additional power outlets for laptops',
      justification: 'Critical quarterly review meeting with remote team members',
      costCenter: 'ENG-2025-Q1',
      submittedAt: '2025-01-06T09:30:00Z',
      isOverdue: false,
      isRecurring: false
    },
    {
      id: 'APR-2025-002',
      status: 'overdue',
      priority: 'critical',
      requestor: {
        name: 'Michael Chen',
        email: 'michael.chen@company.com',
        department: 'Executive',
        bookingHistory: 45,
        complianceScore: 98
      },
      room: {
        name: 'CEO Conference Room',
        capacity: 8,
        floor: 'Floor 15'
      },
      date: '2025-01-07',
      startTime: '10:00',
      endTime: '12:00',
      purpose: 'Board Meeting Preparation',
      attendeeCount: 6,
      equipment: ['Video Conference', 'Presentation Screen'],
      catering: false,
      specialRequests: '',
      justification: 'Urgent preparation for board meeting with external directors',
      costCenter: 'EXEC-2025-Q1',
      submittedAt: '2025-01-05T16:45:00Z',
      isOverdue: true,
      isRecurring: false,
      escalationReason: 'Overdue by 24 hours - requires immediate attention'
    },
    {
      id: 'APR-2025-003',
      status: 'escalated',
      priority: 'medium',
      requestor: {
        name: 'Lisa Rodriguez',
        email: 'lisa.rodriguez@company.com',
        department: 'Marketing',
        bookingHistory: 18,
        complianceScore: 87
      },
      room: {
        name: 'Training Room B',
        capacity: 25,
        floor: 'Floor 3'
      },
      date: '2025-01-10',
      startTime: '09:00',
      endTime: '17:00',
      purpose: 'Product Launch Workshop',
      attendeeCount: 22,
      equipment: ['Projector', 'Sound System', 'Microphones'],
      catering: true,
      specialRequests: 'Full day setup with lunch arrangements',
      justification: 'All-hands product launch preparation requiring full-day access',
      costCenter: 'MKT-2025-LAUNCH',
      submittedAt: '2025-01-04T11:20:00Z',
      isOverdue: false,
      isRecurring: false,
      escalationReason: 'Requires executive approval for full-day booking'
    },
    {
      id: 'APR-2025-004',
      status: 'pending',
      priority: 'low',
      requestor: {
        name: 'David Kim',
        email: 'david.kim@company.com',
        department: 'HR',
        bookingHistory: 12,
        complianceScore: 92
      },
      room: {
        name: 'Meeting Room C',
        capacity: 10,
        floor: 'Floor 5'
      },
      date: '2025-01-09',
      startTime: '13:00',
      endTime: '14:30',
      purpose: 'Weekly Team Standup',
      attendeeCount: 8,
      equipment: ['Whiteboard'],
      catering: false,
      specialRequests: '',
      justification: 'Regular team meeting - recurring weekly booking request',
      costCenter: 'HR-2025-OPS',
      submittedAt: '2025-01-06T14:15:00Z',
      isOverdue: false,
      isRecurring: true
    },
    {
      id: 'APR-2025-005',
      status: 'pending',
      priority: 'high',
      requestor: {
        name: 'Emma Wilson',
        email: 'emma.wilson@company.com',
        department: 'Sales',
        bookingHistory: 31,
        complianceScore: 89
      },
      room: {
        name: 'Client Presentation Room',
        capacity: 12,
        floor: 'Floor 8'
      },
      date: '2025-01-08',
      startTime: '15:30',
      endTime: '17:00',
      purpose: 'Client Proposal Presentation',
      attendeeCount: 10,
      equipment: ['Projector', 'Video Conference', 'Presentation Clicker'],
      catering: true,
      specialRequests: 'Premium catering for VIP clients',
      justification: 'High-value client presentation - potential $2M deal',
      costCenter: 'SALES-2025-Q1',
      submittedAt: '2025-01-06T08:45:00Z',
      isOverdue: false,
      isRecurring: false
    }
  ]);

  // Mock stats data
  const [stats] = useState({
    pending: 12,
    overdue: 3,
    processedToday: 8,
    avgResponseTime: 2.4,
    pendingTrend: 15,
    overdueTrend: -20,
    processedTrend: 25,
    responseTrend: -10
  });

  // Mock saved presets
  const [savedPresets] = useState([
    { id: 1, name: 'VIP Only', filters: { showVipOnly: true, priority: 'high' } },
    { id: 2, name: 'Overdue Items', filters: { status: 'overdue' } },
    { id: 3, name: 'Engineering Dept', filters: { department: 'engineering' } },
    { id: 4, name: 'This Week', filters: { dateFrom: '2025-01-06', dateTo: '2025-01-12' } }
  ]);

  // Mock current delegations
  const [currentDelegations] = useState([
    {
      id: 'DEL-001',
      delegateToName: 'Sarah Johnson',
      type: 'temporary',
      endDate: '2025-01-15',
      permissions: { approve: true, reject: true }
    }
  ]);

  // Filter and sort approvals
  const filteredApprovals = useCallback(() => {
    let filtered = [...approvals];

    // Apply filters
    if (filters?.department !== 'all') {
      filtered = filtered?.filter(approval => 
        approval?.requestor?.department?.toLowerCase() === filters?.department
      );
    }

    if (filters?.roomType !== 'all') {
      filtered = filtered?.filter(approval => 
        approval?.room?.name?.toLowerCase()?.includes(filters?.roomType)
      );
    }

    if (filters?.urgency !== 'all') {
      filtered = filtered?.filter(approval => approval?.priority === filters?.urgency);
    }

    if (filters?.status !== 'all') {
      filtered = filtered?.filter(approval => approval?.status === filters?.status);
    }

    if (filters?.requestor) {
      filtered = filtered?.filter(approval =>
        approval?.requestor?.name?.toLowerCase()?.includes(filters?.requestor?.toLowerCase()) ||
        approval?.requestor?.email?.toLowerCase()?.includes(filters?.requestor?.toLowerCase())
      );
    }

    if (filters?.showVipOnly) {
      filtered = filtered?.filter(approval => 
        approval?.requestor?.department === 'Executive' || approval?.priority === 'critical'
      );
    }

    if (filters?.showRecurring) {
      filtered = filtered?.filter(approval => approval?.isRecurring);
    }

    if (filters?.dateFrom) {
      filtered = filtered?.filter(approval => approval?.date >= filters?.dateFrom);
    }

    if (filters?.dateTo) {
      filtered = filtered?.filter(approval => approval?.date <= filters?.dateTo);
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      let aValue = a?.[sortConfig?.key];
      let bValue = b?.[sortConfig?.key];

      if (sortConfig?.key === 'requestor') {
        aValue = a?.requestor?.name;
        bValue = b?.requestor?.name;
      } else if (sortConfig?.key === 'room') {
        aValue = a?.room?.name;
        bValue = b?.room?.name;
      }

      if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [approvals, filters, sortConfig]);

  const displayedApprovals = filteredApprovals();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e?.ctrlKey && e?.key === 'a') {
        e?.preventDefault();
        setSelectedItems(displayedApprovals?.map(item => item?.id));
      } else if (e?.key === 'Escape') {
        setSelectedItems([]);
      } else if (e?.key === 'F1') {
        e?.preventDefault();
        if (selectedItems?.length > 0) handleBulkApprove();
      } else if (e?.key === 'F2') {
        e?.preventDefault();
        if (selectedItems?.length > 0) handleBulkReject();
      } else if (e?.key === 'F3') {
        e?.preventDefault();
        if (selectedItems?.length > 0) handleBulkRequestInfo();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedItems, displayedApprovals]);

  // Action handlers
  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleApprove = (id) => {
    setApprovals(prev => prev?.filter(approval => approval?.id !== id));
    setSelectedItems(prev => prev?.filter(item => item !== id));
    // In real app: API call to approve booking
  };

  const handleReject = (id) => {
    setApprovals(prev => prev?.filter(approval => approval?.id !== id));
    setSelectedItems(prev => prev?.filter(item => item !== id));
    // In real app: API call to reject booking
  };

  const handleRequestInfo = (id) => {
    // In real app: Open modal to request additional information
    console.log('Requesting more info for:', id);
  };

  const handleBulkApprove = () => {
    setApprovals(prev => prev?.filter(approval => !selectedItems?.includes(approval?.id)));
    setSelectedItems([]);
  };

  const handleBulkReject = () => {
    setApprovals(prev => prev?.filter(approval => !selectedItems?.includes(approval?.id)));
    setSelectedItems([]);
  };

  const handleBulkRequestInfo = () => {
    // In real app: Open bulk info request modal
    console.log('Requesting info for:', selectedItems);
  };

  const handleSavePreset = (name, filterConfig) => {
    // In real app: Save preset to backend
    console.log('Saving preset:', name, filterConfig);
  };

  const handleLoadPreset = (preset) => {
    setFilters(prev => ({ ...prev, ...preset?.filters }));
  };

  const handleCreateDelegation = (delegation) => {
    // In real app: Create delegation via API
    console.log('Creating delegation:', delegation);
    setShowDelegationPanel(false);
  };

  const handleRevokeDelegation = (id) => {
    // In real app: Revoke delegation via API
    console.log('Revoking delegation:', id);
  };

  return (
    <>
      <Helmet>
        <title>Booking Approval Queue - BrutalistBooker</title>
        <meta name="description" content="Review and approve premium room bookings and policy exceptions with rapid decision-making workflow interface." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header userRole="manager" />
        
        <main className="brutalist-transition">
          <div className="p-6 space-y-6">
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 style={{fontSize: '30px'}} className="font-heading font-900 mb-2">
                  BOOKING APPROVAL QUEUE
                </h1>
                <p className="text-muted-foreground">
                  Review and process premium room booking requests requiring managerial approval
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setShowDelegationPanel(true)}
                  iconName="UserCheck"
                  iconPosition="left"
                >
                  DELEGATION
                </Button>
                
                <Button
                  variant="default"
                  iconName="RefreshCw"
                  iconPosition="left"
                  onClick={() => window.location?.reload()}
                >
                  REFRESH QUEUE
                </Button>
              </div>
            </div>

            {/* Stats Overview */}
            <ApprovalStats stats={stats} />

            {/* Filters */}
            <ApprovalFilters
              filters={filters}
              onFiltersChange={setFilters}
              onSavePreset={handleSavePreset}
              savedPresets={savedPresets}
              onLoadPreset={handleLoadPreset}
            />

            {/* Bulk Actions Toolbar */}
            <BulkActionToolbar
              selectedCount={selectedItems?.length}
              onBulkApprove={handleBulkApprove}
              onBulkReject={handleBulkReject}
              onBulkRequestInfo={handleBulkRequestInfo}
              onClearSelection={() => setSelectedItems([])}
              totalCount={displayedApprovals?.length}
            />

            {/* Approval Table */}
            <ApprovalTable
              approvals={displayedApprovals}
              selectedItems={selectedItems}
              onSelectionChange={setSelectedItems}
              onApprove={handleApprove}
              onReject={handleReject}
              onRequestInfo={handleRequestInfo}
              onViewDetails={(id) => console.log('Viewing details for:', id)}
              sortConfig={sortConfig}
              onSort={handleSort}
            />

            {/* Results Summary */}
            <div className="flex items-center justify-between text-sm text-muted-foreground font-mono">
              <span>
                SHOWING {displayedApprovals?.length} OF {approvals?.length} APPROVALS
              </span>
              <span>
                LAST UPDATED: {new Date()?.toLocaleTimeString()}
              </span>
            </div>
          </div>
        </main>

        {/* Delegation Panel */}
        <DelegationPanel
          isOpen={showDelegationPanel}
          onClose={() => setShowDelegationPanel(false)}
          currentDelegations={currentDelegations}
          onCreateDelegation={handleCreateDelegation}
          onRevokeDelegation={handleRevokeDelegation}
        />
      </div>
    </>
  );
};

export default BookingApprovalQueue;