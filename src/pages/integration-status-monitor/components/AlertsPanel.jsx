import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertsPanel = ({ alerts, onDismissAlert, onConfigureAlert, onCreateAlert }) => {
  const [selectedAlert, setSelectedAlert] = useState(null);

  const alertTypes = {
    'integration_down': {
      icon: 'XCircle',
      color: 'text-error bg-error/10 border-error',
      label: 'INTEGRATION DOWN'
    },
    'performance_degradation': {
      icon: 'TrendingDown',
      color: 'text-warning bg-warning/10 border-warning',
      label: 'PERFORMANCE ISSUE'
    },
    'sync_delay': {
      icon: 'Clock',
      color: 'text-accent bg-accent/10 border-accent',
      label: 'SYNC DELAY'
    },
    'authentication_failure': {
      icon: 'Shield',
      color: 'text-error bg-error/10 border-error',
      label: 'AUTH FAILURE'
    },
    'quota_exceeded': {
      icon: 'AlertTriangle',
      color: 'text-warning bg-warning/10 border-warning',
      label: 'QUOTA EXCEEDED'
    }
  };

  const priorityColors = {
    critical: 'text-error',
    high: 'text-warning',
    medium: 'text-accent',
    low: 'text-muted-foreground'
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

  const getTimeSince = (timestamp) => {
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

  const activeAlerts = alerts?.filter(alert => !alert?.dismissed);
  const criticalAlerts = activeAlerts?.filter(alert => alert?.priority === 'critical');

  return (
    <div className="space-y-6">
      {/* Alert Summary */}
      <div className="bg-card brutalist-border border-border brutalist-shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-700 text-xl text-card-foreground">
            ACTIVE ALERTS
          </h2>
          <Button
            variant="outline"
            size="sm"
            onClick={onCreateAlert}
            className="brutalist-border border-border hover:border-primary"
          >
            <Icon name="Plus" size={16} className="mr-2" />
            NEW ALERT
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-error/10 p-4 brutalist-border border-error">
            <div className="flex items-center justify-between">
              <Icon name="AlertCircle" size={24} className="text-error" />
              <div className="text-right">
                <div className="font-data text-2xl text-error">
                  {criticalAlerts?.length}
                </div>
                <div className="text-xs font-mono text-error uppercase">
                  CRITICAL
                </div>
              </div>
            </div>
          </div>
          <div className="bg-warning/10 p-4 brutalist-border border-warning">
            <div className="flex items-center justify-between">
              <Icon name="AlertTriangle" size={24} className="text-warning" />
              <div className="text-right">
                <div className="font-data text-2xl text-warning">
                  {activeAlerts?.filter(a => a?.priority === 'high')?.length}
                </div>
                <div className="text-xs font-mono text-warning uppercase">
                  HIGH
                </div>
              </div>
            </div>
          </div>
          <div className="bg-accent/10 p-4 brutalist-border border-accent">
            <div className="flex items-center justify-between">
              <Icon name="Info" size={24} className="text-accent" />
              <div className="text-right">
                <div className="font-data text-2xl text-accent">
                  {activeAlerts?.filter(a => a?.priority === 'medium')?.length}
                </div>
                <div className="text-xs font-mono text-accent uppercase">
                  MEDIUM
                </div>
              </div>
            </div>
          </div>
          <div className="bg-muted p-4 brutalist-border border-border">
            <div className="flex items-center justify-between">
              <Icon name="Minus" size={24} className="text-muted-foreground" />
              <div className="text-right">
                <div className="font-data text-2xl text-muted-foreground">
                  {activeAlerts?.filter(a => a?.priority === 'low')?.length}
                </div>
                <div className="text-xs font-mono text-muted-foreground uppercase">
                  LOW
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Alert List */}
      <div className="bg-card brutalist-border border-border brutalist-shadow">
        <div className="p-6 border-b-3 border-border">
          <h3 className="font-heading font-700 text-lg text-card-foreground">
            ALERT NOTIFICATIONS
          </h3>
        </div>

        <div className="max-h-96 overflow-y-auto">
          {activeAlerts?.length === 0 ? (
            <div className="p-8 text-center">
              <Icon name="CheckCircle" size={48} className="mx-auto mb-4 text-success" />
              <p className="text-lg font-heading text-muted-foreground">
                NO ACTIVE ALERTS
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                All systems are operating normally
              </p>
            </div>
          ) : (
            <div className="divide-y-3 divide-border">
              {activeAlerts?.map((alert) => {
                const alertType = alertTypes?.[alert?.type] || alertTypes?.['integration_down'];
                return (
                  <div 
                    key={alert?.id} 
                    className={`p-4 hover:bg-muted/50 brutalist-transition cursor-pointer ${
                      selectedAlert?.id === alert?.id ? 'bg-muted' : ''
                    }`}
                    onClick={() => setSelectedAlert(selectedAlert?.id === alert?.id ? null : alert)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <Icon 
                          name={alertType?.icon} 
                          size={20} 
                          className={alertType?.color?.split(' ')?.[0]} 
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className={`px-2 py-1 brutalist-border text-xs font-mono uppercase ${alertType?.color}`}>
                              {alertType?.label}
                            </span>
                            <span className={`text-xs font-mono uppercase ${priorityColors?.[alert?.priority]}`}>
                              {alert?.priority}
                            </span>
                          </div>
                          <h4 className="font-heading font-700 text-foreground mb-1">
                            {alert?.title}
                          </h4>
                          <p className="text-sm text-muted-foreground mb-2">
                            {alert?.message}
                          </p>
                          <div className="flex items-center space-x-4 text-xs font-mono text-muted-foreground">
                            <span>SYSTEM: {alert?.system}</span>
                            <span>TIME: {getTimeSince(alert?.timestamp)}</span>
                            {alert?.affectedUsers && (
                              <span>USERS: {alert?.affectedUsers}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e?.stopPropagation();
                            onConfigureAlert(alert?.id);
                          }}
                          className="brutalist-border border-transparent hover:border-border"
                        >
                          <Icon name="Settings" size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e?.stopPropagation();
                            onDismissAlert(alert?.id);
                          }}
                          className="brutalist-border border-transparent hover:border-border"
                        >
                          <Icon name="X" size={16} />
                        </Button>
                      </div>
                    </div>
                    {/* Expanded Details */}
                    {selectedAlert?.id === alert?.id && (
                      <div className="mt-4 pt-4 border-t-3 border-border">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="text-xs font-mono text-muted-foreground uppercase">
                              ALERT DETAILS
                            </div>
                            <div className="bg-muted p-3 brutalist-border border-border">
                              <div className="space-y-1 text-sm">
                                <div><strong>Alert ID:</strong> {alert?.id}</div>
                                <div><strong>Created:</strong> {formatTimestamp(alert?.timestamp)}</div>
                                <div><strong>Source:</strong> {alert?.source}</div>
                                <div><strong>Escalation:</strong> {alert?.escalationLevel}</div>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="text-xs font-mono text-muted-foreground uppercase">
                              RECOMMENDED ACTIONS
                            </div>
                            <div className="bg-muted p-3 brutalist-border border-border">
                              <ul className="text-sm space-y-1">
                                {alert?.recommendedActions?.map((action, index) => (
                                  <li key={index} className="flex items-start space-x-2">
                                    <span className="text-accent">•</span>
                                    <span>{action}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      {/* Alert Configuration Panel */}
      <div className="bg-card brutalist-border border-border brutalist-shadow p-6">
        <h3 className="font-heading font-700 text-lg text-card-foreground mb-4">
          ALERT CONFIGURATION
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-muted p-4 brutalist-border border-border">
            <div className="text-xs font-mono text-muted-foreground uppercase mb-2">
              EMAIL NOTIFICATIONS
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Enabled</span>
              <div className="w-4 h-4 bg-success brutalist-border border-success" />
            </div>
          </div>
          <div className="bg-muted p-4 brutalist-border border-border">
            <div className="text-xs font-mono text-muted-foreground uppercase mb-2">
              SLACK INTEGRATION
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Enabled</span>
              <div className="w-4 h-4 bg-success brutalist-border border-success" />
            </div>
          </div>
          <div className="bg-muted p-4 brutalist-border border-border">
            <div className="text-xs font-mono text-muted-foreground uppercase mb-2">
              SMS ALERTS
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Critical Only</span>
              <div className="w-4 h-4 bg-warning brutalist-border border-warning" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertsPanel;