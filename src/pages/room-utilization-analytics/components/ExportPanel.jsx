import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ExportPanel = ({ onExport }) => {
  const [exportConfig, setExportConfig] = useState({
    format: 'pdf',
    reportType: 'summary',
    dateRange: 'last_30_days',
    includeCharts: true,
    includeRecommendations: true,
    includeRawData: false
  });

  const [isExporting, setIsExporting] = useState(false);

  const formatOptions = [
    { value: 'pdf', label: 'PDF Report', description: 'Formatted report with charts and analysis' },
    { value: 'excel', label: 'Excel Spreadsheet', description: 'Raw data with pivot tables' },
    { value: 'csv', label: 'CSV Data', description: 'Comma-separated values for analysis' },
    { value: 'powerpoint', label: 'PowerPoint', description: 'Presentation-ready slides' }
  ];

  const reportTypeOptions = [
    { value: 'summary', label: 'Executive Summary', description: 'High-level overview and KPIs' },
    { value: 'detailed', label: 'Detailed Analysis', description: 'Comprehensive room-by-room breakdown' },
    { value: 'trends', label: 'Trend Analysis', description: 'Historical patterns and forecasting' },
    { value: 'custom', label: 'Custom Report', description: 'User-defined metrics and sections' }
  ];

  const dateRangeOptions = [
    { value: 'last_7_days', label: 'Last 7 Days' },
    { value: 'last_30_days', label: 'Last 30 Days' },
    { value: 'last_90_days', label: 'Last 90 Days' },
    { value: 'this_quarter', label: 'This Quarter' },
    { value: 'last_quarter', label: 'Last Quarter' },
    { value: 'this_year', label: 'This Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      // Mock export process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate mock file based on format
      const fileName = `room_utilization_${exportConfig?.reportType}_${Date.now()}.${exportConfig?.format}`;
      
      // Mock file download
      const mockData = generateMockExportData();
      const blob = new Blob([mockData], { 
        type: getMimeType(exportConfig.format) 
      });
      
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a?.click();
      URL.revokeObjectURL(url);
      
      onExport && onExport(exportConfig);
      
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const generateMockExportData = () => {
    switch (exportConfig?.format) {
      case 'csv':
        return `Room,Date,Utilization Rate,Bookings,No-Shows,Revenue
Conference A-301,2025-01-01,75%,8,1,$240
Meeting B-205,2025-01-01,45%,6,2,$120
Huddle C-101,2025-01-01,90%,12,0,$180`;
      
      case 'excel':
        return 'Mock Excel data would be generated here';
      
      default:
        return `Room Utilization Analytics Report
Generated: ${new Date()?.toLocaleString()}
Report Type: ${exportConfig?.reportType}
Date Range: ${exportConfig?.dateRange}

Key Metrics:
- Average Utilization: 67%
- Total Bookings: 1,247
- No-Show Rate: 12%
- Cost per Booking: $45

This is a mock export for demonstration purposes.`;
    }
  };

  const getMimeType = (format) => {
    switch (format) {
      case 'pdf': return 'application/pdf';
      case 'excel': return 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
      case 'csv': return 'text/csv';
      case 'powerpoint': return 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
      default: return 'text/plain';
    }
  };

  const getFormatIcon = (format) => {
    switch (format) {
      case 'pdf': return 'FileText';
      case 'excel': return 'Sheet';
      case 'csv': return 'Database';
      case 'powerpoint': return 'Presentation';
      default: return 'File';
    }
  };

  return (
    <div className="bg-card brutalist-border border-border brutalist-shadow">
      <div className="p-6 border-b-3 border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-success brutalist-border border-success flex items-center justify-center">
            <Icon name="Download" size={20} className="text-success-foreground" />
          </div>
          <div>
            <h2 className="font-heading font-700 text-xl text-foreground">
              EXPORT ANALYTICS
            </h2>
            <p className="text-sm text-muted-foreground">
              Generate comprehensive reports for stakeholders and budget planning
            </p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Export Configuration */}
          <div className="space-y-4">
            <h3 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider">
              Report Configuration
            </h3>

            <Select
              label="Export Format"
              description="Choose the output format for your report"
              options={formatOptions}
              value={exportConfig?.format}
              onChange={(value) => setExportConfig(prev => ({ ...prev, format: value }))}
            />

            <Select
              label="Report Type"
              description="Select the level of detail for your report"
              options={reportTypeOptions}
              value={exportConfig?.reportType}
              onChange={(value) => setExportConfig(prev => ({ ...prev, reportType: value }))}
            />

            <Select
              label="Date Range"
              description="Choose the time period for analysis"
              options={dateRangeOptions}
              value={exportConfig?.dateRange}
              onChange={(value) => setExportConfig(prev => ({ ...prev, dateRange: value }))}
            />
          </div>

          {/* Export Options */}
          <div className="space-y-4">
            <h3 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider">
              Include in Export
            </h3>

            <div className="space-y-3">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={exportConfig?.includeCharts}
                  onChange={(e) => setExportConfig(prev => ({ 
                    ...prev, 
                    includeCharts: e?.target?.checked 
                  }))}
                  className="w-4 h-4 brutalist-border border-border"
                />
                <div>
                  <span className="font-mono text-sm text-foreground">Charts & Visualizations</span>
                  <p className="text-xs text-muted-foreground">Include all charts and heat maps</p>
                </div>
              </label>

              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={exportConfig?.includeRecommendations}
                  onChange={(e) => setExportConfig(prev => ({ 
                    ...prev, 
                    includeRecommendations: e?.target?.checked 
                  }))}
                  className="w-4 h-4 brutalist-border border-border"
                />
                <div>
                  <span className="font-mono text-sm text-foreground">AI Recommendations</span>
                  <p className="text-xs text-muted-foreground">Include optimization suggestions</p>
                </div>
              </label>

              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={exportConfig?.includeRawData}
                  onChange={(e) => setExportConfig(prev => ({ 
                    ...prev, 
                    includeRawData: e?.target?.checked 
                  }))}
                  className="w-4 h-4 brutalist-border border-border"
                />
                <div>
                  <span className="font-mono text-sm text-foreground">Raw Data Tables</span>
                  <p className="text-xs text-muted-foreground">Include detailed booking data</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Preview Section */}
        <div className="mt-8 p-4 bg-muted brutalist-border border-border">
          <h3 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider mb-3">
            Export Preview
          </h3>
          
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-card brutalist-border border-border flex items-center justify-center">
              <Icon name={getFormatIcon(exportConfig?.format)} size={24} className="text-foreground" />
            </div>
            
            <div className="flex-1">
              <div className="font-mono text-sm text-foreground">
                room_utilization_{exportConfig?.reportType}_{new Date()?.toISOString()?.split('T')?.[0]}.{exportConfig?.format}
              </div>
              <div className="text-xs text-muted-foreground">
                Estimated size: {exportConfig?.includeCharts ? '2.4' : '0.8'} MB • 
                {exportConfig?.reportType === 'detailed' ? '15-20' : '5-8'} pages
              </div>
            </div>
          </div>
        </div>

        {/* Export Actions */}
        <div className="mt-6 flex items-center justify-between">
          <div className="text-xs text-muted-foreground">
            Reports are generated in real-time and may take 30-60 seconds for large datasets
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={() => setExportConfig({
                format: 'pdf',
                reportType: 'summary',
                dateRange: 'last_30_days',
                includeCharts: true,
                includeRecommendations: true,
                includeRawData: false
              })}
              iconName="RotateCcw"
              iconPosition="left"
            >
              Reset
            </Button>
            
            <Button
              variant="default"
              onClick={handleExport}
              disabled={isExporting}
              loading={isExporting}
              iconName="Download"
              iconPosition="left"
            >
              {isExporting ? 'Generating...' : 'Export Report'}
            </Button>
          </div>
        </div>

        {/* Quick Export Templates */}
        <div className="mt-6 pt-6 border-t-3 border-border">
          <h3 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider mb-4">
            Quick Export Templates
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="p-4 h-auto flex-col items-start"
              onClick={() => {
                setExportConfig({
                  format: 'pdf',
                  reportType: 'summary',
                  dateRange: 'last_30_days',
                  includeCharts: true,
                  includeRecommendations: true,
                  includeRawData: false
                });
                handleExport();
              }}
            >
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="FileText" size={16} />
                <span className="font-mono text-sm">Executive Summary</span>
              </div>
              <span className="text-xs text-muted-foreground text-left">
                PDF report with KPIs and recommendations for leadership
              </span>
            </Button>

            <Button
              variant="outline"
              className="p-4 h-auto flex-col items-start"
              onClick={() => {
                setExportConfig({
                  format: 'excel',
                  reportType: 'detailed',
                  dateRange: 'last_90_days',
                  includeCharts: false,
                  includeRecommendations: false,
                  includeRawData: true
                });
                handleExport();
              }}
            >
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Sheet" size={16} />
                <span className="font-mono text-sm">Data Analysis</span>
              </div>
              <span className="text-xs text-muted-foreground text-left">
                Excel file with raw data for custom analysis
              </span>
            </Button>

            <Button
              variant="outline"
              className="p-4 h-auto flex-col items-start"
              onClick={() => {
                setExportConfig({
                  format: 'powerpoint',
                  reportType: 'trends',
                  dateRange: 'this_quarter',
                  includeCharts: true,
                  includeRecommendations: true,
                  includeRawData: false
                });
                handleExport();
              }}
            >
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Presentation" size={16} />
                <span className="font-mono text-sm">Presentation</span>
              </div>
              <span className="text-xs text-muted-foreground text-left">
                PowerPoint slides ready for stakeholder meetings
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportPanel;