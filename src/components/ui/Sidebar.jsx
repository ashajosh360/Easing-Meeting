import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ 
  isCollapsed = false, 
  onToggle, 
  userRole = 'employee', 
  isOnline = true 
}) => {
  const [notifications, setNotifications] = useState({});
  const location = useLocation();

  // Mock notification counts - in real app would come from context/API
  useEffect(() => {
    setNotifications({
      '/booking-approval-queue': 3,
      '/notification-center': 7,
      '/integration-status-monitor': 1
    });
  }, []);

  const navigationSections = [
    {
      id: 'booking',
      label: 'Booking Operations',
      items: [
        { 
          path: '/room-booking-dashboard', 
          label: 'Dashboard', 
          icon: 'LayoutDashboard',
          description: 'Overview of all bookings'
        },
        { 
          path: '/quick-room-booking-form', 
          label: 'Quick Book', 
          icon: 'Plus',
          description: 'Create new booking'
        },
        { 
          path: '/booking-calendar-grid', 
          label: 'Calendar', 
          icon: 'Calendar',
          description: 'View booking calendar'
        },
      ],
      roles: ['employee', 'manager', 'admin']
    },
    {
      id: 'management',
      label: 'Administrative Management',
      items: [
        { 
          path: '/room-management-console', 
          label: 'Room Console', 
          icon: 'Building',
          description: 'Manage room configurations'
        },
        { 
          path: '/booking-approval-queue', 
          label: 'Approvals', 
          icon: 'CheckCircle',
          description: 'Review pending bookings'
        },
        { 
          path: '/user-account-management', 
          label: 'User Accounts', 
          icon: 'Users',
          description: 'Manage user permissions'
        },
      ],
      roles: ['manager', 'admin']
    },
    {
      id: 'analytics',
      label: 'Analytics & Insights',
      items: [
        { 
          path: '/room-utilization-analytics', 
          label: 'Utilization', 
          icon: 'BarChart3',
          description: 'Room usage analytics'
        },
        { 
          path: '/notification-center', 
          label: 'Notifications', 
          icon: 'Bell',
          description: 'System notifications'
        },
      ],
      roles: ['manager', 'admin']
    },
    {
      id: 'system',
      label: 'System Administration',
      items: [
        { 
          path: '/system-configuration-panel', 
          label: 'Configuration', 
          icon: 'Settings',
          description: 'System settings'
        },
        { 
          path: '/integration-status-monitor', 
          label: 'Integrations', 
          icon: 'Zap',
          description: 'Monitor system health'
        },
      ],
      roles: ['admin']
    }
  ];

  const visibleSections = navigationSections?.filter(section => 
    section?.roles?.includes(userRole)
  );

  const getCurrentSection = () => {
    const currentPath = location?.pathname;
    return visibleSections?.find(section => 
      section?.items?.some(item => item?.path === currentPath)
    );
  };

  const currentSection = getCurrentSection();

  return (
    <aside className={`fixed left-0 top-16 bottom-0 z-100 bg-card brutalist-border border-r-3 border-border brutalist-transition ${
      isCollapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="flex flex-col h-full">
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b-3 border-border">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 brutalist-border ${isOnline ? 'bg-success border-success' : 'bg-error border-error'}`} />
              <span className="text-sm font-mono text-muted-foreground">
                {isOnline ? 'SYSTEM ONLINE' : 'SYSTEM OFFLINE'}
              </span>
            </div>
          )}
          
          {onToggle && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="brutalist-border border-transparent hover:border-border"
            >
              <Icon name={isCollapsed ? 'ChevronRight' : 'ChevronLeft'} size={16} />
            </Button>
          )}
        </div>

        {/* Navigation Sections */}
        <nav className="flex-1 overflow-y-auto">
          {visibleSections?.map((section, sectionIndex) => (
            <div key={section?.id} className={sectionIndex > 0 ? 'border-t-3 border-border' : ''}>
              {/* Section Header */}
              {!isCollapsed && (
                <div className="px-4 py-3 bg-muted">
                  <h3 className="text-xs font-heading font-700 text-muted-foreground uppercase tracking-wider">
                    {section?.label}
                  </h3>
                </div>
              )}

              {/* Section Items */}
              <div className="py-2">
                {section?.items?.map((item) => {
                  const isActive = location?.pathname === item?.path;
                  const notificationCount = notifications?.[item?.path] || 0;

                  return (
                    <Link
                      key={item?.path}
                      to={item?.path}
                      className={`flex items-center px-4 py-3 mx-2 mb-1 brutalist-transition group relative ${
                        isActive 
                          ? 'bg-primary text-primary-foreground brutalist-border border-primary' 
                          : 'text-card-foreground hover:bg-muted brutalist-border border-transparent hover:border-border'
                      }`}
                      title={isCollapsed ? `${item?.label} - ${item?.description}` : undefined}
                    >
                      <Icon 
                        name={item?.icon} 
                        size={20} 
                        className={`${isCollapsed ? 'mx-auto' : 'mr-3'} flex-shrink-0`}
                      />
                      {!isCollapsed && (
                        <>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm truncate">
                              {item?.label}
                            </div>
                            <div className="text-xs opacity-75 truncate">
                              {item?.description}
                            </div>
                          </div>
                          
                          {notificationCount > 0 && (
                            <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-error-foreground bg-error brutalist-border border-error">
                              {notificationCount > 99 ? '99+' : notificationCount}
                            </span>
                          )}
                        </>
                      )}
                      {/* Collapsed state notification indicator */}
                      {isCollapsed && notificationCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-error brutalist-border border-error" />
                      )}
                      {/* Tooltip for collapsed state */}
                      {isCollapsed && (
                        <div className="absolute left-full top-1/2 transform -translate-y-1/2 ml-2 px-3 py-2 bg-popover text-popover-foreground brutalist-border border-border brutalist-shadow opacity-0 invisible group-hover:opacity-100 group-hover:visible brutalist-transition z-150 whitespace-nowrap">
                          <div className="font-medium text-sm">{item?.label}</div>
                          <div className="text-xs opacity-75">{item?.description}</div>
                          {notificationCount > 0 && (
                            <div className="text-xs text-error font-bold mt-1">
                              {notificationCount} notifications
                            </div>
                          )}
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Quick Actions Toolbar */}
        <div className="border-t-3 border-border p-4">
          {!isCollapsed ? (
            <div className="space-y-2">
              <div className="text-xs font-heading font-700 text-muted-foreground uppercase tracking-wider mb-3">
                Quick Actions
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start brutalist-border border-border hover:border-primary"
                asChild
              >
                <Link to="/quick-room-booking-form">
                  <Icon name="Plus" size={16} className="mr-2" />
                  New Booking
                </Link>
              </Button>
              {(userRole === 'manager' || userRole === 'admin') && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start brutalist-border border-border hover:border-warning"
                  asChild
                >
                  <Link to="/booking-approval-queue">
                    <Icon name="Clock" size={16} className="mr-2" />
                    Pending ({notifications?.['/booking-approval-queue'] || 0})
                  </Link>
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              <Button
                variant="outline"
                size="icon"
                className="w-full brutalist-border border-border hover:border-primary"
                title="New Booking"
                asChild
              >
                <Link to="/quick-room-booking-form">
                  <Icon name="Plus" size={16} />
                </Link>
              </Button>
              {(userRole === 'manager' || userRole === 'admin') && (
                <Button
                  variant="outline"
                  size="icon"
                  className="w-full brutalist-border border-border hover:border-warning relative"
                  title={`Pending Approvals (${notifications?.['/booking-approval-queue'] || 0})`}
                  asChild
                >
                  <Link to="/booking-approval-queue">
                    <Icon name="Clock" size={16} />
                    {notifications?.['/booking-approval-queue'] > 0 && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-error brutalist-border border-error" />
                    )}
                  </Link>
                </Button>
              )}
            </div>
          )}
        </div>

        {/* User Role Indicator */}
        <div className="border-t-3 border-border p-4">
          {!isCollapsed ? (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-secondary brutalist-border border-secondary flex items-center justify-center">
                <Icon name="User" size={16} className="text-secondary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-card-foreground capitalize">
                  {userRole} Access
                </div>
                <div className="text-xs text-muted-foreground font-mono uppercase">
                  {userRole === 'admin' ? 'FULL SYSTEM' : userRole === 'manager' ? 'MANAGEMENT' : 'BOOKING ONLY'}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-8 h-8 bg-secondary brutalist-border border-secondary flex items-center justify-center" title={`${userRole} Access`}>
                <Icon name="User" size={16} className="text-secondary-foreground" />
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;