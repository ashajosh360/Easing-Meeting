import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const NotificationSettingsSection = ({ onSave, onReset }) => {
  const [settings, setSettings] = useState({
    emailEnabled: true,
    smsEnabled: false,
    slackEnabled: true,
    pushEnabled: true,
    reminderTiming: "15",
    escalationDelay: "60",
    batchNotifications: true,
    quietHours: true,
    quietStart: "18:00",
    quietEnd: "08:00",
    weekendNotifications: false,
    adminAlerts: true,
    systemAlerts: true,
    bookingConfirmations: true,
    cancellationNotices: true,
    reminderNotifications: true
  });

  const [hasChanges, setHasChanges] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const reminderOptions = [
    { value: "5", label: "5 minutes before" },
    { value: "15", label: "15 minutes before" },
    { value: "30", label: "30 minutes before" },
    { value: "60", label: "1 hour before" },
    { value: "120", label: "2 hours before" }
  ];

  const escalationOptions = [
    { value: "30", label: "30 minutes" },
    { value: "60", label: "1 hour" },
    { value: "120", label: "2 hours" },
    { value: "240", label: "4 hours" }
  ];

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onSave(settings);
    setHasChanges(false);
  };

  const handleReset = () => {
    onReset();
    setHasChanges(false);
  };

  const handleTestNotification = async (type) => {
    setTestResult({ type, status: 'sending' });
    
    // Simulate API call
    setTimeout(() => {
      setTestResult({ 
        type, 
        status: 'success',
        message: `Test ${type} notification sent successfully`
      });
      setTimeout(() => setTestResult(null), 3000);
    }, 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-700 text-2xl text-foreground">
            NOTIFICATION SETTINGS
          </h2>
          <p className="text-muted-foreground mt-2">
            Configure system-wide notification preferences and delivery methods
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
      {/* Test Results */}
      {testResult && (
        <div className={`p-4 brutalist-border ${
          testResult?.status === 'success' ? 'bg-success border-success text-success-foreground' :
          testResult?.status === 'error' ? 'bg-error border-error text-error-foreground' :
          'bg-warning border-warning text-warning-foreground'
        }`}>
          <div className="flex items-center space-x-2">
            <Icon 
              name={testResult?.status === 'success' ? 'CheckCircle' : testResult?.status === 'error' ? 'XCircle' : 'Clock'} 
              size={16} 
            />
            <span className="font-medium">
              {testResult?.status === 'sending' ? `Sending test ${testResult?.type} notification...` : testResult?.message}
            </span>
          </div>
        </div>
      )}
      {/* Delivery Channels */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Send" size={20} className="mr-2" />
          DELIVERY CHANNELS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Checkbox
              label="Email Notifications"
              description="Send notifications via email"
              checked={settings?.emailEnabled}
              onChange={(e) => handleSettingChange('emailEnabled', e?.target?.checked)}
            />
            <Checkbox
              label="SMS Notifications"
              description="Send urgent notifications via SMS"
              checked={settings?.smsEnabled}
              onChange={(e) => handleSettingChange('smsEnabled', e?.target?.checked)}
            />
          </div>
          <div className="space-y-4">
            <Checkbox
              label="Slack Integration"
              description="Send notifications to Slack channels"
              checked={settings?.slackEnabled}
              onChange={(e) => handleSettingChange('slackEnabled', e?.target?.checked)}
            />
            <Checkbox
              label="Push Notifications"
              description="Browser and mobile push notifications"
              checked={settings?.pushEnabled}
              onChange={(e) => handleSettingChange('pushEnabled', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Test Buttons */}
        <div className="mt-6 pt-6 border-t-3 border-border">
          <h4 className="font-heading font-700 text-sm text-foreground mb-3">TEST NOTIFICATIONS</h4>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleTestNotification('email')}
              disabled={!settings?.emailEnabled || testResult?.status === 'sending'}
              iconName="Mail"
              iconPosition="left"
            >
              Test Email
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleTestNotification('SMS')}
              disabled={!settings?.smsEnabled || testResult?.status === 'sending'}
              iconName="MessageSquare"
              iconPosition="left"
            >
              Test SMS
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleTestNotification('Slack')}
              disabled={!settings?.slackEnabled || testResult?.status === 'sending'}
              iconName="MessageCircle"
              iconPosition="left"
            >
              Test Slack
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleTestNotification('push')}
              disabled={!settings?.pushEnabled || testResult?.status === 'sending'}
              iconName="Bell"
              iconPosition="left"
            >
              Test Push
            </Button>
          </div>
        </div>
      </div>
      {/* Timing Settings */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Clock" size={20} className="mr-2" />
          TIMING CONFIGURATION
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Default Reminder Timing"
            description="When to send booking reminders"
            options={reminderOptions}
            value={settings?.reminderTiming}
            onChange={(value) => handleSettingChange('reminderTiming', value)}
          />
          <Select
            label="Escalation Delay"
            description="Delay before escalating urgent notifications"
            options={escalationOptions}
            value={settings?.escalationDelay}
            onChange={(value) => handleSettingChange('escalationDelay', value)}
          />
        </div>
      </div>
      {/* Quiet Hours */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Moon" size={20} className="mr-2" />
          QUIET HOURS
        </h3>
        <div className="space-y-4">
          <Checkbox
            label="Enable Quiet Hours"
            description="Suppress non-urgent notifications during specified hours"
            checked={settings?.quietHours}
            onChange={(e) => handleSettingChange('quietHours', e?.target?.checked)}
          />
          {settings?.quietHours && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <Input
                label="Quiet Hours Start"
                description="When quiet hours begin"
                type="time"
                value={settings?.quietStart}
                onChange={(e) => handleSettingChange('quietStart', e?.target?.value)}
              />
              <Input
                label="Quiet Hours End"
                description="When quiet hours end"
                type="time"
                value={settings?.quietEnd}
                onChange={(e) => handleSettingChange('quietEnd', e?.target?.value)}
              />
            </div>
          )}
        </div>
      </div>
      {/* Notification Types */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="List" size={20} className="mr-2" />
          NOTIFICATION TYPES
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Checkbox
              label="Booking Confirmations"
              description="Confirm successful bookings"
              checked={settings?.bookingConfirmations}
              onChange={(e) => handleSettingChange('bookingConfirmations', e?.target?.checked)}
            />
            <Checkbox
              label="Cancellation Notices"
              description="Notify about booking cancellations"
              checked={settings?.cancellationNotices}
              onChange={(e) => handleSettingChange('cancellationNotices', e?.target?.checked)}
            />
            <Checkbox
              label="Reminder Notifications"
              description="Send meeting reminders"
              checked={settings?.reminderNotifications}
              onChange={(e) => handleSettingChange('reminderNotifications', e?.target?.checked)}
            />
          </div>
          <div className="space-y-4">
            <Checkbox
              label="Admin Alerts"
              description="Critical system alerts for administrators"
              checked={settings?.adminAlerts}
              onChange={(e) => handleSettingChange('adminAlerts', e?.target?.checked)}
            />
            <Checkbox
              label="System Status Alerts"
              description="System health and maintenance notifications"
              checked={settings?.systemAlerts}
              onChange={(e) => handleSettingChange('systemAlerts', e?.target?.checked)}
            />
            <Checkbox
              label="Weekend Notifications"
              description="Allow notifications on weekends"
              checked={settings?.weekendNotifications}
              onChange={(e) => handleSettingChange('weekendNotifications', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* Advanced Options */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Settings" size={20} className="mr-2" />
          ADVANCED OPTIONS
        </h3>
        <div className="space-y-4">
          <Checkbox
            label="Batch Notifications"
            description="Group multiple notifications into digest emails"
            checked={settings?.batchNotifications}
            onChange={(e) => handleSettingChange('batchNotifications', e?.target?.checked)}
          />
        </div>
      </div>
    </div>
  );
};

export default NotificationSettingsSection;