import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const BackupRestoreSection = ({ onSave, onReset }) => {
  const [backupSettings, setBackupSettings] = useState({
    autoBackup: true,
    backupFrequency: "daily",
    backupTime: "02:00",
    retentionDays: "30",
    includeUserData: true,
    includeSystemConfig: true,
    includeAuditLogs: true,
    compressionEnabled: true,
    encryptionEnabled: true,
    remoteStorage: false,
    storageLocation: "/var/backups/brutalistbooker"
  });

  const [backupHistory, setBackupHistory] = useState([
    {
      id: 1,
      timestamp: "2025-01-06T02:00:00Z",
      type: "Automatic",
      size: "245.7 MB",
      status: "completed",
      duration: "4m 23s",
      location: "/var/backups/brutalistbooker/backup_20250106_020000.tar.gz"
    },
    {
      id: 2,
      timestamp: "2025-01-05T02:00:00Z",
      type: "Automatic",
      size: "243.1 MB",
      status: "completed",
      duration: "4m 18s",
      location: "/var/backups/brutalistbooker/backup_20250105_020000.tar.gz"
    },
    {
      id: 3,
      timestamp: "2025-01-04T14:30:00Z",
      type: "Manual",
      size: "241.8 MB",
      status: "completed",
      duration: "3m 55s",
      location: "/var/backups/brutalistbooker/backup_20250104_143000.tar.gz"
    },
    {
      id: 4,
      timestamp: "2025-01-04T02:00:00Z",
      type: "Automatic",
      size: "240.2 MB",
      status: "failed",
      duration: "0m 45s",
      error: "Insufficient disk space"
    },
    {
      id: 5,
      timestamp: "2025-01-03T02:00:00Z",
      type: "Automatic",
      size: "238.9 MB",
      status: "completed",
      duration: "4m 12s",
      location: "/var/backups/brutalistbooker/backup_20250103_020000.tar.gz"
    }
  ]);

  const [hasChanges, setHasChanges] = useState(false);
  const [operationStatus, setOperationStatus] = useState(null);

  const frequencyOptions = [
    { value: "hourly", label: "Every hour" },
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" }
  ];

  const retentionOptions = [
    { value: "7", label: "7 days" },
    { value: "14", label: "14 days" },
    { value: "30", label: "30 days" },
    { value: "90", label: "90 days" },
    { value: "365", label: "1 year" }
  ];

  const handleSettingChange = (key, value) => {
    setBackupSettings(prev => ({
      ...prev,
      [key]: value
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onSave(backupSettings);
    setHasChanges(false);
  };

  const handleReset = () => {
    onReset();
    setHasChanges(false);
  };

  const handleManualBackup = async () => {
    setOperationStatus({ type: 'backup', status: 'running' });
    
    // Simulate backup process
    setTimeout(() => {
      const newBackup = {
        id: Date.now(),
        timestamp: new Date()?.toISOString(),
        type: "Manual",
        size: "246.3 MB",
        status: "completed",
        duration: "4m 15s",
        location: `/var/backups/brutalistbooker/backup_${new Date()?.toISOString()?.slice(0, 10)?.replace(/-/g, '')}_${new Date()?.toTimeString()?.slice(0, 8)?.replace(/:/g, '')}.tar.gz`
      };
      
      setBackupHistory(prev => [newBackup, ...prev]);
      setOperationStatus({ 
        type: 'backup', 
        status: 'success',
        message: 'Manual backup completed successfully'
      });
      setTimeout(() => setOperationStatus(null), 5000);
    }, 4000);
  };

  const handleRestore = async (backup) => {
    setOperationStatus({ type: 'restore', status: 'running', backupId: backup?.id });
    
    // Simulate restore process
    setTimeout(() => {
      setOperationStatus({ 
        type: 'restore', 
        status: 'success',
        message: `System restored from backup: ${backup?.location?.split('/')?.pop()}`
      });
      setTimeout(() => setOperationStatus(null), 5000);
    }, 6000);
  };

  const handleDeleteBackup = (backupId) => {
    setBackupHistory(prev => prev?.filter(backup => backup?.id !== backupId));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'failed': return 'text-error';
      case 'running': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'failed': return 'XCircle';
      case 'running': return 'Clock';
      default: return 'Circle';
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleString();
  };

  const getTotalBackupSize = () => {
    const completedBackups = backupHistory?.filter(b => b?.status === 'completed');
    const totalMB = completedBackups?.reduce((sum, backup) => {
      const size = parseFloat(backup?.size?.replace(' MB', ''));
      return sum + size;
    }, 0);
    return totalMB > 1024 ? `${(totalMB / 1024)?.toFixed(1)} GB` : `${totalMB?.toFixed(1)} MB`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-700 text-2xl text-foreground">
            BACKUP & RESTORE
          </h2>
          <p className="text-muted-foreground mt-2">
            Configure automated backups and manage system restore points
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
      {/* Operation Status */}
      {operationStatus && (
        <div className={`p-4 brutalist-border ${
          operationStatus?.status === 'success' ? 'bg-success border-success text-success-foreground' :
          operationStatus?.status === 'error' ? 'bg-error border-error text-error-foreground' :
          'bg-warning border-warning text-warning-foreground'
        }`}>
          <div className="flex items-center space-x-2">
            <Icon 
              name={operationStatus?.status === 'success' ? 'CheckCircle' : operationStatus?.status === 'error' ? 'XCircle' : 'Clock'} 
              size={16} 
            />
            <span className="font-medium">
              {operationStatus?.status === 'running' ? 
                `${operationStatus?.type === 'backup' ? 'Creating backup...' : 'Restoring system...'}` :
                operationStatus?.message}
            </span>
          </div>
        </div>
      )}
      {/* Backup Configuration */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Settings" size={20} className="mr-2" />
          BACKUP CONFIGURATION
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Checkbox
              label="Automatic Backups"
              description="Enable scheduled automatic backups"
              checked={backupSettings?.autoBackup}
              onChange={(e) => handleSettingChange('autoBackup', e?.target?.checked)}
            />
            <Select
              label="Backup Frequency"
              description="How often to create backups"
              options={frequencyOptions}
              value={backupSettings?.backupFrequency}
              onChange={(value) => handleSettingChange('backupFrequency', value)}
              disabled={!backupSettings?.autoBackup}
            />
            <Input
              label="Backup Time"
              description="Time of day for automatic backups"
              type="time"
              value={backupSettings?.backupTime}
              onChange={(e) => handleSettingChange('backupTime', e?.target?.value)}
              disabled={!backupSettings?.autoBackup}
            />
            <Select
              label="Retention Period"
              description="How long to keep backups"
              options={retentionOptions}
              value={backupSettings?.retentionDays}
              onChange={(value) => handleSettingChange('retentionDays', value)}
            />
          </div>
          <div className="space-y-4">
            <Input
              label="Storage Location"
              description="Directory path for backup files"
              value={backupSettings?.storageLocation}
              onChange={(e) => handleSettingChange('storageLocation', e?.target?.value)}
            />
            <Checkbox
              label="Remote Storage"
              description="Store backups on remote server"
              checked={backupSettings?.remoteStorage}
              onChange={(e) => handleSettingChange('remoteStorage', e?.target?.checked)}
            />
            <Checkbox
              label="Compression"
              description="Compress backup files to save space"
              checked={backupSettings?.compressionEnabled}
              onChange={(e) => handleSettingChange('compressionEnabled', e?.target?.checked)}
            />
            <Checkbox
              label="Encryption"
              description="Encrypt backup files for security"
              checked={backupSettings?.encryptionEnabled}
              onChange={(e) => handleSettingChange('encryptionEnabled', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* Backup Content */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Package" size={20} className="mr-2" />
          BACKUP CONTENT
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Checkbox
            label="User Data"
            description="Include all user accounts and profiles"
            checked={backupSettings?.includeUserData}
            onChange={(e) => handleSettingChange('includeUserData', e?.target?.checked)}
          />
          <Checkbox
            label="System Configuration"
            description="Include all system settings and preferences"
            checked={backupSettings?.includeSystemConfig}
            onChange={(e) => handleSettingChange('includeSystemConfig', e?.target?.checked)}
          />
          <Checkbox
            label="Audit Logs"
            description="Include security and activity logs"
            checked={backupSettings?.includeAuditLogs}
            onChange={(e) => handleSettingChange('includeAuditLogs', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Quick Actions */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="Zap" size={20} className="mr-2" />
          QUICK ACTIONS
        </h3>
        <div className="flex flex-wrap gap-4">
          <Button
            variant="default"
            onClick={handleManualBackup}
            disabled={operationStatus?.status === 'running'}
            iconName="Download"
            iconPosition="left"
          >
            Create Manual Backup
          </Button>
          <Button
            variant="outline"
            iconName="TestTube"
            iconPosition="left"
          >
            Test Backup System
          </Button>
          <Button
            variant="outline"
            iconName="FileText"
            iconPosition="left"
          >
            View Backup Logs
          </Button>
          <Button
            variant="outline"
            iconName="HardDrive"
            iconPosition="left"
          >
            Check Storage Space
          </Button>
        </div>
      </div>
      {/* Backup Statistics */}
      <div className="bg-card brutalist-border border-border p-6">
        <h3 className="font-heading font-700 text-lg text-foreground mb-4 flex items-center">
          <Icon name="BarChart3" size={20} className="mr-2" />
          BACKUP STATISTICS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-heading font-900 text-foreground mb-1">
              {backupHistory?.length}
            </div>
            <div className="text-sm text-muted-foreground">TOTAL BACKUPS</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-900 text-success mb-1">
              {backupHistory?.filter(b => b?.status === 'completed')?.length}
            </div>
            <div className="text-sm text-muted-foreground">SUCCESSFUL</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-900 text-error mb-1">
              {backupHistory?.filter(b => b?.status === 'failed')?.length}
            </div>
            <div className="text-sm text-muted-foreground">FAILED</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-heading font-900 text-foreground mb-1">
              {getTotalBackupSize()}
            </div>
            <div className="text-sm text-muted-foreground">TOTAL SIZE</div>
          </div>
        </div>
      </div>
      {/* Backup History */}
      <div className="bg-card brutalist-border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-700 text-lg text-foreground flex items-center">
            <Icon name="History" size={20} className="mr-2" />
            BACKUP HISTORY
          </h3>
          <Button
            variant="outline"
            size="sm"
            iconName="Trash2"
            iconPosition="left"
          >
            Clean Old Backups
          </Button>
        </div>
        <div className="space-y-3">
          {backupHistory?.map((backup) => (
            <div key={backup?.id} className="flex items-center justify-between p-4 bg-muted brutalist-border border-border">
              <div className="flex items-center space-x-4">
                <Icon 
                  name={getStatusIcon(backup?.status)} 
                  size={20} 
                  className={getStatusColor(backup?.status)}
                />
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-sm">{backup?.type} Backup</span>
                    <span className={`text-xs font-bold px-2 py-1 brutalist-border ${
                      backup?.status === 'completed' ? 'bg-success border-success text-success-foreground' :
                      backup?.status === 'failed' ? 'bg-error border-error text-error-foreground' :
                      'bg-warning border-warning text-warning-foreground'
                    }`}>
                      {backup?.status?.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {formatTimestamp(backup?.timestamp)} • {backup?.size} • {backup?.duration}
                  </div>
                  {backup?.error && (
                    <div className="text-sm text-error mt-1">Error: {backup?.error}</div>
                  )}
                  {backup?.location && (
                    <div className="text-xs text-muted-foreground mt-1 font-mono">
                      {backup?.location}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {backup?.status === 'completed' && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRestore(backup)}
                      disabled={operationStatus?.status === 'running'}
                      iconName="RotateCcw"
                      iconPosition="left"
                    >
                      Restore
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Download"
                      iconPosition="left"
                    >
                      Download
                    </Button>
                  </>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteBackup(backup?.id)}
                  iconName="Trash2"
                  iconPosition="left"
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BackupRestoreSection;