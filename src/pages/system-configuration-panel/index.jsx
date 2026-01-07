import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import all configuration section components
import ConfigurationTabs from './components/ConfigurationTabs';
import BookingPoliciesSection from './components/BookingPoliciesSection';
import NotificationSettingsSection from './components/NotificationSettingsSection';
import IntegrationParametersSection from './components/IntegrationParametersSection';
import SecurityControlsSection from './components/SecurityControlsSection';
import SystemParametersSection from './components/SystemParametersSection';
import BackupRestoreSection from './components/BackupRestoreSection';

const SystemConfigurationPanel = () => {
  const [activeTab, setActiveTab] = useState('booking-policies');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [userRole] = useState('admin'); // Mock user role
  const [isOnline] = useState(true);
  const [lastSaved, setLastSaved] = useState(null);
  const [systemHealth, setSystemHealth] = useState({
    status: 'healthy',
    uptime: '15 days, 7 hours, 23 minutes',
    activeConfigs: 6,
    pendingChanges: 0
  });

  // Mock configuration data
  const [configurationData, setConfigurationData] = useState({
    bookingPolicies: {},
    notificationSettings: {},
    integrationParameters: {},
    securityControls: {},
    systemParameters: {},
    backupRestore: {}
  });

  useEffect(() => {
    // Simulate loading configuration data
    const loadConfigurationData = () => {
      // In real app, this would fetch from API
      console.log('Loading system configuration data...');
    };

    loadConfigurationData();
  }, []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleConfigurationSave = (section, data) => {
    setConfigurationData((prev) => ({
      ...prev,
      [section]: data
    }));
    setLastSaved(new Date());

    // Show success notification
    console.log(`${section} configuration saved successfully`);

    // In real app, this would save to API
    // await saveConfiguration(section, data);
  };

  const handleConfigurationReset = (section) => {
    // Reset to default values
    setConfigurationData((prev) => ({
      ...prev,
      [section]: {}
    }));

    console.log(`${section} configuration reset to defaults`);
  };

  const handleExportConfiguration = () => {
    const configExport = {
      timestamp: new Date()?.toISOString(),
      version: "1.0.0",
      configuration: configurationData
    };

    const dataStr = JSON.stringify(configExport, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `brutalistbooker-config-${new Date()?.toISOString()?.slice(0, 10)}.json`;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportConfiguration = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e?.target?.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const importedConfig = JSON.parse(e?.target?.result);
            setConfigurationData(importedConfig?.configuration || {});
            console.log('Configuration imported successfully');
          } catch (error) {
            console.error('Failed to import configuration:', error);
          }
        };
        reader?.readAsText(file);
      }
    };
    input?.click();
  };

  const renderActiveSection = () => {
    const commonProps = {
      onSave: (data) => handleConfigurationSave(activeTab?.replace('-', ''), data),
      onReset: () => handleConfigurationReset(activeTab?.replace('-', ''))
    };

    switch (activeTab) {
      case 'booking-policies':
        return <BookingPoliciesSection {...commonProps} />;
      case 'notification-settings':
        return <NotificationSettingsSection {...commonProps} />;
      case 'integration-params':
        return <IntegrationParametersSection {...commonProps} />;
      case 'security-controls':
        return <SecurityControlsSection {...commonProps} />;
      case 'system-parameters':
        return <SystemParametersSection {...commonProps} />;
      case 'backup-restore':
        return <BackupRestoreSection {...commonProps} />;
      default:
        return <BookingPoliciesSection {...commonProps} />;
    }
  };

  return (
    <>
      <Helmet>
        <title>System Configuration - BrutalistBooker</title>
        <meta name="description" content="Advanced system configuration panel for managing booking policies, integrations, security settings, and administrative controls." />
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <Header userRole={userRole} isOnline={isOnline} />

        {/* Main Content */}
        <main className="pt-2 brutalist-transition">
          <div className="min-h-[calc(100vh-4rem)] p-2 lg:p-3 xl:p-4">
            {/* Page Header */}
            <div className="mb-2 lg:mb-3 xl:mb-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-3 space-y-4 lg:space-y-0">
                <div className="flex-1 min-w-0">
                  <h1 style={{ fontSize: '30px' }} className="font-heading font-900 text-foreground mb-1 lg:mb-2">
                    SYSTEM CONFIGURATION PANEL
                  </h1>
                  <p className="text-muted-foreground lg:text-lg xl:text-xl max-w-3xl text-sm">Comprehensive administrative interface for enterprise-grade system management

                  </p>
                </div>
                <div className="flex items-center space-x-3 flex-shrink-0">
                  <Button
                    variant="outline"
                    onClick={handleImportConfiguration}
                    iconName="Upload"
                    iconPosition="left"
                    className="px-4 py-2 lg:px-6 lg:py-3">

                    Import Config
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleExportConfiguration}
                    iconName="Download"
                    iconPosition="left"
                    className="px-4 py-2 lg:px-6 lg:py-3">

                    Export Config
                  </Button>
                </div>
              </div>

              {/* System Health Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 xl:gap-8 mb-3 lg:mb-4">
                <div className="bg-card brutalist-border border-border p-4 lg:p-6 xl:p-8">
                  <div className="flex items-center space-x-2 mb-2 lg:mb-3">
                    <div className="w-3 h-3 lg:w-4 lg:h-4 bg-success brutalist-border border-success" />
                    <span className="text-xs lg:text-sm font-medium text-muted-foreground">SYSTEM STATUS</span>
                  </div>
                  <div className="font-heading font-700 text-lg lg:text-xl xl:text-2xl text-success">
                    {systemHealth?.status?.toUpperCase()}
                  </div>
                </div>
                <div className="bg-card brutalist-border border-border p-4 lg:p-6 xl:p-8">
                  <div className="flex items-center space-x-2 mb-2 lg:mb-3">
                    <Icon name="Clock" size={12} className="text-muted-foreground lg:w-4 lg:h-4" />
                    <span className="text-xs lg:text-sm font-medium text-muted-foreground">UPTIME</span>
                  </div>
                  <div className="font-heading font-700 text-sm lg:text-lg xl:text-xl text-foreground leading-tight">
                    {systemHealth?.uptime}
                  </div>
                </div>
                <div className="bg-card brutalist-border border-border p-4 lg:p-6 xl:p-8">
                  <div className="flex items-center space-x-2 mb-2 lg:mb-3">
                    <Icon name="Settings" size={12} className="text-muted-foreground lg:w-4 lg:h-4" />
                    <span className="text-xs lg:text-sm font-medium text-muted-foreground">ACTIVE CONFIGS</span>
                  </div>
                  <div className="font-heading font-700 text-lg lg:text-xl xl:text-2xl text-foreground">
                    {systemHealth?.activeConfigs}
                  </div>
                </div>
                <div className="bg-card brutalist-border border-border p-4 lg:p-6 xl:p-8">
                  <div className="flex items-center space-x-2 mb-2 lg:mb-3">
                    <Icon name="AlertTriangle" size={12} className="text-muted-foreground lg:w-4 lg:h-4" />
                    <span className="text-xs lg:text-sm font-medium text-muted-foreground">PENDING CHANGES</span>
                  </div>
                  <div className="font-heading font-700 text-lg lg:text-xl xl:text-2xl text-foreground">
                    {systemHealth?.pendingChanges}
                  </div>
                </div>
              </div>

              {/* Last Saved Indicator */}
              {lastSaved &&
              <div className="flex items-center space-x-2 text-sm lg:text-base text-muted-foreground mb-2 lg:mb-3">
                  <Icon name="CheckCircle" size={16} className="text-success lg:w-5 lg:h-5" />
                  <span>Last saved: {lastSaved?.toLocaleString()}</span>
                </div>
              }
            </div>

            {/* Configuration Tabs */}
            <div className="mb-3 lg:mb-4">
              <ConfigurationTabs
                activeTab={activeTab}
                onTabChange={handleTabChange}
                userRole={userRole} />

            </div>

            {/* Configuration Content */}
            <div className="flex-1">
              {renderActiveSection()}
            </div>
          </div>
        </main>
      </div>
    </>);

};

export default SystemConfigurationPanel;