import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SystemStatusCard from './components/SystemStatusCard';
import ErrorLogPanel from './components/ErrorLogPanel';
import PerformanceMetrics from './components/PerformanceMetrics';
import AlertsPanel from './components/AlertsPanel';

const IntegrationStatusMonitor = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h');
  const [refreshInterval, setRefreshInterval] = useState(30);
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Mock integration data
  const [integrations] = useState([
    {
      id: 'exchange-calendar',
      name: 'Microsoft Exchange',
      type: 'Calendar Integration',
      status: 'healthy',
      uptime: 99.8,
      responseTime: 245,
      lastSync: new Date(Date.now() - 300000),
      errorCount: 0,
      syncFrequency: 'Every 5 minutes',
      statusMessage: 'All calendar synchronization operations running normally'
    },
    {
      id: 'google-calendar',
      name: 'Google Calendar',
      type: 'Calendar Integration',
      status: 'warning',
      uptime: 97.2,
      responseTime: 890,
      lastSync: new Date(Date.now() - 900000),
      errorCount: 3,
      syncFrequency: 'Every 10 minutes',
      statusMessage: 'Experiencing intermittent API rate limiting - performance degraded'
    },
    {
      id: 'active-directory',
      name: 'Active Directory',
      type: 'Authentication',
      status: 'healthy',
      uptime: 99.9,
      responseTime: 120,
      lastSync: new Date(Date.now() - 60000),
      errorCount: 0,
      syncFrequency: 'Real-time',
      statusMessage: 'User authentication and directory services operational'
    },
    {
      id: 'building-management',
      name: 'Building Management System',
      type: 'IoT Integration',
      status: 'error',
      uptime: 85.4,
      responseTime: 2400,
      lastSync: new Date(Date.now() - 3600000),
      errorCount: 12,
      syncFrequency: 'Every 15 minutes',
      statusMessage: 'Connection timeout errors - sensor data synchronization failed'
    },
    {
      id: 'occupancy-sensors',
      name: 'Occupancy Sensors',
      type: 'IoT Integration',
      status: 'maintenance',
      uptime: 0,
      responseTime: 0,
      lastSync: new Date(Date.now() - 7200000),
      errorCount: 0,
      syncFrequency: 'Every 2 minutes',
      statusMessage: 'Scheduled maintenance - sensors offline for firmware update'
    },
    {
      id: 'slack-notifications',
      name: 'Slack Integration',
      type: 'Notification Service',
      status: 'healthy',
      uptime: 98.7,
      responseTime: 340,
      lastSync: new Date(Date.now() - 180000),
      errorCount: 1,
      syncFrequency: 'Real-time',
      statusMessage: 'Notification delivery operational with minor delays'
    },
    {
      id: 'email-service',
      name: 'Email Service',
      type: 'Notification Service',
      status: 'healthy',
      uptime: 99.5,
      responseTime: 180,
      lastSync: new Date(Date.now() - 120000),
      errorCount: 0,
      syncFrequency: 'Real-time',
      statusMessage: 'Email notifications and reminders functioning normally'
    },
    {
      id: 'video-conferencing',
      name: 'Video Conferencing API',
      type: 'Meeting Integration',
      status: 'warning',
      uptime: 96.8,
      responseTime: 650,
      lastSync: new Date(Date.now() - 600000),
      errorCount: 5,
      syncFrequency: 'On-demand',
      statusMessage: 'Room booking integration experiencing occasional timeouts'
    }
  ]);

  // Mock error log data
  const [errorLogs] = useState([
    {
      id: 'error-001',
      timestamp: new Date(Date.now() - 1800000),
      system: 'Building Management System',
      severity: 'critical',
      message: 'Connection timeout while attempting to sync sensor data',
      code: 'BMS_TIMEOUT_001',
      count: 8,
      lastOccurrence: new Date(Date.now() - 300000),
      details: `HTTP 408 Request Timeout\nEndpoint: /api/sensors/status\nTimeout: 30000ms\nRetry attempts: 3\nLast successful sync: 2025-01-06 04:45:12`,
      resolution: 'Check network connectivity to BMS server. Verify firewall rules allow outbound connections on port 8443.'
    },
    {
      id: 'error-002',
      timestamp: new Date(Date.now() - 3600000),
      system: 'Google Calendar',
      severity: 'high',
      message: 'API rate limit exceeded for calendar synchronization',
      code: 'GCAL_RATE_LIMIT_429',
      count: 15,
      lastOccurrence: new Date(Date.now() - 900000),
      details: `HTTP 429 Too Many Requests\nQuota exceeded: 100 requests per 100 seconds\nCurrent rate: 120 requests per 100 seconds\nReset time: 2025-01-06 06:15:00`,
      resolution: 'Implement exponential backoff strategy. Consider upgrading to higher API quota tier.'
    },
    {
      id: 'error-003',
      timestamp: new Date(Date.now() - 7200000),
      system: 'Video Conferencing API',
      severity: 'medium',
      message: 'Failed to create meeting room for booking ID 12345',
      code: 'VID_CONF_CREATE_500',
      count: 3,
      lastOccurrence: new Date(Date.now() - 1800000),
      details: `HTTP 500 Internal Server Error\nBooking ID: 12345\nRoom: Conference Room A\nScheduled time: 2025-01-06 14:00:00\nError: Unable to provision virtual meeting room`,
      resolution: 'Retry meeting creation. If issue persists, contact video conferencing provider support.'
    }
  ]);

  // Mock performance metrics data
  const [metricsData] = useState({
    timeSeries: [
      { timestamp: '06:00', responseTime: 245, throughput: 85, errorRate: 0.2, uptime: 99.8 },
      { timestamp: '06:15', responseTime: 280, throughput: 92, errorRate: 0.1, uptime: 99.7 },
      { timestamp: '06:30', responseTime: 320, throughput: 78, errorRate: 0.3, uptime: 99.6 },
      { timestamp: '06:45', responseTime: 290, throughput: 88, errorRate: 0.2, uptime: 99.8 },
      { timestamp: '07:00', responseTime: 310, throughput: 95, errorRate: 0.4, uptime: 99.5 },
      { timestamp: '07:15', responseTime: 275, throughput: 102, errorRate: 0.1, uptime: 99.9 }
    ],
    systemLoad: [
      { name: 'Database Server', load: 45 },
      { name: 'Application Server', load: 62 },
      { name: 'Cache Server', load: 28 }
    ]
  });

  // Mock alerts data
  const [alerts] = useState([
    {
      id: 'alert-001',
      type: 'integration_down',
      priority: 'critical',
      title: 'Building Management System Offline',
      message: 'Unable to establish connection with BMS server. Room occupancy data unavailable.',
      system: 'Building Management System',
      timestamp: new Date(Date.now() - 1800000),
      affectedUsers: 245,
      source: 'System Monitor',
      escalationLevel: 'Level 2',
      dismissed: false,
      recommendedActions: [
        'Check network connectivity to BMS server',
        'Verify server status and restart if necessary',
        'Contact facilities team for hardware inspection',
        'Enable manual occupancy tracking as fallback'
      ]
    },
    {
      id: 'alert-002',
      type: 'performance_degradation',
      priority: 'high',
      title: 'Google Calendar API Performance Issues',
      message: 'Response times exceeding normal thresholds. Calendar sync delays expected.',
      system: 'Google Calendar',
      timestamp: new Date(Date.now() - 3600000),
      affectedUsers: 89,
      source: 'Performance Monitor',
      escalationLevel: 'Level 1',
      dismissed: false,
      recommendedActions: [
        'Monitor API response times closely',
        'Implement request throttling',
        'Consider temporary sync frequency reduction',
        'Notify users of potential delays'
      ]
    },
    {
      id: 'alert-003',
      type: 'sync_delay',
      priority: 'medium',
      title: 'Calendar Synchronization Delay',
      message: 'Exchange calendar sync running 15 minutes behind schedule.',
      system: 'Microsoft Exchange',
      timestamp: new Date(Date.now() - 900000),
      affectedUsers: 156,
      source: 'Sync Monitor',
      escalationLevel: 'Level 1',
      dismissed: false,
      recommendedActions: [
        'Force manual sync operation',
        'Check Exchange server load',
        'Verify network latency to Exchange server',
        'Review sync queue for bottlenecks'
      ]
    }
  ]);

  // Auto-refresh functionality
  useEffect(() => {
    if (!isAutoRefresh) return;

    const interval = setInterval(() => {
      setLastRefresh(new Date());
      // In real app, this would trigger data refresh
    }, refreshInterval * 1000);

    return () => clearInterval(interval);
  }, [isAutoRefresh, refreshInterval]);

  const handleRefresh = () => {
    setLastRefresh(new Date());
    // In real app, this would trigger manual data refresh
  };

  const handleViewDetails = (integrationId) => {
    console.log('View details for integration:', integrationId);
    // In real app, this would open detailed view or modal
  };

  const handleRestart = (integrationId) => {
    console.log('Restart integration:', integrationId);
    // In real app, this would trigger integration restart
  };

  const handleTestConnection = (integrationId) => {
    console.log('Test connection for integration:', integrationId);
    // In real app, this would run connection test
  };

  const handleClearLogs = () => {
    console.log('Clear error logs');
    // In real app, this would clear error logs
  };

  const handleExportLogs = () => {
    console.log('Export error logs');
    // In real app, this would export logs to file
  };

  const handleDismissAlert = (alertId) => {
    console.log('Dismiss alert:', alertId);
    // In real app, this would dismiss the alert
  };

  const handleConfigureAlert = (alertId) => {
    console.log('Configure alert:', alertId);
    // In real app, this would open alert configuration
  };

  const handleCreateAlert = () => {
    console.log('Create new alert');
    // In real app, this would open alert creation form
  };

  const getSystemHealthSummary = () => {
    const healthy = integrations?.filter(i => i?.status === 'healthy')?.length;
    const warning = integrations?.filter(i => i?.status === 'warning')?.length;
    const error = integrations?.filter(i => i?.status === 'error')?.length;
    const maintenance = integrations?.filter(i => i?.status === 'maintenance')?.length;
    
    return { healthy, warning, error, maintenance, total: integrations?.length };
  };

  const healthSummary = getSystemHealthSummary();

  const tabs = [
    { id: 'overview', label: 'SYSTEM OVERVIEW', icon: 'LayoutDashboard' },
    { id: 'performance', label: 'PERFORMANCE', icon: 'BarChart3' },
    { id: 'errors', label: 'ERROR LOGS', icon: 'AlertCircle' },
    { id: 'alerts', label: 'ALERTS', icon: 'Bell' }
  ];

  return (
    <>
      <Helmet>
        <title>Integration Status Monitor - BrutalistBooker</title>
        <meta name="description" content="Real-time monitoring of system integrations, APIs, and infrastructure health with automated alerting." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header userRole="admin" />
        
        <main className="pt-16 brutalist-transition">
          <div className="px-6 pt-2 pb-6">
            {/* Page Header */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 style={{fontSize: '30px'}} className="font-heading font-900 text-foreground mb-2">
                    INTEGRATION STATUS MONITOR
                  </h1>
                  <p className="text-muted-foreground">
                    Real-time monitoring of external system integrations and API health
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  {/* Auto-refresh controls */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setIsAutoRefresh(!isAutoRefresh)}
                      className={`px-3 py-1 text-xs font-mono brutalist-border brutalist-transition ${
                        isAutoRefresh
                          ? 'bg-success text-success-foreground border-success'
                          : 'bg-card text-card-foreground border-border hover:border-success'
                      }`}
                    >
                      AUTO-REFRESH: {isAutoRefresh ? 'ON' : 'OFF'}
                    </button>
                    <select
                      value={refreshInterval}
                      onChange={(e) => setRefreshInterval(Number(e?.target?.value))}
                      className="px-2 py-1 text-xs font-mono bg-input text-foreground brutalist-border border-border"
                      disabled={!isAutoRefresh}
                    >
                      <option value={10}>10s</option>
                      <option value={30}>30s</option>
                      <option value={60}>1m</option>
                      <option value={300}>5m</option>
                    </select>
                  </div>
                  <Button
                    variant="outline"
                    onClick={handleRefresh}
                    className="brutalist-border border-border hover:border-primary"
                  >
                    <Icon name="RefreshCw" size={16} className="mr-2" />
                    REFRESH
                  </Button>
                </div>
              </div>

              {/* System Health Summary */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                <div className="bg-card brutalist-border border-border brutalist-shadow p-4">
                  <div className="flex items-center justify-between">
                    <Icon name="Activity" size={24} className="text-foreground" />
                    <div className="text-right">
                      <div className="font-data text-2xl text-foreground">
                        {healthSummary?.total}
                      </div>
                      <div className="text-xs font-mono text-muted-foreground uppercase">
                        TOTAL SYSTEMS
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-success/10 brutalist-border border-success p-4">
                  <div className="flex items-center justify-between">
                    <Icon name="CheckCircle" size={24} className="text-success" />
                    <div className="text-right">
                      <div className="font-data text-2xl text-success">
                        {healthSummary?.healthy}
                      </div>
                      <div className="text-xs font-mono text-success uppercase">
                        HEALTHY
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-warning/10 brutalist-border border-warning p-4">
                  <div className="flex items-center justify-between">
                    <Icon name="AlertTriangle" size={24} className="text-warning" />
                    <div className="text-right">
                      <div className="font-data text-2xl text-warning">
                        {healthSummary?.warning}
                      </div>
                      <div className="text-xs font-mono text-warning uppercase">
                        WARNING
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-error/10 brutalist-border border-error p-4">
                  <div className="flex items-center justify-between">
                    <Icon name="XCircle" size={24} className="text-error" />
                    <div className="text-right">
                      <div className="font-data text-2xl text-error">
                        {healthSummary?.error}
                      </div>
                      <div className="text-xs font-mono text-error uppercase">
                        ERROR
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-secondary/10 brutalist-border border-secondary p-4">
                  <div className="flex items-center justify-between">
                    <Icon name="Settings" size={24} className="text-secondary" />
                    <div className="text-right">
                      <div className="font-data text-2xl text-secondary">
                        {healthSummary?.maintenance}
                      </div>
                      <div className="text-xs font-mono text-secondary uppercase">
                        MAINTENANCE
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Last Refresh Info */}
              <div className="flex items-center justify-between text-sm font-mono text-muted-foreground">
                <span>
                  LAST REFRESH: {lastRefresh?.toLocaleTimeString('en-US', { hour12: false })}
                </span>
                <span>
                  MONITORING {integrations?.length} INTEGRATION ENDPOINTS
                </span>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex space-x-1 mb-6 border-b-3 border-border">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-3 font-mono text-sm brutalist-border brutalist-transition ${
                    activeTab === tab?.id
                      ? 'bg-primary text-primary-foreground border-primary border-b-0'
                      : 'bg-card text-card-foreground border-transparent hover:border-border'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                  {tab?.id === 'alerts' && alerts?.filter(a => !a?.dismissed)?.length > 0 && (
                    <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-error-foreground bg-error brutalist-border border-error">
                      {alerts?.filter(a => !a?.dismissed)?.length}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {integrations?.map((integration) => (
                    <SystemStatusCard
                      key={integration?.id}
                      integration={integration}
                      onViewDetails={handleViewDetails}
                      onRestart={handleRestart}
                      onTestConnection={handleTestConnection}
                    />
                  ))}
                </div>
              )}

              {activeTab === 'performance' && (
                <PerformanceMetrics
                  metricsData={metricsData}
                  selectedTimeRange={selectedTimeRange}
                  onTimeRangeChange={setSelectedTimeRange}
                />
              )}

              {activeTab === 'errors' && (
                <ErrorLogPanel
                  errors={errorLogs}
                  onClearLogs={handleClearLogs}
                  onExportLogs={handleExportLogs}
                />
              )}

              {activeTab === 'alerts' && (
                <AlertsPanel
                  alerts={alerts}
                  onDismissAlert={handleDismissAlert}
                  onConfigureAlert={handleConfigureAlert}
                  onCreateAlert={handleCreateAlert}
                />
              )}
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default IntegrationStatusMonitor;