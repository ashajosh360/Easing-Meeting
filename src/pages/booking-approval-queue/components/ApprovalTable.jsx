import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ApprovalTable = ({ 
  approvals, 
  selectedItems, 
  onSelectionChange, 
  onApprove, 
  onReject, 
  onRequestInfo, 
  onViewDetails,
  sortConfig,
  onSort 
}) => {
  const [expandedRows, setExpandedRows] = useState(new Set());

  const toggleRowExpansion = (id) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded?.has(id)) {
      newExpanded?.delete(id);
    } else {
      newExpanded?.add(id);
    }
    setExpandedRows(newExpanded);
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      onSelectionChange(approvals?.map(item => item?.id));
    } else {
      onSelectionChange([]);
    }
  };

  const handleSelectItem = (id, checked) => {
    if (checked) {
      onSelectionChange([...selectedItems, id]);
    } else {
      onSelectionChange(selectedItems?.filter(item => item !== id));
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical': return 'bg-error text-error-foreground';
      case 'high': return 'bg-warning text-warning-foreground';
      case 'medium': return 'bg-primary text-primary-foreground';
      case 'low': return 'bg-muted text-muted-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'overdue': return 'bg-error text-error-foreground';
      case 'escalated': return 'bg-warning text-warning-foreground';
      case 'pending': return 'bg-primary text-primary-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01T${timeString}`)?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const isAllSelected = selectedItems?.length === approvals?.length && approvals?.length > 0;
  const isPartiallySelected = selectedItems?.length > 0 && selectedItems?.length < approvals?.length;

  return (
    <div className="bg-card brutalist-border border-3 border-border">
      {/* Table Header */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-3 border-border bg-muted">
              <th className="p-4 text-left">
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={isPartiallySelected}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="p-4 text-left min-w-[120px]">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSort('status')}
                  iconName={getSortIcon('status')}
                  iconPosition="right"
                  className="font-heading font-700 text-xs"
                >
                  STATUS
                </Button>
              </th>
              <th className="p-4 text-left min-w-[140px]">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSort('priority')}
                  iconName={getSortIcon('priority')}
                  iconPosition="right"
                  className="font-heading font-700 text-xs"
                >
                  PRIORITY
                </Button>
              </th>
              <th className="p-4 text-left min-w-[200px]">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSort('requestor')}
                  iconName={getSortIcon('requestor')}
                  iconPosition="right"
                  className="font-heading font-700 text-xs"
                >
                  REQUESTOR
                </Button>
              </th>
              <th className="p-4 text-left min-w-[150px]">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSort('room')}
                  iconName={getSortIcon('room')}
                  iconPosition="right"
                  className="font-heading font-700 text-xs"
                >
                  ROOM
                </Button>
              </th>
              <th className="p-4 text-left min-w-[120px]">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSort('date')}
                  iconName={getSortIcon('date')}
                  iconPosition="right"
                  className="font-heading font-700 text-xs"
                >
                  DATE
                </Button>
              </th>
              <th className="p-4 text-left min-w-[100px]">
                <span className="font-heading font-700 text-xs">TIME</span>
              </th>
              <th className="p-4 text-left min-w-[120px]">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSort('submitted')}
                  iconName={getSortIcon('submitted')}
                  iconPosition="right"
                  className="font-heading font-700 text-xs"
                >
                  SUBMITTED
                </Button>
              </th>
              <th className="p-4 text-center min-w-[200px]">
                <span className="font-heading font-700 text-xs">ACTIONS</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {approvals?.map((approval) => (
              <React.Fragment key={approval?.id}>
                <tr className={`border-b border-border hover:bg-muted brutalist-transition ${
                  selectedItems?.includes(approval?.id) ? 'bg-accent/10' : ''
                }`}>
                  <td className="p-4">
                    <Checkbox
                      checked={selectedItems?.includes(approval?.id)}
                      onChange={(e) => handleSelectItem(approval?.id, e?.target?.checked)}
                    />
                  </td>
                  <td className="p-4">
                    <span className={`inline-block px-2 py-1 text-xs font-bold brutalist-border border-2 ${getStatusColor(approval?.status)}`}>
                      {approval?.status?.toUpperCase()}
                    </span>
                    {approval?.isOverdue && (
                      <Icon name="AlertTriangle" size={16} className="ml-2 text-error inline" />
                    )}
                  </td>
                  <td className="p-4">
                    <span className={`inline-block px-2 py-1 text-xs font-bold brutalist-border border-2 ${getPriorityColor(approval?.priority)}`}>
                      {approval?.priority?.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-secondary brutalist-border border-2 border-secondary flex items-center justify-center">
                        <span className="text-xs font-bold text-secondary-foreground">
                          {approval?.requestor?.name?.split(' ')?.map(n => n?.[0])?.join('')}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-sm">{approval?.requestor?.name}</div>
                        <div className="text-xs text-muted-foreground">{approval?.requestor?.department}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div>
                      <div className="font-medium text-sm">{approval?.room?.name}</div>
                      <div className="text-xs text-muted-foreground">
                        Cap: {approval?.room?.capacity} | {approval?.room?.floor}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-mono text-sm">{formatDate(approval?.date)}</div>
                    {approval?.isRecurring && (
                      <div className="text-xs text-muted-foreground">RECURRING</div>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="font-mono text-sm">
                      {formatTime(approval?.startTime)} - {formatTime(approval?.endTime)}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-mono text-xs text-muted-foreground">
                      {formatDate(approval?.submittedAt)}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="success"
                        size="xs"
                        onClick={() => onApprove(approval?.id)}
                        iconName="Check"
                        iconPosition="left"
                      >
                        APPROVE
                      </Button>
                      <Button
                        variant="destructive"
                        size="xs"
                        onClick={() => onReject(approval?.id)}
                        iconName="X"
                        iconPosition="left"
                      >
                        REJECT
                      </Button>
                      <Button
                        variant="outline"
                        size="xs"
                        onClick={() => onRequestInfo(approval?.id)}
                        iconName="MessageSquare"
                        iconPosition="left"
                      >
                        INFO
                      </Button>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => toggleRowExpansion(approval?.id)}
                        iconName={expandedRows?.has(approval?.id) ? "ChevronUp" : "ChevronDown"}
                      />
                    </div>
                  </td>
                </tr>
                
                {/* Expanded Row Details */}
                {expandedRows?.has(approval?.id) && (
                  <tr className="border-b border-border bg-muted/50">
                    <td colSpan="9" className="p-4">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-heading font-700 text-sm mb-3">BOOKING DETAILS</h4>
                          <div className="space-y-2 text-sm">
                            <div><strong>Purpose:</strong> {approval?.purpose}</div>
                            <div><strong>Attendees:</strong> {approval?.attendeeCount} people</div>
                            <div><strong>Equipment:</strong> {approval?.equipment?.join(', ') || 'None'}</div>
                            <div><strong>Catering:</strong> {approval?.catering ? 'Required' : 'Not required'}</div>
                            {approval?.specialRequests && (
                              <div><strong>Special Requests:</strong> {approval?.specialRequests}</div>
                            )}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-heading font-700 text-sm mb-3">APPROVAL CONTEXT</h4>
                          <div className="space-y-2 text-sm">
                            <div><strong>Justification:</strong> {approval?.justification}</div>
                            <div><strong>Cost Center:</strong> {approval?.costCenter}</div>
                            <div><strong>Booking History:</strong> {approval?.requestor?.bookingHistory} previous bookings</div>
                            <div><strong>Compliance Score:</strong> {approval?.requestor?.complianceScore}%</div>
                            {approval?.escalationReason && (
                              <div><strong>Escalation Reason:</strong> {approval?.escalationReason}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
      {/* Empty State */}
      {approvals?.length === 0 && (
        <div className="p-12 text-center">
          <Icon name="CheckCircle" size={48} className="mx-auto mb-4 text-muted-foreground" />
          <h3 className="font-heading font-700 text-lg mb-2">NO PENDING APPROVALS</h3>
          <p className="text-muted-foreground">All booking requests have been processed.</p>
        </div>
      )}
    </div>
  );
};

export default ApprovalTable;