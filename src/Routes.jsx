import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import RoomBookingDashboard from './pages/room-booking-dashboard';
import IntegrationStatusMonitor from './pages/integration-status-monitor';
import BookingApprovalQueue from './pages/booking-approval-queue';
import QuickRoomBookingForm from './pages/quick-room-booking-form';
import NotificationCenter from './pages/notification-center';
import SystemConfigurationPanel from './pages/system-configuration-panel';
import RoomManagementConsole from './pages/room-management-console';
import RoomUtilizationAnalytics from './pages/room-utilization-analytics';
import BookingCalendarGrid from './pages/booking-calendar-grid';
import UserAccountManagement from './pages/user-account-management';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<BookingApprovalQueue />} />
        <Route path="/room-booking-dashboard" element={<RoomBookingDashboard />} />
        <Route path="/integration-status-monitor" element={<IntegrationStatusMonitor />} />
        <Route path="/booking-approval-queue" element={<BookingApprovalQueue />} />
        <Route path="/quick-room-booking-form" element={<QuickRoomBookingForm />} />
        <Route path="/notification-center" element={<NotificationCenter />} />
        <Route path="/system-configuration-panel" element={<SystemConfigurationPanel />} />
        <Route path="/room-management-console" element={<RoomManagementConsole />} />
        <Route path="/room-utilization-analytics" element={<RoomUtilizationAnalytics />} />
        <Route path="/booking-calendar-grid" element={<BookingCalendarGrid />} />
        <Route path="/user-account-management" element={<UserAccountManagement />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
