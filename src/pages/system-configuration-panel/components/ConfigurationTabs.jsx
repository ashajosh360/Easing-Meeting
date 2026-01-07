import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConfigurationTabs = ({ activeTab, onTabChange, userRole }) => {
  const tabs = [
    {
      id: 'booking-policies',
      label: 'BOOKING POLICIES',
      icon: 'Calendar',
      description: 'Room booking rules and restrictions',
      roles: ['admin']
    },
    {
      id: 'notification-settings',
      label: 'NOTIFICATIONS',
      icon: 'Bell',
      description: 'Email, SMS, and system alerts',
      roles: ['admin']
    },
    {
      id: 'integration-params',
      label: 'INTEGRATIONS',
      icon: 'Zap',
      description: 'External system connections',
      roles: ['admin']
    },
    {
      id: 'security-controls',
      label: 'SECURITY',
      icon: 'Shield',
      description: 'Access control and authentication',
      roles: ['admin']
    },
    {
      id: 'system-parameters',
      label: 'SYSTEM',
      icon: 'Settings',
      description: 'Core system configuration',
      roles: ['admin']
    },
    {
      id: 'backup-restore',
      label: 'BACKUP',
      icon: 'Database',
      description: 'Data backup and recovery',
      roles: ['admin']
    }
  ];

  const visibleTabs = tabs?.filter(tab => tab?.roles?.includes(userRole));

  return (
    <div className="bg-card brutalist-border border-b-3 border-border">
      <div className="flex overflow-x-auto">
        {visibleTabs?.map((tab) => (
          <Button
            key={tab?.id}
            variant={activeTab === tab?.id ? 'default' : 'ghost'}
            className={`flex-shrink-0 px-6 py-4 brutalist-border border-transparent hover:border-border brutalist-transition ${
              activeTab === tab?.id ? 'border-b-primary' : ''
            }`}
            onClick={() => onTabChange(tab?.id)}
          >
            <div className="flex items-center space-x-3">
              <Icon name={tab?.icon} size={20} />
              <div className="text-left">
                <div className="font-heading font-700 text-sm">
                  {tab?.label}
                </div>
                <div className="text-xs opacity-75 hidden md:block">
                  {tab?.description}
                </div>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default ConfigurationTabs;