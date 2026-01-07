import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const IntegrationStatusPanel = () => {
  const [integrations, setIntegrations] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    // Mock integration status data
    const mockIntegrations = [
      {
        id: 'email_server',
        name: 'Email Server',
        type: 'SMTP',
        status: 'connected',
        endpoint: 'smtp.company.com:587',
        lastCheck: new Date(Date.now() - 120000),
        responseTime: 145,
        successRate: 99.2,
        dailyVolume: 1247,
        errors: []
      },
      {
        id: 'slack_workspace',
        name: 'Slack Workspace',
        type: 'Webhook',
        status: 'connected',
        endpoint: 'hooks.slack.com/services/...',
        lastCheck: new Date(Date.now() - 60000),
        responseTime: 89,
        successRate: 98.7,
        dailyVolume: 342,
        errors: []
      },
      {
        id: 'sms_gateway',
        name: 'SMS Gateway',
        type: 'API',
        status: 'warning',
        endpoint: 'api.sms-provider.com',
        lastCheck: new Date(Date.now() - 300000),
        responseTime: 2340,
        successRate: 94.1,
        dailyVolume: 89,
        errors: ['Rate limit approaching', 'High response time']
      },
      {
        id: 'push_service',
        name: 'Push Notification Service',
        type: 'FCM',
        status: 'error',
        endpoint: 'fcm.googleapis.com',
        lastCheck: new Date(Date.now() - 900000),
        responseTime: null,
        successRate: 0,
        dailyVolume: 0,
        errors: ['Connection timeout', 'Authentication failed']
      }
    ];

    setIntegrations(mockIntegrations);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'text-success bg-success';
      case 'warning': return 'text-warning bg-warning';
      case 'error': return 'text-error bg-error';
      case 'disconnected': return 'text-muted bg-muted';
      default: return 'text-muted bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      case 'disconnected': return 'Circle';
      default: return 'Circle';
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return timestamp?.toLocaleDateString();
  };

  const refreshStatus = () => {
    setLastUpdated(new Date());
    // In real app, would trigger API call to refresh integration status
  };

  const testConnection = (integrationId) => {
    // In real app, would trigger connection test
    console.log(`Testing connection for ${integrationId}`);
  };

  return (
    <div className="bg-card brutalist-border border-3 border-border">
      <div className="p-4 border-b-3 border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={20} className="text-foreground" />
            <h2 className="font-heading font-700 text-lg text-foreground">INTEGRATION STATUS</h2>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono text-muted-foreground">
              Last updated: {formatTimestamp(lastUpdated)}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={refreshStatus}
              className="brutalist-border border-transparent hover:border-border"
            >
              <Icon name="RefreshCw" size={14} />
            </Button>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {integrations?.map((integration) => (
            <div
              key={integration?.id}
              className="bg-background brutalist-border border-border p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={getStatusIcon(integration?.status)} 
                    size={20} 
                    className={getStatusColor(integration?.status)?.split(' ')?.[0]}
                  />
                  <div>
                    <h3 className="font-heading font-700 text-sm text-foreground">
                      {integration?.name}
                    </h3>
                    <p className="text-xs font-mono text-muted-foreground">
                      {integration?.type}
                    </p>
                  </div>
                </div>
                <div className={`px-2 py-1 brutalist-border text-xs font-mono font-700 uppercase ${getStatusColor(integration?.status)}`}>
                  {integration?.status}
                </div>
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Endpoint:</span>
                  <span className="font-mono text-foreground truncate ml-2">
                    {integration?.endpoint}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Last Check:</span>
                  <span className="font-mono text-foreground">
                    {formatTimestamp(integration?.lastCheck)}
                  </span>
                </div>
                {integration?.responseTime && (
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Response Time:</span>
                    <span className="font-mono text-foreground">
                      {integration?.responseTime}ms
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Success Rate:</span>
                  <span className="font-mono text-foreground">
                    {integration?.successRate}%
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Daily Volume:</span>
                  <span className="font-mono text-foreground">
                    {integration?.dailyVolume?.toLocaleString()}
                  </span>
                </div>
              </div>

              {integration?.errors?.length > 0 && (
                <div className="mb-3">
                  <h4 className="text-xs font-heading font-700 text-error mb-1">ERRORS:</h4>
                  <div className="space-y-1">
                    {integration?.errors?.map((error, index) => (
                      <div key={index} className="text-xs text-error bg-error/10 p-2 brutalist-border border-error">
                        {error}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => testConnection(integration?.id)}
                  className="flex-1 brutalist-border border-border hover:border-primary"
                >
                  <Icon name="Zap" size={14} className="mr-1" />
                  TEST
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="brutalist-border border-transparent hover:border-border"
                >
                  <Icon name="Settings" size={14} />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Overall System Health */}
        <div className="mt-6 p-4 bg-muted brutalist-border border-border">
          <h3 className="font-heading font-700 text-sm text-foreground mb-3">SYSTEM HEALTH OVERVIEW</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-heading font-900 text-success">
                {integrations?.filter(i => i?.status === 'connected')?.length}
              </div>
              <div className="text-xs font-mono text-muted-foreground">CONNECTED</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-heading font-900 text-warning">
                {integrations?.filter(i => i?.status === 'warning')?.length}
              </div>
              <div className="text-xs font-mono text-muted-foreground">WARNING</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-heading font-900 text-error">
                {integrations?.filter(i => i?.status === 'error')?.length}
              </div>
              <div className="text-xs font-mono text-muted-foreground">ERROR</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-heading font-900 text-foreground">
                {integrations?.reduce((sum, i) => sum + i?.dailyVolume, 0)?.toLocaleString()}
              </div>
              <div className="text-xs font-mono text-muted-foreground">DAILY TOTAL</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegrationStatusPanel;