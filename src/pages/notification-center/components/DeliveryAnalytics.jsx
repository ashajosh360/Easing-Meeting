import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const DeliveryAnalytics = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('delivery_rate');
  const [analyticsData, setAnalyticsData] = useState({});

  const timeRangeOptions = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' }
  ];

  const metricOptions = [
    { value: 'delivery_rate', label: 'Delivery Rate' },
    { value: 'open_rate', label: 'Open Rate' },
    { value: 'response_time', label: 'Response Time' },
    { value: 'volume', label: 'Volume' }
  ];

  useEffect(() => {
    // Mock analytics data
    const mockData = {
      deliveryTrends: [
        { date: '09/01', sent: 245, delivered: 238, failed: 7, opened: 156 },
        { date: '09/02', sent: 312, delivered: 298, failed: 14, opened: 189 },
        { date: '09/03', sent: 189, delivered: 185, failed: 4, opened: 124 },
        { date: '09/04', sent: 267, delivered: 259, failed: 8, opened: 167 },
        { date: '09/05', sent: 334, delivered: 321, failed: 13, opened: 203 },
        { date: '09/06', sent: 298, delivered: 289, failed: 9, opened: 178 }
      ],
      channelPerformance: [
        { channel: 'Email', sent: 1245, delivered: 1198, rate: 96.2, avgResponseTime: 145 },
        { channel: 'Slack', sent: 567, delivered: 559, rate: 98.6, avgResponseTime: 89 },
        { channel: 'SMS', sent: 234, delivered: 221, rate: 94.4, avgResponseTime: 234 },
        { channel: 'Push', sent: 456, delivered: 398, rate: 87.3, avgResponseTime: 67 },
        { channel: 'In-App', sent: 123, delivered: 119, rate: 96.7, avgResponseTime: 23 }
      ],
      messageTypes: [
        { type: 'Booking Confirmation', count: 1247, color: '#000000' },
        { type: 'Booking Reminder', count: 892, color: '#696969' },
        { type: 'Cancellation', count: 342, color: '#CC0000' },
        { type: 'System Alert', count: 156, color: '#FF6600' },
        { type: 'Approval Request', count: 89, color: '#006600' }
      ],
      responseMetrics: {
        avgOpenTime: '2.3 minutes',
        avgResponseTime: '8.7 minutes',
        peakHour: '10:00 AM',
        bestPerformingDay: 'Tuesday'
      }
    };

    setAnalyticsData(mockData);
  }, [timeRange]);

  const COLORS = ['#000000', '#696969', '#CC0000', '#FF6600', '#006600'];

  return (
    <div className="bg-card brutalist-border border-3 border-border">
      <div className="p-4 border-b-3 border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="BarChart3" size={20} className="text-foreground" />
            <h2 className="font-heading font-700 text-lg text-foreground">DELIVERY ANALYTICS</h2>
          </div>
          <div className="flex items-center space-x-2">
            <Select
              options={timeRangeOptions}
              value={timeRange}
              onChange={setTimeRange}
              className="w-40"
            />
            <Select
              options={metricOptions}
              value={selectedMetric}
              onChange={setSelectedMetric}
              className="w-40"
            />
          </div>
        </div>
      </div>
      <div className="p-4">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-background brutalist-border border-border p-4 text-center">
            <div className="text-2xl font-heading font-900 text-success">96.8%</div>
            <div className="text-xs font-mono text-muted-foreground">DELIVERY RATE</div>
          </div>
          <div className="bg-background brutalist-border border-border p-4 text-center">
            <div className="text-2xl font-heading font-900 text-primary">62.4%</div>
            <div className="text-xs font-mono text-muted-foreground">OPEN RATE</div>
          </div>
          <div className="bg-background brutalist-border border-border p-4 text-center">
            <div className="text-2xl font-heading font-900 text-warning">127ms</div>
            <div className="text-xs font-mono text-muted-foreground">AVG RESPONSE</div>
          </div>
          <div className="bg-background brutalist-border border-border p-4 text-center">
            <div className="text-2xl font-heading font-900 text-foreground">2,625</div>
            <div className="text-xs font-mono text-muted-foreground">TOTAL SENT</div>
          </div>
        </div>

        {/* Delivery Trends Chart */}
        <div className="mb-6">
          <h3 className="font-heading font-700 text-sm text-foreground mb-3">DELIVERY TRENDS</h3>
          <div className="bg-background brutalist-border border-border p-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analyticsData?.deliveryTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#696969" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#000000"
                    fontSize={12}
                    fontFamily="JetBrains Mono"
                  />
                  <YAxis 
                    stroke="#000000"
                    fontSize={12}
                    fontFamily="JetBrains Mono"
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#909090',
                      border: '3px solid #000000',
                      borderRadius: '0',
                      fontFamily: 'JetBrains Mono',
                      fontSize: '12px'
                    }}
                  />
                  <Bar dataKey="sent" fill="#696969" name="Sent" />
                  <Bar dataKey="delivered" fill="#000000" name="Delivered" />
                  <Bar dataKey="failed" fill="#CC0000" name="Failed" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Channel Performance */}
          <div>
            <h3 className="font-heading font-700 text-sm text-foreground mb-3">CHANNEL PERFORMANCE</h3>
            <div className="bg-background brutalist-border border-border">
              <div className="p-4">
                <div className="space-y-3">
                  {analyticsData?.channelPerformance?.map((channel) => (
                    <div key={channel?.channel} className="flex items-center justify-between p-3 bg-muted brutalist-border border-border">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-primary brutalist-border border-primary" />
                        <div>
                          <div className="font-medium text-sm text-foreground">{channel?.channel}</div>
                          <div className="text-xs font-mono text-muted-foreground">
                            {channel?.delivered}/{channel?.sent} delivered
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-heading font-700 text-sm text-foreground">
                          {channel?.rate}%
                        </div>
                        <div className="text-xs font-mono text-muted-foreground">
                          {channel?.avgResponseTime}ms
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Message Types Distribution */}
          <div>
            <h3 className="font-heading font-700 text-sm text-foreground mb-3">MESSAGE TYPES</h3>
            <div className="bg-background brutalist-border border-border p-4">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analyticsData?.messageTypes}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                      stroke="#000000"
                      strokeWidth={2}
                    >
                      {analyticsData?.messageTypes?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS?.[index % COLORS?.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#909090',
                        border: '3px solid #000000',
                        borderRadius: '0',
                        fontFamily: 'JetBrains Mono',
                        fontSize: '12px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-2">
                {analyticsData?.messageTypes?.map((type, index) => (
                  <div key={type?.type} className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 brutalist-border border-black"
                        style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}
                      />
                      <span className="text-foreground">{type?.type}</span>
                    </div>
                    <span className="font-mono text-muted-foreground">
                      {type?.count?.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Response Metrics */}
        <div className="mt-6">
          <h3 className="font-heading font-700 text-sm text-foreground mb-3">RESPONSE METRICS</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-background brutalist-border border-border p-4 text-center">
              <div className="text-lg font-heading font-700 text-foreground">
                {analyticsData?.responseMetrics?.avgOpenTime}
              </div>
              <div className="text-xs font-mono text-muted-foreground">AVG OPEN TIME</div>
            </div>
            <div className="bg-background brutalist-border border-border p-4 text-center">
              <div className="text-lg font-heading font-700 text-foreground">
                {analyticsData?.responseMetrics?.avgResponseTime}
              </div>
              <div className="text-xs font-mono text-muted-foreground">AVG RESPONSE TIME</div>
            </div>
            <div className="bg-background brutalist-border border-border p-4 text-center">
              <div className="text-lg font-heading font-700 text-foreground">
                {analyticsData?.responseMetrics?.peakHour}
              </div>
              <div className="text-xs font-mono text-muted-foreground">PEAK HOUR</div>
            </div>
            <div className="bg-background brutalist-border border-border p-4 text-center">
              <div className="text-lg font-heading font-700 text-foreground">
                {analyticsData?.responseMetrics?.bestPerformingDay}
              </div>
              <div className="text-xs font-mono text-muted-foreground">BEST DAY</div>
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="mt-6 flex items-center justify-between p-4 bg-muted brutalist-border border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Download" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">EXPORT ANALYTICS</span>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              className="brutalist-border border-border hover:border-primary"
            >
              <Icon name="FileText" size={14} className="mr-1" />
              CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="brutalist-border border-border hover:border-primary"
            >
              <Icon name="FileImage" size={14} className="mr-1" />
              PDF
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="brutalist-border border-border hover:border-primary"
            >
              <Icon name="BarChart3" size={14} className="mr-1" />
              EXCEL
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryAnalytics;