import React from 'react';
import Icon from '../../../components/AppIcon';

const ApprovalStats = ({ stats }) => {
  const statCards = [
    {
      id: 'pending',
      label: 'Pending Approvals',
      value: stats?.pending,
      icon: 'Clock',
      color: 'bg-primary text-primary-foreground',
      trend: stats?.pendingTrend
    },
    {
      id: 'overdue',
      label: 'Overdue Items',
      value: stats?.overdue,
      icon: 'AlertTriangle',
      color: 'bg-error text-error-foreground',
      trend: stats?.overdueTrend
    },
    {
      id: 'processed',
      label: 'Processed Today',
      value: stats?.processedToday,
      icon: 'CheckCircle',
      color: 'bg-success text-success-foreground',
      trend: stats?.processedTrend
    },
    {
      id: 'avgTime',
      label: 'Avg Response Time',
      value: `${stats?.avgResponseTime}h`,
      icon: 'Timer',
      color: 'bg-warning text-warning-foreground',
      trend: stats?.responseTrend
    }
  ];

  const getTrendIcon = (trend) => {
    if (trend > 0) return 'TrendingUp';
    if (trend < 0) return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = (trend, isGoodWhenUp = true) => {
    if (trend === 0) return 'text-muted-foreground';
    const isPositive = isGoodWhenUp ? trend > 0 : trend < 0;
    return isPositive ? 'text-success' : 'text-error';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {statCards?.map((stat) => (
        <div
          key={stat?.id}
          className="bg-card brutalist-border border-3 border-border p-4 hover:bg-muted brutalist-transition"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`w-10 h-10 ${stat?.color} brutalist-border border-2 flex items-center justify-center`}>
              <Icon name={stat?.icon} size={20} />
            </div>
            <div className={`flex items-center space-x-1 text-xs ${getTrendColor(
              stat?.trend, 
              stat?.id === 'processed' || stat?.id === 'avgTime'
            )}`}>
              <Icon name={getTrendIcon(stat?.trend)} size={14} />
              <span className="font-mono">
                {stat?.trend > 0 ? '+' : ''}{stat?.trend}%
              </span>
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="text-2xl font-heading font-900">
              {stat?.value}
            </div>
            <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
              {stat?.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ApprovalStats;