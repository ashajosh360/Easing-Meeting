import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const AnalyticsChart = ({ 
  title, 
  description, 
  data, 
  type = 'bar', 
  height = 300,
  showExport = true 
}) => {
  const [chartType, setChartType] = useState(type);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const chartTypes = [
    { type: 'bar', icon: 'BarChart3', label: 'Bar Chart' },
    { type: 'line', icon: 'TrendingUp', label: 'Line Chart' },
    { type: 'pie', icon: 'PieChart', label: 'Pie Chart' }
  ];

  const colors = ['#000000', '#696969', '#CC0000', '#FF6600', '#006600'];

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 20, right: 30, left: 20, bottom: 5 }
    };

    switch (chartType) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
            <XAxis 
              dataKey="name" 
              stroke="#333333"
              fontSize={12}
              fontFamily="JetBrains Mono"
            />
            <YAxis 
              stroke="#333333"
              fontSize={12}
              fontFamily="JetBrains Mono"
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#909090',
                border: '3px solid #333333',
                borderRadius: 0,
                fontFamily: 'JetBrains Mono',
                fontSize: 12
              }}
            />
            <Legend 
              wrapperStyle={{
                fontFamily: 'JetBrains Mono',
                fontSize: 12
              }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#000000" 
              strokeWidth={3}
              dot={{ fill: '#000000', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        );

      case 'pie':
        return (
          <PieChart {...commonProps}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              stroke="#333333"
              strokeWidth={2}
            >
              {data?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors?.[index % colors?.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                backgroundColor: '#909090',
                border: '3px solid #333333',
                borderRadius: 0,
                fontFamily: 'JetBrains Mono',
                fontSize: 12
              }}
            />
            <Legend 
              wrapperStyle={{
                fontFamily: 'JetBrains Mono',
                fontSize: 12
              }}
            />
          </PieChart>
        );

      default: // bar
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
            <XAxis 
              dataKey="name" 
              stroke="#333333"
              fontSize={12}
              fontFamily="JetBrains Mono"
            />
            <YAxis 
              stroke="#333333"
              fontSize={12}
              fontFamily="JetBrains Mono"
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#909090',
                border: '3px solid #333333',
                borderRadius: 0,
                fontFamily: 'JetBrains Mono',
                fontSize: 12
              }}
            />
            <Legend 
              wrapperStyle={{
                fontFamily: 'JetBrains Mono',
                fontSize: 12
              }}
            />
            <Bar 
              dataKey="value" 
              fill="#000000" 
              stroke="#333333" 
              strokeWidth={2}
            />
          </BarChart>
        );
    }
  };

  const handleExport = () => {
    // Mock export functionality
    const csvData = data?.map(item => `${item?.name},${item?.value}`)?.join('\n');
    const blob = new Blob([`Name,Value\n${csvData}`], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title?.toLowerCase()?.replace(/\s+/g, '_')}_data.csv`;
    a?.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`bg-card brutalist-border border-border brutalist-shadow ${
      isFullscreen ? 'fixed inset-0 z-200 p-8' : ''
    }`}>
      <div className="p-6 border-b-3 border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-700 text-lg text-foreground mb-2">
              {title}
            </h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Chart Type Selector */}
            <div className="flex items-center space-x-1 mr-4">
              {chartTypes?.map((chart) => (
                <button
                  key={chart?.type}
                  onClick={() => setChartType(chart?.type)}
                  className={`p-2 brutalist-border brutalist-transition ${
                    chartType === chart?.type
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card text-card-foreground border-border hover:border-primary'
                  }`}
                  title={chart?.label}
                >
                  <Icon name={chart?.icon} size={16} />
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            {showExport && (
              <button
                onClick={handleExport}
                className="p-2 bg-card text-card-foreground brutalist-border border-border hover:border-success brutalist-transition"
                title="Export Data"
              >
                <Icon name="Download" size={16} />
              </button>
            )}
            
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 bg-card text-card-foreground brutalist-border border-border hover:border-primary brutalist-transition"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            >
              <Icon name={isFullscreen ? "Minimize2" : "Maximize2"} size={16} />
            </button>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div style={{ width: '100%', height: isFullscreen ? 'calc(100vh - 200px)' : height }}>
          <ResponsiveContainer>
            {renderChart()}
          </ResponsiveContainer>
        </div>
      </div>
      {isFullscreen && (
        <div className="absolute top-4 right-4">
          <button
            onClick={() => setIsFullscreen(false)}
            className="p-3 bg-error text-error-foreground brutalist-border border-error hover:bg-error/90 brutalist-transition"
          >
            <Icon name="X" size={20} />
          </button>
        </div>
      )}
    </div>
  );
};

export default AnalyticsChart;