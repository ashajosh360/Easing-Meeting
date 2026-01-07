import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SystemStatus = ({ userRole }) => {
  const [systemHealth, setSystemHealth] = useState({
    overall: 'healthy',
    database: 'healthy',
    calendar: 'warning',
    notifications: 'healthy',
    integrations: 'error'
  });
  
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'warning',
      title: 'Calendar Sync Delay',
      message: 'Exchange integration experiencing 5-minute delays',
      timestamp: new Date(Date.now() - 300000),
      acknowledged: false
    },
    {
      id: 2,
      type: 'error',
      title: 'Slack Integration Down',
      message: 'Unable to send booking notifications to Slack channels',
      timestamp: new Date(Date.now() - 900000),
      acknowledged: false
    },
    {
      id: 3,
      type: 'info',
      title: 'Maintenance Window',
      message: 'Scheduled maintenance on Sunday 2:00 AM - 4:00 AM',
      timestamp: new Date(Date.now() - 1800000),
      acknowledged: true
    }
  ]);

  const [isExpanded, setIsExpanded] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
      // Simulate status updates
      if (Math.random() > 0.9) {
        setSystemHealth(prev => ({
          ...prev,
          calendar: Math.random() > 0.5 ? 'healthy' : 'warning'
        }));
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      default: return 'HelpCircle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'healthy': return 'bg-success';
      case 'warning': return 'bg-warning';
      case 'error': return 'bg-error';
      default: return 'bg-muted';
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'error': return 'XCircle';
      case 'warning': return 'AlertTriangle';
      case 'info': return 'Info';
      default: return 'Bell';
    }
  };

  const acknowledgeNotification = (id) => {
    setNotifications(prev => 
      prev?.map(notif => 
        notif?.id === id ? { ...notif, acknowledged: true } : notif
      )
    );
  };

  const dismissNotification = (id) => {
    setNotifications(prev => prev?.filter(notif => notif?.id !== id));
  };

  const unacknowledgedCount = notifications?.filter(n => !n?.acknowledged)?.length;

  if (!isExpanded) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          variant="outline"
          className={`brutalist-border brutalist-shadow ${
            systemHealth?.overall === 'healthy' ? 'border-success hover:bg-success hover:bg-opacity-10' :
            systemHealth?.overall === 'warning'? 'border-warning hover:bg-warning hover:bg-opacity-10' : 'border-error hover:bg-error hover:bg-opacity-10'
          }`}
          onClick={() => setIsExpanded(true)}
        >
          <Icon 
            name={getStatusIcon(systemHealth?.overall)} 
            size={16} 
            className={`mr-2 ${getStatusColor(systemHealth?.overall)}`} 
          />
          System Status
          {unacknowledgedCount > 0 && (
            <span className="ml-2 w-5 h-5 bg-error text-error-foreground text-xs font-bold brutalist-border border-error flex items-center justify-center">
              {unacknowledgedCount}
            </span>
          )}
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 w-96 bg-card brutalist-border border-border brutalist-shadow z-50">
      {/* Header */}
      <div className="p-4 border-b-3 border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon 
              name={getStatusIcon(systemHealth?.overall)} 
              size={20} 
              className={getStatusColor(systemHealth?.overall)} 
            />
            <h3 className="font-heading font-700 text-lg text-card-foreground">
              SYSTEM STATUS
            </h3>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(false)}
            className="brutalist-border border-transparent hover:border-border"
          >
            <Icon name="X" size={16} />
          </Button>
        </div>
        <div className="text-xs text-muted-foreground font-mono mt-1">
          Last updated: {lastUpdate?.toLocaleTimeString()}
        </div>
      </div>
      {/* System Components */}
      <div className="p-4 border-b-3 border-border">
        <h4 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider mb-3">
          Component Health
        </h4>
        <div className="space-y-2">
          {Object.entries(systemHealth)?.filter(([key]) => key !== 'overall')?.map(([component, status]) => (
            <div key={component} className="flex items-center justify-between p-2 bg-muted brutalist-border border-border">
              <div className="flex items-center space-x-2">
                <Icon 
                  name={getStatusIcon(status)} 
                  size={14} 
                  className={getStatusColor(status)} 
                />
                <span className="text-sm capitalize text-card-foreground">
                  {component === 'calendar' ? 'Calendar Sync' :
                   component === 'database' ? 'Database' :
                   component === 'notifications' ? 'Notifications' :
                   component === 'integrations' ? 'Integrations' : component}
                </span>
              </div>
              <span className={`text-xs px-2 py-1 brutalist-border ${getStatusBg(status)} text-white border-border uppercase`}>
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Active Notifications */}
      <div className="p-4 max-h-64 overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider">
            Active Alerts ({notifications?.length})
          </h4>
          {userRole === 'admin' && (
            <Button
              variant="ghost"
              size="sm"
              className="brutalist-border border-transparent hover:border-border text-xs"
              onClick={() => setNotifications([])}
            >
              Clear All
            </Button>
          )}
        </div>
        
        {notifications?.length > 0 ? (
          <div className="space-y-2">
            {notifications?.map((notification) => (
              <div
                key={notification?.id}
                className={`p-3 brutalist-border border-border ${
                  notification?.acknowledged ? 'bg-muted opacity-75' : 'bg-background'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name={getNotificationIcon(notification?.type)} 
                      size={14} 
                      className={
                        notification?.type === 'error' ? 'text-error' :
                        notification?.type === 'warning'? 'text-warning' : 'text-muted-foreground'
                      } 
                    />
                    <span className="text-sm font-medium text-card-foreground">
                      {notification?.title}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {!notification?.acknowledged && userRole === 'admin' && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="w-6 h-6 brutalist-border border-transparent hover:border-border"
                        onClick={() => acknowledgeNotification(notification?.id)}
                        title="Acknowledge"
                      >
                        <Icon name="Check" size={12} />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-6 h-6 brutalist-border border-transparent hover:border-border"
                      onClick={() => dismissNotification(notification?.id)}
                      title="Dismiss"
                    >
                      <Icon name="X" size={12} />
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  {notification?.message}
                </p>
                <div className="text-xs text-muted-foreground font-mono">
                  {notification?.timestamp?.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-4 text-muted-foreground">
            <Icon name="CheckCircle" size={24} className="mx-auto mb-2 opacity-50" />
            <div className="text-sm">No active alerts</div>
          </div>
        )}
      </div>
      {/* Quick Actions */}
      {userRole === 'admin' && (
        <div className="p-4 border-t-3 border-border">
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              className="brutalist-border border-border text-xs"
            >
              <Icon name="RefreshCw" size={12} className="mr-1" />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="brutalist-border border-border text-xs"
            >
              <Icon name="Settings" size={12} className="mr-1" />
              Configure
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SystemStatus;