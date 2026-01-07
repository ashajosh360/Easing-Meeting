import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ErrorLogPanel = ({ errors, onClearLogs, onExportLogs }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState('all');

  const severityColors = {
    critical: 'text-error bg-error/10 border-error',
    high: 'text-warning bg-warning/10 border-warning',
    medium: 'text-accent bg-accent/10 border-accent',
    low: 'text-muted-foreground bg-muted border-border'
  };

  const filteredErrors = errors?.filter(error => {
    const matchesSearch = error?.message?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         error?.system?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesSeverity = selectedSeverity === 'all' || error?.severity === selectedSeverity;
    return matchesSearch && matchesSeverity;
  });

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp)?.toLocaleString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return 'AlertCircle';
      case 'high': return 'AlertTriangle';
      case 'medium': return 'Info';
      case 'low': return 'Minus';
      default: return 'Circle';
    }
  };

  return (
    <div className="bg-card brutalist-border border-border brutalist-shadow">
      {/* Header */}
      <div className="p-6 border-b-3 border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading font-700 text-xl text-card-foreground">
            ERROR LOG MONITOR
          </h2>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onExportLogs}
              className="brutalist-border border-border hover:border-primary"
            >
              <Icon name="Download" size={16} className="mr-2" />
              EXPORT
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={onClearLogs}
              className="brutalist-border border-error"
            >
              <Icon name="Trash2" size={16} className="mr-2" />
              CLEAR
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            type="search"
            placeholder="Search errors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="brutalist-border border-border"
          />
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e?.target?.value)}
            className="px-3 py-2 bg-input text-foreground brutalist-border border-border font-mono text-sm"
          >
            <option value="all">ALL SEVERITIES</option>
            <option value="critical">CRITICAL</option>
            <option value="high">HIGH</option>
            <option value="medium">MEDIUM</option>
            <option value="low">LOW</option>
          </select>
        </div>
      </div>
      {/* Error List */}
      <div className="max-h-96 overflow-y-auto">
        {filteredErrors?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="CheckCircle" size={48} className="mx-auto mb-4 text-success" />
            <p className="text-lg font-heading text-muted-foreground">
              NO ERRORS FOUND
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              {searchTerm || selectedSeverity !== 'all' ?'Try adjusting your filters' :'All systems are running smoothly'}
            </p>
          </div>
        ) : (
          <div className="divide-y-3 divide-border">
            {filteredErrors?.map((error, index) => (
              <div key={error?.id} className="p-4 hover:bg-muted/50 brutalist-transition">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <Icon 
                      name={getSeverityIcon(error?.severity)} 
                      size={20} 
                      className={severityColors?.[error?.severity]?.split(' ')?.[0]} 
                    />
                    <div>
                      <div className="font-mono text-sm text-muted-foreground">
                        {formatTimestamp(error?.timestamp)}
                      </div>
                      <div className="font-heading font-700 text-foreground">
                        {error?.system}
                      </div>
                    </div>
                  </div>
                  <div className={`px-2 py-1 brutalist-border text-xs font-mono uppercase ${severityColors?.[error?.severity]}`}>
                    {error?.severity}
                  </div>
                </div>

                <div className="ml-8 space-y-2">
                  <p className="text-sm text-foreground">
                    {error?.message}
                  </p>
                  
                  {error?.details && (
                    <div className="bg-muted p-3 brutalist-border border-border">
                      <div className="text-xs font-mono text-muted-foreground mb-1">
                        TECHNICAL DETAILS:
                      </div>
                      <pre className="text-xs font-mono text-foreground whitespace-pre-wrap">
                        {error?.details}
                      </pre>
                    </div>
                  )}

                  {error?.resolution && (
                    <div className="bg-success/10 p-3 brutalist-border border-success">
                      <div className="text-xs font-mono text-success mb-1">
                        RECOMMENDED ACTION:
                      </div>
                      <p className="text-xs text-foreground">
                        {error?.resolution}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center space-x-4 text-xs font-mono text-muted-foreground">
                    <span>ERROR CODE: {error?.code}</span>
                    <span>OCCURRENCES: {error?.count}</span>
                    {error?.lastOccurrence && (
                      <span>LAST: {formatTimestamp(error?.lastOccurrence)}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Summary Footer */}
      <div className="p-4 border-t-3 border-border bg-muted">
        <div className="flex items-center justify-between text-sm font-mono">
          <span className="text-muted-foreground">
            SHOWING {filteredErrors?.length} OF {errors?.length} ERRORS
          </span>
          <div className="flex space-x-4">
            <span className="text-error">
              CRITICAL: {errors?.filter(e => e?.severity === 'critical')?.length}
            </span>
            <span className="text-warning">
              HIGH: {errors?.filter(e => e?.severity === 'high')?.length}
            </span>
            <span className="text-accent">
              MEDIUM: {errors?.filter(e => e?.severity === 'medium')?.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorLogPanel;