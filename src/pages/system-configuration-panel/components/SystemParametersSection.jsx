import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const SystemParametersSection = ({ onSave, onReset }) => {
  const [systemSettings, setSystemSettings] = useState({
    general: {
      systemName: "BrutalistBooker Enterprise",
      timezone: "America/New_York",
      dateFormat: "MM/DD/YYYY",
      timeFormat: "12",
      language: "en-US",
      maintenanceMode: false
    },
    performance: {
      cacheEnabled: true,
      cacheTtl: "3600",
      maxConcurrentUsers: "1000",
      sessionPoolSize: "500",
      databaseConnections: "50",
      enableCompression: true
    },
    features: {
      mobileApp: true,
      apiAccess: true,
      webhooks: true,
      analytics: true,
      reporting: true,
      bulkOperations: true
    },
    limits: {
      maxBookingDuration: "8",
      maxRecurringInstances: "52",
      maxAttendees: "50",
      fileUploadSize: "10",
      apiRateLimit: "1000"
    }
  });

  const [hasChanges, setHasChanges] = useState(false);
  const [systemStatus, setSystemStatus] = useState({
    uptime: "15 days, 7 hours, 23 minutes",
    activeUsers: 247,
    totalBookings: 1543,
    systemLoad: 23,
    memoryUsage: 67,
    diskUsage: 45
  });

  const timezoneOptions = [
    { value: "America/New_York", label: "Eastern Time (ET)" },
    { value: "America/Chicago", label: "Central Time (CT)" },
    { value: "America/Denver", label: "Mountain Time (MT)" },
    { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
    { value: "UTC", label: "Coordinated Universal Time (UTC)" }
  ];

  const dateFormatOptions = [
    { value: "MM/DD/YYYY", label: "MM/DD/YYYY (US)" },
    { value: "DD/MM/YYYY", label: "DD/MM/YYYY (EU)" },
    { value: "YYYY-MM-DD", label: "YYYY-MM-DD (ISO)" }
  ];

  const timeFormatOptions = [
    { value: "12", label: "12-hour (AM/PM)" },
    { value: "24", label: "24-hour" }
  ];

  const languageOptions = [
    { value: "en-US", label: "English (US)" },
    { value: "en-GB", label: "English (UK)" },
    { value: "es-ES", label: "Spanish" },
    { value: "fr-FR", label: "French" },
    { value: "de-DE", label: "German" }
  ];

  const cacheOptions = [
    { value: "1800", label: "30 minutes" },
    { value: "3600", label: "1 hour" },
    { value: "7200", label: "2 hours" },
    { value: "14400", label: "4 hours" },
    { value: "86400", label: "24 hours" }
  ];

  const handleSettingChange = (section, key, value) => {
    setSystemSettings(prev => ({
      ...prev,
      [section]: {
        ...prev?.[section],
        [key]: value
      }
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onSave(systemSettings);
    setHasChanges(false);
  };

  const handleReset = () => {
    onReset();
    setHasChanges(false);
  };

  const handleMaintenanceToggle = (enabled) => {
    handleSettingChange('general', 'maintenanceMode', enabled);
    if (enabled) {
      // Show confirmation dialog in real app
      console.log('Maintenance mode enabled - users will be notified');
    }
  };

  const getStatusColor = (percentage) => {
    if (percentage < 50) return 'text-success';
    if (percentage < 80) return 'text-warning';
    return 'text-error';
  };

  const getStatusBg = (percentage) => {
    if (percentage < 50) return 'bg-success';
    if (percentage < 80) return 'bg-warning';
    return 'bg-error';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-700 text-2xl text-foreground">
            SYSTEM PARAMETERS
          </h2>
          <p className="text-muted-foreground mt-2">
            Configure core system settings and operational parameters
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
            onClick={handleReset}
            disabled={!hasChanges}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset
          </Button>
          <Button
            variant="default"
            onClick={handleSave}
            disabled={!hasChanges}
            iconName="Save"
            iconPosition="left"
          >
            Save Changes
          </Button>
        </div>
      </div>
      {/* System Status */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Activity" size={20} className="mr-2" />
          SYSTEM STATUS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-heading font-900 text-success mb-1">
              {systemStatus?.uptime}
            </div>
            <div className="text-sm text-muted-foreground">SYSTEM UPTIME</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-900 text-foreground mb-1">
              {systemStatus?.activeUsers?.toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">ACTIVE USERS</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-900 text-foreground mb-1">
              {systemStatus?.totalBookings?.toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">TOTAL BOOKINGS</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">System Load</span>
              <span className={`text-sm font-medium ${getStatusColor(systemStatus?.systemLoad)}`}>
                {systemStatus?.systemLoad}%
              </span>
            </div>
            <div className="w-full h-2 bg-muted brutalist-border border-border">
              <div 
                className={`h-full ${getStatusBg(systemStatus?.systemLoad)}`}
                style={{ width: `${systemStatus?.systemLoad}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Memory Usage</span>
              <span className={`text-sm font-medium ${getStatusColor(systemStatus?.memoryUsage)}`}>
                {systemStatus?.memoryUsage}%
              </span>
            </div>
            <div className="w-full h-2 bg-muted brutalist-border border-border">
              <div 
                className={`h-full ${getStatusBg(systemStatus?.memoryUsage)}`}
                style={{ width: `${systemStatus?.memoryUsage}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Disk Usage</span>
              <span className={`text-sm font-medium ${getStatusColor(systemStatus?.diskUsage)}`}>
                {systemStatus?.diskUsage}%
              </span>
            </div>
            <div className="w-full h-2 bg-muted brutalist-border border-border">
              <div 
                className={`h-full ${getStatusBg(systemStatus?.diskUsage)}`}
                style={{ width: `${systemStatus?.diskUsage}%` }}
              />
            </div>
          </div>
        </div>
      </div>
      {/* General Settings */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Settings" size={20} className="mr-2" />
          GENERAL SETTINGS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Input
              label="System Name"
              description="Display name for the application"
              value={systemSettings?.general?.systemName}
              onChange={(e) => handleSettingChange('general', 'systemName', e?.target?.value)}
            />
            <Select
              label="Default Timezone"
              description="System-wide timezone setting"
              options={timezoneOptions}
              value={systemSettings?.general?.timezone}
              onChange={(value) => handleSettingChange('general', 'timezone', value)}
            />
            <Select
              label="Date Format"
              description="Default date display format"
              options={dateFormatOptions}
              value={systemSettings?.general?.dateFormat}
              onChange={(value) => handleSettingChange('general', 'dateFormat', value)}
            />
          </div>
          <div className="space-y-4">
            <Select
              label="Time Format"
              description="12-hour or 24-hour time display"
              options={timeFormatOptions}
              value={systemSettings?.general?.timeFormat}
              onChange={(value) => handleSettingChange('general', 'timeFormat', value)}
            />
            <Select
              label="Default Language"
              description="System interface language"
              options={languageOptions}
              value={systemSettings?.general?.language}
              onChange={(value) => handleSettingChange('general', 'language', value)}
            />
            <div className="pt-4">
              <Checkbox
                label="Maintenance Mode"
                description="Enable system maintenance mode (blocks user access)"
                checked={systemSettings?.general?.maintenanceMode}
                onChange={(e) => handleMaintenanceToggle(e?.target?.checked)}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Performance Settings */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Zap" size={20} className="mr-2" />
          PERFORMANCE SETTINGS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Checkbox
              label="Enable Caching"
              description="Cache frequently accessed data"
              checked={systemSettings?.performance?.cacheEnabled}
              onChange={(e) => handleSettingChange('performance', 'cacheEnabled', e?.target?.checked)}
            />
            <Select
              label="Cache TTL"
              description="Cache time-to-live duration"
              options={cacheOptions}
              value={systemSettings?.performance?.cacheTtl}
              onChange={(value) => handleSettingChange('performance', 'cacheTtl', value)}
              disabled={!systemSettings?.performance?.cacheEnabled}
            />
            <Input
              label="Max Concurrent Users"
              description="Maximum simultaneous users"
              type="number"
              value={systemSettings?.performance?.maxConcurrentUsers}
              onChange={(e) => handleSettingChange('performance', 'maxConcurrentUsers', e?.target?.value)}
              min="100"
              max="10000"
            />
          </div>
          <div className="space-y-4">
            <Input
              label="Session Pool Size"
              description="Number of session objects to pool"
              type="number"
              value={systemSettings?.performance?.sessionPoolSize}
              onChange={(e) => handleSettingChange('performance', 'sessionPoolSize', e?.target?.value)}
              min="50"
              max="2000"
            />
            <Input
              label="Database Connections"
              description="Maximum database connection pool size"
              type="number"
              value={systemSettings?.performance?.databaseConnections}
              onChange={(e) => handleSettingChange('performance', 'databaseConnections', e?.target?.value)}
              min="10"
              max="200"
            />
            <Checkbox
              label="Enable Compression"
              description="Compress HTTP responses"
              checked={systemSettings?.performance?.enableCompression}
              onChange={(e) => handleSettingChange('performance', 'enableCompression', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* Feature Toggles */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="ToggleLeft" size={20} className="mr-2" />
          FEATURE TOGGLES
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Checkbox
              label="Mobile Application"
              description="Enable mobile app access"
              checked={systemSettings?.features?.mobileApp}
              onChange={(e) => handleSettingChange('features', 'mobileApp', e?.target?.checked)}
            />
            <Checkbox
              label="API Access"
              description="Enable REST API endpoints"
              checked={systemSettings?.features?.apiAccess}
              onChange={(e) => handleSettingChange('features', 'apiAccess', e?.target?.checked)}
            />
            <Checkbox
              label="Webhooks"
              description="Enable webhook notifications"
              checked={systemSettings?.features?.webhooks}
              onChange={(e) => handleSettingChange('features', 'webhooks', e?.target?.checked)}
            />
          </div>
          <div className="space-y-4">
            <Checkbox
              label="Analytics Dashboard"
              description="Enable usage analytics"
              checked={systemSettings?.features?.analytics}
              onChange={(e) => handleSettingChange('features', 'analytics', e?.target?.checked)}
            />
            <Checkbox
              label="Advanced Reporting"
              description="Enable detailed reports"
              checked={systemSettings?.features?.reporting}
              onChange={(e) => handleSettingChange('features', 'reporting', e?.target?.checked)}
            />
            <Checkbox
              label="Bulk Operations"
              description="Enable bulk booking operations"
              checked={systemSettings?.features?.bulkOperations}
              onChange={(e) => handleSettingChange('features', 'bulkOperations', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* System Limits */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="AlertTriangle" size={20} className="mr-2" />
          SYSTEM LIMITS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Input
              label="Max Booking Duration (Hours)"
              description="Maximum single booking length"
              type="number"
              value={systemSettings?.limits?.maxBookingDuration}
              onChange={(e) => handleSettingChange('limits', 'maxBookingDuration', e?.target?.value)}
              min="1"
              max="24"
            />
            <Input
              label="Max Recurring Instances"
              description="Maximum recurring booking instances"
              type="number"
              value={systemSettings?.limits?.maxRecurringInstances}
              onChange={(e) => handleSettingChange('limits', 'maxRecurringInstances', e?.target?.value)}
              min="1"
              max="365"
            />
          </div>
          <div className="space-y-4">
            <Input
              label="Max Attendees"
              description="Maximum attendees per booking"
              type="number"
              value={systemSettings?.limits?.maxAttendees}
              onChange={(e) => handleSettingChange('limits', 'maxAttendees', e?.target?.value)}
              min="1"
              max="1000"
            />
            <Input
              label="File Upload Size (MB)"
              description="Maximum file upload size"
              type="number"
              value={systemSettings?.limits?.fileUploadSize}
              onChange={(e) => handleSettingChange('limits', 'fileUploadSize', e?.target?.value)}
              min="1"
              max="100"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemParametersSection;