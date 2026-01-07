import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ userRole = 'employee', isOnline = true }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const dropdownRef = useRef(null);

  // Mock notification count - in real app would come from context/API
  useEffect(() => {
    setNotifications(3);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
  }, [location?.pathname]);

  const navigationSections = [
  {
    id: 'booking',
    label: 'BOOKING',
    icon: 'Calendar',
    items: [
    { path: '/room-booking-dashboard', label: 'Dashboard' },
    { path: '/quick-room-booking-form', label: 'Quick Book' },
    { path: '/booking-calendar-grid', label: 'Calendar' }],

    roles: ['employee', 'manager', 'admin']
  },
  {
    id: 'management',
    label: 'MANAGEMENT',
    icon: 'Settings',
    items: [
    { path: '/room-management-console', label: 'Rooms' },
    { path: '/booking-approval-queue', label: 'Approvals' },
    { path: '/user-account-management', label: 'Users' }],

    roles: ['manager', 'admin']
  },
  {
    id: 'analytics',
    label: 'ANALYTICS',
    icon: 'BarChart3',
    items: [
    { path: '/room-utilization-analytics', label: 'Utilization' },
    { path: '/notification-center', label: 'Notifications' }],

    roles: ['manager', 'admin']
  },
  {
    id: 'system',
    label: 'SYSTEM',
    icon: 'Cog',
    items: [
    { path: '/system-configuration-panel', label: 'Config' },
    { path: '/integration-status-monitor', label: 'Status' }],

    roles: ['admin']
  }];


  const visibleSections = navigationSections?.filter((section) =>
  section?.roles?.includes(userRole)
  );

  const getCurrentSection = () => {
    const currentPath = location?.pathname;
    return visibleSections?.find((section) =>
    section?.items?.some((item) => item?.path === currentPath)
    );
  };

  const currentSection = getCurrentSection();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setActiveDropdown(null);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleDropdownToggle = (sectionId) => {
    setActiveDropdown(activeDropdown === sectionId ? null : sectionId);
  };

  return (
    <header className="sticky top-0 left-0 right-0 z-[999] bg-card/95 border-b-3 border-border backdrop-blur-md shadow-brutalist">
      <div className="flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <Link to="/room-booking-dashboard" className="flex items-center relative z-[1001]">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary brutalist-border border-primary flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-900 text-lg">B</span>
            </div>
            <span className="font-900 text-xl text-foreground tracking-tight font-bold">Meet Ease

            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1 relative z-[1001]" ref={dropdownRef}>
          {visibleSections?.map((section) =>
          <div key={section?.id} className="relative">
              <Button
              variant={currentSection?.id === section?.id ? 'default' : 'ghost'}
              className={`brutalist-border border-transparent hover:border-border brutalist-transition px-4 py-2 relative z-220 ${
              currentSection?.id === section?.id ?
              'bg-primary text-primary-foreground border-primary' :
              'hover:bg-muted'}`
              }
              onClick={() => handleDropdownToggle(section?.id)}>

                <Icon name={section?.icon} size={16} className="mr-2" />
                {section?.label}
                <Icon
                name={activeDropdown === section?.id ? 'ChevronUp' : 'ChevronDown'}
                size={16}
                className="ml-2" />

              </Button>
              
              {/* Dropdown Menu */}
              <div className={`
                absolute top-full left-0 mt-1 w-48 bg-popover brutalist-border border-border brutalist-shadow z-[1002] brutalist-transition backdrop-blur-md
                ${activeDropdown === section?.id ?
            'opacity-100 visible' : 'opacity-0 invisible'}
              `
            }>
                {section?.items?.map((item) =>
              <Link
                key={item?.path}
                to={item?.path}
                onClick={() => setActiveDropdown(null)}
                className={`block px-4 py-3 text-sm font-medium brutalist-transition border-b border-border last:border-b-0 relative ${
                location?.pathname === item?.path ?
                'bg-primary text-primary-foreground' :
                'text-popover-foreground hover:bg-muted'}`
                }>

                    {item?.label}
                    {item?.path === '/booking-approval-queue' && notifications > 0 &&
                <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-error-foreground bg-error brutalist-border border-error">
                        {notifications}
                      </span>
                }
                  </Link>
              )}
              </div>
            </div>
          )}
        </nav>

        {/* Status Indicator & Mobile Menu */}
        <div className="flex items-center space-x-4 relative z-[1001]">
          {/* Connection Status */}
          <div className="hidden md:flex items-center space-x-2">
            <div className={`w-3 h-3 brutalist-border ${isOnline ? 'bg-success border-success' : 'bg-error border-error'}`} />
            <span className="text-sm font-mono text-muted-foreground">
              {isOnline ? 'ONLINE' : 'OFFLINE'}
            </span>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            className="lg:hidden brutalist-border border-transparent hover:border-border relative z-[1002]"
            onClick={toggleMobileMenu}>

            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={20} />
          </Button>
        </div>
      </div>
      
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen &&
      <div className="lg:hidden bg-popover brutalist-border border-t-3 border-border relative z-[1000] backdrop-blur-md">
          <div className="px-4 py-2">
            {/* Connection Status Mobile */}
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-border">
              <span className="text-sm font-mono text-muted-foreground">STATUS:</span>
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 brutalist-border ${isOnline ? 'bg-success border-success' : 'bg-error border-error'}`} />
                <span className="text-sm font-mono text-muted-foreground">
                  {isOnline ? 'ONLINE' : 'OFFLINE'}
                </span>
              </div>
            </div>

            {/* Mobile Navigation Sections */}
            {visibleSections?.map((section) =>
          <div key={section?.id} className="mb-4">
                <div className={`flex items-center justify-between mb-2 px-2 py-1 ${
            currentSection?.id === section?.id ? 'bg-primary' : 'bg-muted'}`
            }>
                  <div className="flex items-center">
                    <Icon name={section?.icon} size={16} className="mr-2" />
                    <span className={`font-heading font-700 text-sm ${
                currentSection?.id === section?.id ?
                'text-primary-foreground' :
                'text-muted-foreground'}`
                }>
                      {section?.label}
                    </span>
                  </div>
                  <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDropdownToggle(section?.id)}
                className="p-1 h-auto">

                    <Icon
                  name={activeDropdown === section?.id ? 'ChevronUp' : 'ChevronDown'}
                  size={16}
                  className={currentSection?.id === section?.id ? 'text-primary-foreground' : 'text-muted-foreground'} />

                  </Button>
                </div>
                
                {/* Collapsible Menu Items */}
                <div className={`overflow-hidden transition-all duration-300 ${
            activeDropdown === section?.id ? 'max-h-96' : 'max-h-0'}`
            }>
                  {section?.items?.map((item) =>
              <Link
                key={item?.path}
                to={item?.path}
                onClick={closeMobileMenu}
                className={`block px-4 py-3 text-sm font-medium brutalist-transition hover:bg-muted ${
                location?.pathname === item?.path ?
                'bg-primary text-primary-foreground' :
                'text-popover-foreground'}`
                }>

                      <div className="flex items-center justify-between">
                        {item?.label}
                        {item?.path === '/booking-approval-queue' && notifications > 0 &&
                  <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-error-foreground bg-error brutalist-border border-error">
                            {notifications}
                          </span>
                  }
                      </div>
                    </Link>
              )}
                </div>
              </div>
          )}
          </div>
        </div>
      }
    </header>);

};

export default Header;