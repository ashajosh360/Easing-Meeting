import React from 'react';
import Icon from '../../../components/AppIcon';

const KPICard = ({ 
  title, 
  value, 
  unit = '', 
  change, 
  changeType = 'neutral', 
  icon, 
  description,
  trend = [] 
}) => {
  const getChangeColor = () => {
    switch (changeType) {
      case 'positive': return 'text-success';
      case 'negative': return 'text-error';
      case 'warning': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const getChangeIcon = () => {
    if (changeType === 'positive') return 'TrendingUp';
    if (changeType === 'negative') return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className="bg-card brutalist-border border-border brutalist-shadow p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary brutalist-border border-primary flex items-center justify-center">
            <Icon name={icon} size={24} className="text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider">
              {title}
            </h3>
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          </div>
        </div>
        {change !== undefined && (
          <div className={`flex items-center space-x-1 ${getChangeColor()}`}>
            <Icon name={getChangeIcon()} size={16} />
            <span className="font-mono font-700 text-sm">
              {change > 0 ? '+' : ''}{change}%
            </span>
          </div>
        )}
      </div>
      <div className="flex items-baseline space-x-2">
        <span className="font-data text-3xl text-foreground">
          {value}
        </span>
        {unit && (
          <span className="font-mono text-lg text-muted-foreground uppercase">
            {unit}
          </span>
        )}
      </div>
      {trend?.length > 0 && (
        <div className="mt-4 flex items-end space-x-1 h-8">
          {trend?.map((point, index) => (
            <div
              key={index}
              className="bg-muted flex-1 brutalist-border border-border"
              style={{ height: `${(point / Math.max(...trend)) * 100}%` }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default KPICard;