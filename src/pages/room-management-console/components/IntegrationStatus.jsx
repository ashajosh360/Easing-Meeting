import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const IntegrationStatus = ({ userRole }) => {
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const integrations = [
    {
      id: 'bms',
      name: 'Building Management System',
      type: 'BMS',
      status: 'connected',
      lastSync: '2025-01-06 05:56:00',
      health: 98,
      description: 'HVAC, lighting, and environmental controls',
      endpoint: 'https://bms.company.com/api',
      version: 'v2.1.3'
    },
    {
      id: 'occupancy',
      name: 'Occupancy Sensors',
      type: 'IoT',
      status: 'connected',
      lastSync: '2025-01-06 05:57:00',
      health: 95,
      description: 'Real-time room occupancy detection',
      endpoint: 'mqtt://sensors.company.com:1883',
      version: 'v1.8.2'
    },
    {
      id: 'exchange',
      name: 'Microsoft Exchange',
      type: 'Calendar',
      status: 'connected',
      lastSync: '2025-01-06 05:55:30',
      health: 100,
      description: 'Calendar synchronization and booking integration',
      endpoint: 'https://outlook.office365.com/api',
      version: 'Graph API v1.0'
    },
    {
      id: 'google',
      name: 'Google Workspace',
      type: 'Calendar',
      status: 'warning',
      lastSync: '2025-01-06 05:45:00',
      health: 85,
      description: 'Google Calendar and Meet integration',
      endpoint: 'https://www.googleapis.com/calendar/v3',
      version: 'v3'
    },
    {
      id: 'slack',
      name: 'Slack Notifications',
      type: 'Communication',
      status: 'connected',
      lastSync: '2025-01-06 05:56:45',
      health: 92,
      description: 'Booking notifications and alerts',
      endpoint: 'https://hooks.slack.com/services',
      version: 'v1.7.0'
    },
    {
      id: 'teams',
      name: 'Microsoft Teams',
      type: 'Communication',
      status: 'error',
      lastSync: '2025-01-06 04:30:00',
      health: 0,
      description: 'Teams meeting integration and notifications',
      endpoint: 'https://graph.microsoft.com/v1.0',
      version: 'Graph API v1.0'
    },
    {
      id: 'erp',
      name: 'Enterprise Resource Planning',
      type: 'ERP',
      status: 'connected',
      lastSync: '2025-01-06 05:50:00',
      health: 88,
      description: 'Cost center allocation and billing',
      endpoint: 'https://erp.company.com/api/v2',
      version: 'v2.4.1'
    },
    {
      id: 'ldap',
      name: 'Active Directory',
      type: 'Authentication',
      status: 'connected',
      lastSync: '2025-01-06 05:57:15',
      health: 99,
      description: 'User authentication and authorization',
      endpoint: 'ldaps://ad.company.com:636',
      version: 'LDAP v3'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      case 'disconnected': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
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

  const getHealthColor = (health) => {
    if (health >= 95) return 'text-success';
    if (health >= 80) return 'text-warning';
    return 'text-error';
  };

  const getHealthBarColor = (health) => {
    if (health >= 95) return 'bg-success';
    if (health >= 80) return 'bg-warning';
    return 'bg-error';
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'BMS': return 'Building';
      case 'IoT': return 'Wifi';
      case 'Calendar': return 'Calendar';
      case 'Communication': return 'MessageSquare';
      case 'ERP': return 'Database';
      case 'Authentication': return 'Shield';
      default: return 'Zap';
    }
  };

  const connectedCount = integrations?.filter(i => i?.status === 'connected')?.length;
  const warningCount = integrations?.filter(i => i?.status === 'warning')?.length;
  const errorCount = integrations?.filter(i => i?.status === 'error')?.length;
  const avgHealth = Math.round(integrations?.reduce((sum, i) => sum + i?.health, 0) / integrations?.length);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-700 text-2xl text-foreground">
            INTEGRATION STATUS
          </h2>
          <p className="text-muted-foreground mt-1">
            Monitor system health and external service connections
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" iconName="RefreshCw" iconPosition="left">
            Refresh
          </Button>
          {userRole === 'admin' && (
            <Button variant="default" iconName="Settings" iconPosition="left">
              Configure
            </Button>
          )}
        </div>
      </div>
      {/* Status Overview */}
      <div className="grid grid-cols-4 gap-4">
        <div className="p-4 bg-card brutalist-border border-border">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-mono font-700 text-success">{connectedCount}</div>
              <div className="text-sm text-muted-foreground">CONNECTED</div>
            </div>
            <Icon name="CheckCircle" size={24} className="text-success" />
          </div>
        </div>
        <div className="p-4 bg-card brutalist-border border-border">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-mono font-700 text-warning">{warningCount}</div>
              <div className="text-sm text-muted-foreground">WARNINGS</div>
            </div>
            <Icon name="AlertTriangle" size={24} className="text-warning" />
          </div>
        </div>
        <div className="p-4 bg-card brutalist-border border-border">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-mono font-700 text-error">{errorCount}</div>
              <div className="text-sm text-muted-foreground">ERRORS</div>
            </div>
            <Icon name="XCircle" size={24} className="text-error" />
          </div>
        </div>
        <div className="p-4 bg-card brutalist-border border-border">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-mono font-700 text-foreground">{avgHealth}%</div>
              <div className="text-sm text-muted-foreground">AVG HEALTH</div>
            </div>
            <Icon name="Activity" size={24} className="text-foreground" />
          </div>
        </div>
      </div>
      {/* Integration Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {integrations?.map((integration) => (
          <div
            key={integration?.id}
            className="p-6 bg-card brutalist-border border-border hover:bg-muted/50 brutalist-transition"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 brutalist-border ${
                  integration?.status === 'connected' ? 'bg-success border-success' :
                  integration?.status === 'warning' ? 'bg-warning border-warning' :
                  integration?.status === 'error'? 'bg-error border-error' : 'bg-muted border-border'
                }`}>
                  <Icon 
                    name={getTypeIcon(integration?.type)} 
                    size={20} 
                    className={
                      integration?.status === 'connected' ? 'text-success-foreground' :
                      integration?.status === 'warning' ? 'text-warning-foreground' :
                      integration?.status === 'error' ? 'text-error-foreground' :
                      'text-muted-foreground'
                    }
                  />
                </div>
                <div>
                  <h3 className="font-heading font-700 text-lg text-foreground">
                    {integration?.name}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-1 text-xs bg-secondary text-secondary-foreground brutalist-border border-secondary">
                      {integration?.type}
                    </span>
                    <span className="text-xs text-muted-foreground font-mono">
                      {integration?.version}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Icon 
                  name={getStatusIcon(integration?.status)} 
                  size={20} 
                  className={getStatusColor(integration?.status)}
                />
                <span className={`font-mono text-sm font-700 ${getStatusColor(integration?.status)}`}>
                  {integration?.status?.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground mb-4">
              {integration?.description}
            </p>

            {/* Health Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">Health</span>
                <span className={`font-mono text-sm font-700 ${getHealthColor(integration?.health)}`}>
                  {integration?.health}%
                </span>
              </div>
              <div className="w-full h-2 bg-muted brutalist-border border-border">
                <div
                  className={`h-full ${getHealthBarColor(integration?.health)}`}
                  style={{ width: `${integration?.health}%` }}
                />
              </div>
            </div>

            {/* Details */}
            <div className="space-y-2 text-xs text-muted-foreground font-mono">
              <div className="flex items-center justify-between">
                <span>ENDPOINT:</span>
                <span className="truncate ml-2">{integration?.endpoint}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>LAST SYNC:</span>
                <span>{new Date(integration.lastSync)?.toLocaleString()}</span>
              </div>
            </div>

            {/* Actions */}
            {userRole === 'admin' && (
              <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-border">
                <Button variant="ghost" size="sm" iconName="Settings" iconPosition="left">
                  Configure
                </Button>
                <Button variant="ghost" size="sm" iconName="RefreshCw" iconPosition="left">
                  Test
                </Button>
                <Button variant="ghost" size="sm" iconName="Eye" iconPosition="left">
                  Logs
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* System Information */}
      <div className="p-4 bg-muted brutalist-border border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Icon name="Server" size={20} className="text-muted-foreground" />
            <div>
              <span className="font-heading font-700 text-sm text-foreground">
                SYSTEM STATUS
              </span>
              <div className="text-xs text-muted-foreground font-mono">
                Last updated: {lastUpdate?.toLocaleString()}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success brutalist-border border-success" />
            <span className="text-sm font-mono text-success font-700">
              ALL SYSTEMS OPERATIONAL
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegrationStatus;