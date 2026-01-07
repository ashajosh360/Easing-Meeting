import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import all components
import KPICard from './components/KPICard';
import UtilizationHeatMap from './components/UtilizationHeatMap';
import AnalyticsChart from './components/AnalyticsChart';
import FilterPanel from './components/FilterPanel';
import RecommendationPanel from './components/RecommendationPanel';
import ExportPanel from './components/ExportPanel';

const RoomUtilizationAnalytics = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [filters, setFilters] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock data for KPIs
  const kpiData = [
    {
      title: 'Overall Utilization',
      value: '67',
      unit: '%',
      change: 5.2,
      changeType: 'positive',
      icon: 'TrendingUp',
      description: 'Average room utilization across all spaces',
      trend: [45, 52, 58, 61, 67, 65, 67]
    },
    {
      title: 'No-Show Rate',
      value: '12',
      unit: '%',
      change: -2.1,
      changeType: 'positive',
      icon: 'UserX',
      description: 'Percentage of bookings with no attendance',
      trend: [18, 16, 15, 14, 12, 13, 12]
    },
    {
      title: 'Cost Per Booking',
      value: '45',
      unit: 'USD',
      change: -8.5,
      changeType: 'positive',
      icon: 'DollarSign',
      description: 'Average operational cost per room booking',
      trend: [52, 49, 47, 46, 45, 44, 45]
    },
    {
      title: 'Peak Occupancy',
      value: '92',
      unit: '%',
      change: 3.7,
      changeType: 'warning',
      icon: 'Users',
      description: 'Maximum utilization during peak hours',
      trend: [85, 87, 89, 91, 92, 90, 92]
    }
  ];

  // Mock data for charts
  const utilizationTrendData = [
    { name: 'Jan', value: 58 },
    { name: 'Feb', value: 62 },
    { name: 'Mar', value: 65 },
    { name: 'Apr', value: 59 },
    { name: 'May', value: 67 },
    { name: 'Jun', value: 71 },
    { name: 'Jul', value: 69 },
    { name: 'Aug', value: 73 },
    { name: 'Sep', value: 67 },
    { name: 'Oct', value: 70 },
    { name: 'Nov', value: 68 },
    { name: 'Dec', value: 67 }
  ];

  const roomTypeData = [
    { name: 'Conference Rooms', value: 45 },
    { name: 'Meeting Rooms', value: 78 },
    { name: 'Huddle Spaces', value: 92 },
    { name: 'Boardrooms', value: 34 },
    { name: 'Training Rooms', value: 56 },
    { name: 'Phone Booths', value: 87 }
  ];

  const departmentUsageData = [
    { name: 'Engineering', value: 28 },
    { name: 'Sales', value: 22 },
    { name: 'Marketing', value: 18 },
    { name: 'HR', value: 12 },
    { name: 'Finance', value: 10 },
    { name: 'Operations', value: 10 }
  ];

  const peakHoursData = [
    { name: '08:00', value: 23 },
    { name: '09:00', value: 45 },
    { name: '10:00', value: 67 },
    { name: '11:00', value: 78 },
    { name: '12:00', value: 34 },
    { name: '13:00', value: 56 },
    { name: '14:00', value: 89 },
    { name: '15:00', value: 92 },
    { name: '16:00', value: 76 },
    { name: '17:00', value: 54 },
    { name: '18:00', value: 32 }
  ];

  // Mock heat map data
  const heatMapData = Array.from({ length: 7 }, () => 
    Array.from({ length: 12 }, () => Math.floor(Math.random() * 100))
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'trends', label: 'Trends', icon: 'TrendingUp' },
    { id: 'heatmap', label: 'Heat Map', icon: 'Grid3X3' },
    { id: 'recommendations', label: 'Recommendations', icon: 'Lightbulb' },
    { id: 'export', label: 'Export', icon: 'Download' }
  ];

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Update timestamp every minute
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // In real app, this would trigger data refetch
    console.log('Filters updated:', newFilters);
  };

  const handleHeatMapCellClick = (cellData) => {
    alert(`Clicked: ${cellData?.day} ${cellData?.time} - ${cellData?.utilization}% utilization`);
  };

  const handleExport = (exportConfig) => {
    console.log('Export initiated:', exportConfig);
  };

  const handleRefreshData = () => {
    setIsLoading(true);
    setLastUpdated(new Date());
    
    // Simulate data refresh
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>Room Utilization Analytics - BrutalistBooker</title>
          <meta name="description" content="Comprehensive analytics dashboard for room utilization insights and optimization recommendations" />
        </Helmet>
        
        <Header userRole="admin" />
        
        <main className="pt-16">
          <div className="flex items-center justify-center min-h-96">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary brutalist-border border-primary flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Icon name="BarChart3" size={32} className="text-primary-foreground" />
              </div>
              <h2 className="font-heading font-700 text-xl text-foreground mb-2">
                LOADING ANALYTICS DATA
              </h2>
              <p className="text-sm text-muted-foreground">
                Processing utilization metrics and generating insights...
              </p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Room Utilization Analytics - BrutalistBooker</title>
        <meta name="description" content="Advanced analytics dashboard for room utilization patterns, efficiency metrics, and data-driven optimization insights." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header userRole="admin" />
        
        <main className="pt-16">
          {/* Page Header */}
          <div className="bg-card brutalist-border border-b-3 border-border p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-heading font-900 text-3xl text-foreground mb-2">
                  ROOM UTILIZATION ANALYTICS
                </h1>
                <p className="text-muted-foreground">
                  Comprehensive insights into space utilization patterns and optimization opportunities
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="font-mono text-sm text-muted-foreground">
                    Last Updated: {lastUpdated?.toLocaleTimeString()}
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">
                    Data refreshes every 15 minutes
                  </div>
                </div>
                
                <Button
                  variant="outline"
                  onClick={handleRefreshData}
                  iconName="RefreshCw"
                  iconPosition="left"
                  disabled={isLoading}
                >
                  Refresh
                </Button>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="p-8 pb-0">
            <FilterPanel onFiltersChange={handleFiltersChange} />
          </div>

          {/* Navigation Tabs */}
          <div className="px-8 py-4">
            <div className="flex items-center space-x-1 bg-muted brutalist-border border-border p-1">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-3 brutalist-border brutalist-transition ${
                    activeTab === tab?.id
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-transparent text-muted-foreground border-transparent hover:border-border hover:text-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span className="font-mono text-sm uppercase">{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="p-8 pt-4">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {kpiData?.map((kpi, index) => (
                    <KPICard key={index} {...kpi} />
                  ))}
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <AnalyticsChart
                    title="UTILIZATION TREND"
                    description="Monthly room utilization percentage over time"
                    data={utilizationTrendData}
                    type="line"
                    height={300}
                  />
                  
                  <AnalyticsChart
                    title="ROOM TYPE USAGE"
                    description="Utilization rates by room category"
                    data={roomTypeData}
                    type="bar"
                    height={300}
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <AnalyticsChart
                    title="DEPARTMENT USAGE"
                    description="Room booking distribution by department"
                    data={departmentUsageData}
                    type="pie"
                    height={300}
                  />
                  
                  <AnalyticsChart
                    title="PEAK HOURS ANALYSIS"
                    description="Hourly utilization patterns throughout the day"
                    data={peakHoursData}
                    type="bar"
                    height={300}
                  />
                </div>
              </div>
            )}

            {activeTab === 'trends' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-6">
                  <AnalyticsChart
                    title="UTILIZATION TREND ANALYSIS"
                    description="Detailed monthly utilization patterns with forecasting"
                    data={utilizationTrendData}
                    type="line"
                    height={400}
                  />
                  
                  <AnalyticsChart
                    title="PEAK HOURS DETAILED BREAKDOWN"
                    description="Hourly utilization with capacity analysis"
                    data={peakHoursData}
                    type="bar"
                    height={400}
                  />
                </div>
              </div>
            )}

            {activeTab === 'heatmap' && (
              <div className="space-y-8">
                <UtilizationHeatMap
                  data={heatMapData}
                  onCellClick={handleHeatMapCellClick}
                />
              </div>
            )}

            {activeTab === 'recommendations' && (
              <div className="space-y-8">
                <RecommendationPanel />
              </div>
            )}

            {activeTab === 'export' && (
              <div className="space-y-8">
                <ExportPanel onExport={handleExport} />
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default RoomUtilizationAnalytics;