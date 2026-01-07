import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SystemStatusCard = ({ 
  integration, 
  onViewDetails, 
  onRestart, 
  onTestConnection 
}) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy': return 'bg-success border-success text-success-foreground';
      case 'warning': return 'bg-warning border-warning text-warning-foreground';
      case 'error': return 'bg-error border-error text-error-foreground';
      case 'maintenance': return 'bg-secondary border-secondary text-secondary-foreground';
      default: return 'bg-muted border-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      case 'maintenance': return 'Settings';
      default: return 'Circle';
    }
  };

  const formatUptime = (uptime) => {
    return `${uptime?.toFixed(2)}%`;
  };

  const formatLastSync = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  return (
    <div className="bg-card brutalist-border border-border brutalist-shadow p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-4 h-4 brutalist-border ${getStatusColor(integration?.status)}`} />
          <div>
            <h3 className="font-heading font-700 text-lg text-card-foreground">
              {integration?.name}
            </h3>
            <p className="text-sm text-muted-foreground font-mono uppercase">
              {integration?.type}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onTestConnection(integration?.id)}
            className="brutalist-border border-transparent hover:border-border"
          >
            <Icon name="Zap" size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRestart(integration?.id)}
            className="brutalist-border border-transparent hover:border-border"
          >
            <Icon name="RotateCcw" size={16} />
          </Button>
        </div>
      </div>
      {/* Status Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-muted p-3 brutalist-border border-border">
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1">
            UPTIME
          </div>
          <div className="font-data text-lg text-foreground">
            {formatUptime(integration?.uptime)}
          </div>
        </div>
        <div className="bg-muted p-3 brutalist-border border-border">
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1">
            RESPONSE TIME
          </div>
          <div className="font-data text-lg text-foreground">
            {integration?.responseTime}ms
          </div>
        </div>
      </div>
      {/* Sync Information */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between items-center">
          <span className="text-sm font-mono text-muted-foreground">LAST SYNC:</span>
          <span className="text-sm font-data text-foreground">
            {formatLastSync(integration?.lastSync)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-mono text-muted-foreground">ERRORS (24H):</span>
          <span className={`text-sm font-data ${integration?.errorCount > 0 ? 'text-error' : 'text-success'}`}>
            {integration?.errorCount}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm font-mono text-muted-foreground">DATA SYNC:</span>
          <span className="text-sm font-data text-foreground">
            {integration?.syncFrequency}
          </span>
        </div>
      </div>
      {/* Status Message */}
      {integration?.statusMessage && (
        <div className="bg-muted p-3 brutalist-border border-border mb-4">
          <div className="flex items-start space-x-2">
            <Icon 
              name={getStatusIcon(integration?.status)} 
              size={16} 
              className={integration?.status === 'error' ? 'text-error' : 'text-muted-foreground'} 
            />
            <p className="text-sm text-foreground flex-1">
              {integration?.statusMessage}
            </p>
          </div>
        </div>
      )}
      {/* Actions */}
      <div className="flex space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewDetails(integration?.id)}
          className="flex-1 brutalist-border border-border hover:border-primary"
        >
          <Icon name="Eye" size={16} className="mr-2" />
          VIEW DETAILS
        </Button>
        {integration?.status === 'error' && (
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onRestart(integration?.id)}
            className="brutalist-border border-error"
          >
            <Icon name="RefreshCw" size={16} className="mr-2" />
            RESTART
          </Button>
        )}
      </div>
    </div>
  );
};

export default SystemStatusCard;