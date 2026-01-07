import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';

const PerformanceMetrics = ({ metricsData, selectedTimeRange, onTimeRangeChange }) => {
  const timeRanges = [
    { value: '1h', label: '1 HOUR' },
    { value: '6h', label: '6 HOURS' },
    { value: '24h', label: '24 HOURS' },
    { value: '7d', label: '7 DAYS' },
    { value: '30d', label: '30 DAYS' }
  ];

  const formatMetricValue = (value, type) => {
    switch (type) {
      case 'responseTime':
        return `${value}ms`;
      case 'throughput':
        return `${value}/min`;
      case 'errorRate':
        return `${value}%`;
      case 'uptime':
        return `${value}%`;
      default:
        return value;
    }
  };

  const getMetricColor = (type) => {
    switch (type) {
      case 'responseTime':
        return '#CC0000'; // error color
      case 'throughput':
        return '#006600'; // success color
      case 'errorRate':
        return '#FF6600'; // warning color
      case 'uptime':
        return '#000000'; // primary color
      default:
        return '#696969'; // muted color
    }
  };

  const getMetricIcon = (type) => {
    switch (type) {
      case 'responseTime':
        return 'Clock';
      case 'throughput':
        return 'Activity';
      case 'errorRate':
        return 'AlertTriangle';
      case 'uptime':
        return 'CheckCircle';
      default:
        return 'BarChart3';
    }
  };

  const getCurrentValue = (type) => {
    const latestData = metricsData?.timeSeries?.[metricsData?.timeSeries?.length - 1];
    return latestData ? latestData?.[type] : 0;
  };

  const getAverageValue = (type) => {
    const values = metricsData?.timeSeries?.map(item => item?.[type]);
    return values?.reduce((sum, val) => sum + val, 0) / values?.length;
  };

  return (
    <div className="space-y-6">
      {/* Time Range Selector */}
      <div className="flex items-center justify-between">
        <h2 className="font-heading font-700 text-xl text-foreground">
          PERFORMANCE METRICS
        </h2>
        <div className="flex space-x-1">
          {timeRanges?.map((range) => (
            <button
              key={range?.value}
              onClick={() => onTimeRangeChange(range?.value)}
              className={`px-3 py-1 text-xs font-mono brutalist-border brutalist-transition ${
                selectedTimeRange === range?.value
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card text-card-foreground border-border hover:border-primary'
              }`}
            >
              {range?.label}
            </button>
          ))}
        </div>
      </div>
      {/* Metric Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {['responseTime', 'throughput', 'errorRate', 'uptime']?.map((metricType) => (
          <div key={metricType} className="bg-card brutalist-border border-border brutalist-shadow p-4">
            <div className="flex items-center justify-between mb-2">
              <Icon 
                name={getMetricIcon(metricType)} 
                size={20} 
                style={{ color: getMetricColor(metricType) }}
              />
              <div className="text-right">
                <div className="text-xs font-mono text-muted-foreground uppercase">
                  {metricType?.replace(/([A-Z])/g, ' $1')?.toUpperCase()}
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="font-data text-2xl text-foreground">
                {formatMetricValue(getCurrentValue(metricType), metricType)}
              </div>
              <div className="text-xs font-mono text-muted-foreground">
                AVG: {formatMetricValue(getAverageValue(metricType)?.toFixed(1), metricType)}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Response Time Chart */}
      <div className="bg-card brutalist-border border-border brutalist-shadow p-6">
        <h3 className="font-heading font-700 text-lg text-card-foreground mb-4">
          RESPONSE TIME TRENDS
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={metricsData?.timeSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
              <XAxis 
                dataKey="timestamp" 
                stroke="#696969"
                fontSize={12}
                fontFamily="JetBrains Mono"
              />
              <YAxis 
                stroke="#696969"
                fontSize={12}
                fontFamily="JetBrains Mono"
              />
              <Line 
                type="monotone" 
                dataKey="responseTime" 
                stroke="#CC0000" 
                strokeWidth={3}
                dot={{ fill: '#CC0000', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Throughput and Error Rate */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Throughput Chart */}
        <div className="bg-card brutalist-border border-border brutalist-shadow p-6">
          <h3 className="font-heading font-700 text-lg text-card-foreground mb-4">
            DATA THROUGHPUT
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metricsData?.timeSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
                <XAxis 
                  dataKey="timestamp" 
                  stroke="#696969"
                  fontSize={12}
                  fontFamily="JetBrains Mono"
                />
                <YAxis 
                  stroke="#696969"
                  fontSize={12}
                  fontFamily="JetBrains Mono"
                />
                <Bar 
                  dataKey="throughput" 
                  fill="#006600" 
                  stroke="#000000"
                  strokeWidth={2}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Error Rate Chart */}
        <div className="bg-card brutalist-border border-border brutalist-shadow p-6">
          <h3 className="font-heading font-700 text-lg text-card-foreground mb-4">
            ERROR RATE MONITORING
          </h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={metricsData?.timeSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
                <XAxis 
                  dataKey="timestamp" 
                  stroke="#696969"
                  fontSize={12}
                  fontFamily="JetBrains Mono"
                />
                <YAxis 
                  stroke="#696969"
                  fontSize={12}
                  fontFamily="JetBrains Mono"
                />
                <Line 
                  type="monotone" 
                  dataKey="errorRate" 
                  stroke="#FF6600" 
                  strokeWidth={3}
                  dot={{ fill: '#FF6600', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* System Load Indicators */}
      <div className="bg-card brutalist-border border-border brutalist-shadow p-6">
        <h3 className="font-heading font-700 text-lg text-card-foreground mb-4">
          SYSTEM LOAD INDICATORS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {metricsData?.systemLoad?.map((system) => (
            <div key={system?.name} className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-muted-foreground uppercase">
                  {system?.name}
                </span>
                <span className="font-data text-sm text-foreground">
                  {system?.load}%
                </span>
              </div>
              <div className="w-full bg-muted brutalist-border border-border h-4">
                <div 
                  className={`h-full brutalist-border ${
                    system?.load > 80 ? 'bg-error border-error' :
                    system?.load > 60 ? 'bg-warning border-warning': 'bg-success border-success'
                  }`}
                  style={{ width: `${system?.load}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PerformanceMetrics;