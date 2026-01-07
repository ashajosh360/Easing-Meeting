import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const SecurityControlsSection = ({ onSave, onReset }) => {
  const [securitySettings, setSecuritySettings] = useState({
    ssoEnabled: true,
    mfaRequired: true,
    sessionTimeout: "480",
    passwordPolicy: {
      minLength: "12",
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: true,
      maxAge: "90"
    },
    accessControl: {
      rbacEnabled: true,
      departmentRestrictions: true,
      locationRestrictions: false,
      timeBasedAccess: true
    },
    auditSettings: {
      logAllActions: true,
      retentionDays: "365",
      realTimeAlerts: true,
      exportEnabled: true
    },
    apiSecurity: {
      rateLimiting: true,
      requestsPerMinute: "100",
      oauth2Enabled: true,
      apiKeyRotation: "30"
    }
  });

  const [hasChanges, setHasChanges] = useState(false);
  const [auditLogs, setAuditLogs] = useState([
    {
      id: 1,
      timestamp: "2025-01-06T05:45:00Z",
      user: "admin@company.com",
      action: "Modified booking policy",
      details: "Changed max booking duration to 8 hours",
      severity: "medium"
    },
    {
      id: 2,
      timestamp: "2025-01-06T05:30:00Z",
      user: "manager@company.com",
      action: "User role updated",
      details: "Granted manager access to john.doe@company.com",
      severity: "high"
    },
    {
      id: 3,
      timestamp: "2025-01-06T05:15:00Z",
      user: "system",
      action: "Failed login attempt",
      details: "Multiple failed attempts from IP 192.168.1.100",
      severity: "high"
    },
    {
      id: 4,
      timestamp: "2025-01-06T05:00:00Z",
      user: "admin@company.com",
      action: "Integration configured",
      details: "Updated Slack webhook configuration",
      severity: "low"
    }
  ]);

  const timeoutOptions = [
    { value: "60", label: "1 hour" },
    { value: "240", label: "4 hours" },
    { value: "480", label: "8 hours" },
    { value: "720", label: "12 hours" },
    { value: "1440", label: "24 hours" }
  ];

  const retentionOptions = [
    { value: "90", label: "90 days" },
    { value: "180", label: "6 months" },
    { value: "365", label: "1 year" },
    { value: "1095", label: "3 years" },
    { value: "2555", label: "7 years" }
  ];

  const rateLimitOptions = [
    { value: "50", label: "50 requests/minute" },
    { value: "100", label: "100 requests/minute" },
    { value: "200", label: "200 requests/minute" },
    { value: "500", label: "500 requests/minute" }
  ];

  const handleSettingChange = (section, key, value) => {
    setSecuritySettings(prev => ({
      ...prev,
      [section]: typeof prev?.[section] === 'object' 
        ? { ...prev?.[section], [key]: value }
        : value
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onSave(securitySettings);
    setHasChanges(false);
  };

  const handleReset = () => {
    onReset();
    setHasChanges(false);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleString();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-700 text-2xl text-foreground">
            SECURITY CONTROLS
          </h2>
          <p className="text-muted-foreground mt-2">
            Configure authentication, authorization, and security policies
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
      {/* Authentication Settings */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Key" size={20} className="mr-2" />
          AUTHENTICATION
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Checkbox
              label="Single Sign-On (SSO)"
              description="Enable Active Directory/LDAP authentication"
              checked={securitySettings?.ssoEnabled}
              onChange={(e) => handleSettingChange('ssoEnabled', null, e?.target?.checked)}
            />
            <Checkbox
              label="Multi-Factor Authentication"
              description="Require 2FA for all administrative functions"
              checked={securitySettings?.mfaRequired}
              onChange={(e) => handleSettingChange('mfaRequired', null, e?.target?.checked)}
            />
          </div>
          <div>
            <Select
              label="Session Timeout"
              description="Automatic logout after inactivity"
              options={timeoutOptions}
              value={securitySettings?.sessionTimeout}
              onChange={(value) => handleSettingChange('sessionTimeout', null, value)}
            />
          </div>
        </div>
      </div>
      {/* Password Policy */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Lock" size={20} className="mr-2" />
          PASSWORD POLICY
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Input
              label="Minimum Length"
              description="Minimum password characters"
              type="number"
              value={securitySettings?.passwordPolicy?.minLength}
              onChange={(e) => handleSettingChange('passwordPolicy', 'minLength', e?.target?.value)}
              min="8"
              max="32"
            />
            <Input
              label="Maximum Age (Days)"
              description="Force password change after"
              type="number"
              value={securitySettings?.passwordPolicy?.maxAge}
              onChange={(e) => handleSettingChange('passwordPolicy', 'maxAge', e?.target?.value)}
              min="30"
              max="365"
            />
          </div>
          <div className="space-y-4">
            <Checkbox
              label="Require Uppercase Letters"
              checked={securitySettings?.passwordPolicy?.requireUppercase}
              onChange={(e) => handleSettingChange('passwordPolicy', 'requireUppercase', e?.target?.checked)}
            />
            <Checkbox
              label="Require Lowercase Letters"
              checked={securitySettings?.passwordPolicy?.requireLowercase}
              onChange={(e) => handleSettingChange('passwordPolicy', 'requireLowercase', e?.target?.checked)}
            />
            <Checkbox
              label="Require Numbers"
              checked={securitySettings?.passwordPolicy?.requireNumbers}
              onChange={(e) => handleSettingChange('passwordPolicy', 'requireNumbers', e?.target?.checked)}
            />
            <Checkbox
              label="Require Special Characters"
              checked={securitySettings?.passwordPolicy?.requireSpecialChars}
              onChange={(e) => handleSettingChange('passwordPolicy', 'requireSpecialChars', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* Access Control */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Users" size={20} className="mr-2" />
          ACCESS CONTROL
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Checkbox
              label="Role-Based Access Control (RBAC)"
              description="Enable granular permission system"
              checked={securitySettings?.accessControl?.rbacEnabled}
              onChange={(e) => handleSettingChange('accessControl', 'rbacEnabled', e?.target?.checked)}
            />
            <Checkbox
              label="Department Restrictions"
              description="Limit access based on department"
              checked={securitySettings?.accessControl?.departmentRestrictions}
              onChange={(e) => handleSettingChange('accessControl', 'departmentRestrictions', e?.target?.checked)}
            />
          </div>
          <div className="space-y-4">
            <Checkbox
              label="Location-Based Restrictions"
              description="Restrict access by physical location"
              checked={securitySettings?.accessControl?.locationRestrictions}
              onChange={(e) => handleSettingChange('accessControl', 'locationRestrictions', e?.target?.checked)}
            />
            <Checkbox
              label="Time-Based Access"
              description="Restrict access to business hours"
              checked={securitySettings?.accessControl?.timeBasedAccess}
              onChange={(e) => handleSettingChange('accessControl', 'timeBasedAccess', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* API Security */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Code" size={20} className="mr-2" />
          API SECURITY
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Checkbox
              label="Rate Limiting"
              description="Limit API requests per client"
              checked={securitySettings?.apiSecurity?.rateLimiting}
              onChange={(e) => handleSettingChange('apiSecurity', 'rateLimiting', e?.target?.checked)}
            />
            <Checkbox
              label="OAuth 2.0"
              description="Enable OAuth 2.0 authentication"
              checked={securitySettings?.apiSecurity?.oauth2Enabled}
              onChange={(e) => handleSettingChange('apiSecurity', 'oauth2Enabled', e?.target?.checked)}
            />
          </div>
          <div className="space-y-4">
            <Select
              label="Rate Limit"
              description="Maximum requests per minute"
              options={rateLimitOptions}
              value={securitySettings?.apiSecurity?.requestsPerMinute}
              onChange={(value) => handleSettingChange('apiSecurity', 'requestsPerMinute', value)}
            />
            <Input
              label="API Key Rotation (Days)"
              description="Automatic key rotation interval"
              type="number"
              value={securitySettings?.apiSecurity?.apiKeyRotation}
              onChange={(e) => handleSettingChange('apiSecurity', 'apiKeyRotation', e?.target?.value)}
              min="7"
              max="365"
            />
          </div>
        </div>
      </div>
      {/* Audit Settings */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="FileText" size={20} className="mr-2" />
          AUDIT CONFIGURATION
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Checkbox
              label="Log All Actions"
              description="Record all user and system actions"
              checked={securitySettings?.auditSettings?.logAllActions}
              onChange={(e) => handleSettingChange('auditSettings', 'logAllActions', e?.target?.checked)}
            />
            <Checkbox
              label="Real-Time Alerts"
              description="Immediate alerts for security events"
              checked={securitySettings?.auditSettings?.realTimeAlerts}
              onChange={(e) => handleSettingChange('auditSettings', 'realTimeAlerts', e?.target?.checked)}
            />
            <Checkbox
              label="Export Enabled"
              description="Allow audit log exports"
              checked={securitySettings?.auditSettings?.exportEnabled}
              onChange={(e) => handleSettingChange('auditSettings', 'exportEnabled', e?.target?.checked)}
            />
          </div>
          <div>
            <Select
              label="Log Retention Period"
              description="How long to keep audit logs"
              options={retentionOptions}
              value={securitySettings?.auditSettings?.retentionDays}
              onChange={(value) => handleSettingChange('auditSettings', 'retentionDays', value)}
            />
          </div>
        </div>
      </div>
      {/* Recent Audit Log */}
      <div className="bg-card brutalist-border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-700 text-lg text-foreground flex items-center">
            <Icon name="Activity" size={20} className="mr-2" />
            RECENT AUDIT LOG
          </h3>
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
          >
            Export Full Log
          </Button>
        </div>
        <div className="space-y-3">
          {auditLogs?.map((log) => (
            <div key={log?.id} className="flex items-start justify-between p-3 bg-muted brutalist-border border-border">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-medium text-sm">{log?.action}</span>
                  <span className={`text-xs font-bold px-2 py-1 brutalist-border ${getSeverityColor(log?.severity)} ${
                    log?.severity === 'high' ? 'bg-error border-error text-error-foreground' :
                    log?.severity === 'medium' ? 'bg-warning border-warning text-warning-foreground' :
                    'bg-success border-success text-success-foreground'
                  }`}>
                    {log?.severity?.toUpperCase()}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground mb-1">{log?.details}</div>
                <div className="text-xs text-muted-foreground">
                  {log?.user} • {formatTimestamp(log?.timestamp)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SecurityControlsSection;