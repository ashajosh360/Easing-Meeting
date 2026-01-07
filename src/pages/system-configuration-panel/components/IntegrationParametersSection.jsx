import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const IntegrationParametersSection = ({ onSave, onReset }) => {
  const [integrations, setIntegrations] = useState([
    {
      id: 'exchange',
      name: 'Microsoft Exchange',
      type: 'Calendar',
      status: 'connected',
      lastSync: '2025-01-06T05:45:00Z',
      enabled: true,
      config: {
        serverUrl: 'https://outlook.office365.com/EWS/Exchange.asmx',
        syncInterval: '15',
        autoSync: true,
        bidirectional: true
      }
    },
    {
      id: 'google-calendar',
      name: 'Google Calendar',
      type: 'Calendar',
      status: 'connected',
      lastSync: '2025-01-06T05:50:00Z',
      enabled: true,
      config: {
        apiKey: '••••••••••••••••',
        syncInterval: '10',
        autoSync: true,
        bidirectional: false
      }
    },
    {
      id: 'slack',
      name: 'Slack Workspace',
      type: 'Communication',
      status: 'connected',
      lastSync: '2025-01-06T06:00:00Z',
      enabled: true,
      config: {
        webhookUrl: 'https://hooks.slack.com/services/••••••••••',
        channel: '#room-bookings',
        notifications: true,
        mentions: false
      }
    },
    {
      id: 'building-mgmt',
      name: 'Building Management System',
      type: 'IoT',
      status: 'error',
      lastSync: '2025-01-06T04:30:00Z',
      enabled: false,
      config: {
        endpoint: 'https://bms.company.com/api/v1',
        apiKey: '••••••••••••••••',
        syncInterval: '5',
        sensors: true
      }
    },
    {
      id: 'active-directory',
      name: 'Active Directory',
      type: 'Authentication',
      status: 'connected',
      lastSync: '2025-01-06T05:55:00Z',
      enabled: true,
      config: {
        ldapUrl: 'ldap://dc.company.com:389',
        baseDn: 'DC=company,DC=com',
        syncUsers: true,
        syncGroups: true
      }
    },
    {
      id: 'teams',
      name: 'Microsoft Teams',
      type: 'Communication',
      status: 'disconnected',
      lastSync: null,
      enabled: false,
      config: {
        tenantId: '',
        clientId: '',
        autoJoin: false,
        recordMeetings: false
      }
    }
  ]);

  const [selectedIntegration, setSelectedIntegration] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const syncIntervalOptions = [
    { value: "5", label: "5 minutes" },
    { value: "10", label: "10 minutes" },
    { value: "15", label: "15 minutes" },
    { value: "30", label: "30 minutes" },
    { value: "60", label: "1 hour" }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'text-success';
      case 'error': return 'text-error';
      case 'disconnected': return 'text-muted-foreground';
      default: return 'text-warning';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected': return 'CheckCircle';
      case 'error': return 'XCircle';
      case 'disconnected': return 'Circle';
      default: return 'AlertCircle';
    }
  };

  const handleIntegrationToggle = (id, enabled) => {
    setIntegrations(prev => prev?.map(integration => 
      integration?.id === id ? { ...integration, enabled } : integration
    ));
    setHasChanges(true);
  };

  const handleConfigChange = (id, key, value) => {
    setIntegrations(prev => prev?.map(integration => 
      integration?.id === id 
        ? { ...integration, config: { ...integration?.config, [key]: value } }
        : integration
    ));
    setHasChanges(true);
  };

  const handleTestConnection = async (integration) => {
    setTestResult({ id: integration?.id, status: 'testing' });
    
    // Simulate API call
    setTimeout(() => {
      const success = Math.random() > 0.3; // 70% success rate
      setTestResult({ 
        id: integration?.id, 
        status: success ? 'success' : 'error',
        message: success 
          ? `Connection to ${integration?.name} successful`
          : `Failed to connect to ${integration?.name}. Check configuration.`
      });
      setTimeout(() => setTestResult(null), 5000);
    }, 2000);
  };

  const handleSyncNow = async (integration) => {
    setTestResult({ id: integration?.id, status: 'syncing' });
    
    // Simulate sync
    setTimeout(() => {
      setIntegrations(prev => prev?.map(int => 
        int?.id === integration?.id 
          ? { ...int, lastSync: new Date()?.toISOString() }
          : int
      ));
      setTestResult({ 
        id: integration?.id, 
        status: 'synced',
        message: `${integration?.name} synchronized successfully`
      });
      setTimeout(() => setTestResult(null), 3000);
    }, 3000);
  };

  const formatLastSync = (timestamp) => {
    if (!timestamp) return 'Never';
    const date = new Date(timestamp);
    const now = new Date();
    const diffMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
    return date?.toLocaleDateString();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-700 text-2xl text-foreground">
            INTEGRATION PARAMETERS
          </h2>
          <p className="text-muted-foreground mt-2">
            Manage external system connections and synchronization settings
          </p>
        </div>
        <div className="flex items-center space-x-3">
          {hasChanges && (
            <div className="flex items-center space-x-2 px-3 py-1 bg-warning text-warning-foreground brutalist-border border-warning">
              <Icon name="AlertTriangle" size={16} />
              <span className="text-sm font-medium">UNSAVED CHANGES</span>
            </div>
          )}
          <Button
            variant="outline"
            onClick={onReset}
            disabled={!hasChanges}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset
          </Button>
          <Button
            variant="default"
            onClick={() => onSave(integrations)}
            disabled={!hasChanges}
            iconName="Save"
            iconPosition="left"
          >
            Save Changes
          </Button>
        </div>
      </div>
      {/* Test Results */}
      {testResult && (
        <div className={`p-4 brutalist-border ${
          testResult?.status === 'success' || testResult?.status === 'synced' ? 'bg-success border-success text-success-foreground' :
          testResult?.status === 'error' ? 'bg-error border-error text-error-foreground' :
          'bg-warning border-warning text-warning-foreground'
        }`}>
          <div className="flex items-center space-x-2">
            <Icon 
              name={
                testResult?.status === 'success' || testResult?.status === 'synced' ? 'CheckCircle' : 
                testResult?.status === 'error' ? 'XCircle' : 'Clock'
              } 
              size={16} 
            />
            <span className="font-medium">
              {testResult?.status === 'testing' ? 'Testing connection...' :
               testResult?.status === 'syncing' ? 'Synchronizing data...' :
               testResult?.message}
            </span>
          </div>
        </div>
      )}
      {/* Integrations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {integrations?.map((integration) => (
          <div key={integration?.id} className="bg-card brutalist-border border-border p-6">
            {/* Integration Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 brutalist-border ${
                  integration?.status === 'connected' ? 'bg-success border-success' :
                  integration?.status === 'error'? 'bg-error border-error' : 'bg-muted border-muted'
                }`} />
                <div>
                  <h3 className="font-heading font-700 text-lg text-foreground">
                    {integration?.name}
                  </h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-sm text-muted-foreground">{integration?.type}</span>
                    <span className="text-xs">•</span>
                    <span className={`text-sm font-medium ${getStatusColor(integration?.status)}`}>
                      {integration?.status?.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
              <Checkbox
                checked={integration?.enabled}
                onChange={(e) => handleIntegrationToggle(integration?.id, e?.target?.checked)}
              />
            </div>

            {/* Last Sync */}
            <div className="flex items-center justify-between mb-4 p-3 bg-muted">
              <span className="text-sm text-muted-foreground">Last Sync:</span>
              <span className="text-sm font-medium">{formatLastSync(integration?.lastSync)}</span>
            </div>

            {/* Configuration */}
            {integration?.enabled && (
              <div className="space-y-4 mb-4">
                {integration?.type === 'Calendar' && (
                  <>
                    <Select
                      label="Sync Interval"
                      options={syncIntervalOptions}
                      value={integration?.config?.syncInterval}
                      onChange={(value) => handleConfigChange(integration?.id, 'syncInterval', value)}
                    />
                    <div className="flex space-x-4">
                      <Checkbox
                        label="Auto Sync"
                        checked={integration?.config?.autoSync}
                        onChange={(e) => handleConfigChange(integration?.id, 'autoSync', e?.target?.checked)}
                      />
                      {integration?.id === 'exchange' && (
                        <Checkbox
                          label="Bidirectional"
                          checked={integration?.config?.bidirectional}
                          onChange={(e) => handleConfigChange(integration?.id, 'bidirectional', e?.target?.checked)}
                        />
                      )}
                    </div>
                  </>
                )}

                {integration?.type === 'Communication' && integration?.id === 'slack' && (
                  <>
                    <Input
                      label="Channel"
                      value={integration?.config?.channel}
                      onChange={(e) => handleConfigChange(integration?.id, 'channel', e?.target?.value)}
                      placeholder="#room-bookings"
                    />
                    <div className="flex space-x-4">
                      <Checkbox
                        label="Notifications"
                        checked={integration?.config?.notifications}
                        onChange={(e) => handleConfigChange(integration?.id, 'notifications', e?.target?.checked)}
                      />
                      <Checkbox
                        label="Mentions"
                        checked={integration?.config?.mentions}
                        onChange={(e) => handleConfigChange(integration?.id, 'mentions', e?.target?.checked)}
                      />
                    </div>
                  </>
                )}

                {integration?.type === 'IoT' && (
                  <>
                    <Select
                      label="Sync Interval"
                      options={syncIntervalOptions}
                      value={integration?.config?.syncInterval}
                      onChange={(value) => handleConfigChange(integration?.id, 'syncInterval', value)}
                    />
                    <Checkbox
                      label="Sensor Data"
                      checked={integration?.config?.sensors}
                      onChange={(e) => handleConfigChange(integration?.id, 'sensors', e?.target?.checked)}
                    />
                  </>
                )}

                {integration?.type === 'Authentication' && (
                  <div className="flex space-x-4">
                    <Checkbox
                      label="Sync Users"
                      checked={integration?.config?.syncUsers}
                      onChange={(e) => handleConfigChange(integration?.id, 'syncUsers', e?.target?.checked)}
                    />
                    <Checkbox
                      label="Sync Groups"
                      checked={integration?.config?.syncGroups}
                      onChange={(e) => handleConfigChange(integration?.id, 'syncGroups', e?.target?.checked)}
                    />
                  </div>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleTestConnection(integration)}
                disabled={!integration?.enabled || testResult?.id === integration?.id}
                iconName="Zap"
                iconPosition="left"
              >
                Test
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSyncNow(integration)}
                disabled={!integration?.enabled || integration?.status !== 'connected' || testResult?.id === integration?.id}
                iconName="RefreshCw"
                iconPosition="left"
              >
                Sync Now
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedIntegration(integration)}
                iconName="Settings"
                iconPosition="left"
              >
                Configure
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Integration Health Summary */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Activity" size={20} className="mr-2" />
          INTEGRATION HEALTH
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-heading font-900 text-success mb-2">
              {integrations?.filter(i => i?.status === 'connected')?.length}
            </div>
            <div className="text-sm text-muted-foreground">CONNECTED</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-heading font-900 text-error mb-2">
              {integrations?.filter(i => i?.status === 'error')?.length}
            </div>
            <div className="text-sm text-muted-foreground">ERRORS</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-heading font-900 text-muted-foreground mb-2">
              {integrations?.filter(i => i?.status === 'disconnected')?.length}
            </div>
            <div className="text-sm text-muted-foreground">DISABLED</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegrationParametersSection;