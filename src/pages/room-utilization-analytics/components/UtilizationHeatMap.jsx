import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const UtilizationHeatMap = ({ data, onCellClick }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [hoveredCell, setHoveredCell] = useState(null);

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', 
    '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
  ];

  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const getIntensityClass = (utilization) => {
    if (utilization >= 90) return 'bg-error border-error';
    if (utilization >= 75) return 'bg-warning border-warning';
    if (utilization >= 50) return 'bg-primary border-primary';
    if (utilization >= 25) return 'bg-secondary border-secondary';
    return 'bg-muted border-border';
  };

  const getIntensityLabel = (utilization) => {
    if (utilization >= 90) return 'CRITICAL';
    if (utilization >= 75) return 'HIGH';
    if (utilization >= 50) return 'MEDIUM';
    if (utilization >= 25) return 'LOW';
    return 'MINIMAL';
  };

  return (
    <div className="bg-card brutalist-border border-border brutalist-shadow">
      <div className="p-6 border-b-3 border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-heading font-700 text-xl text-foreground mb-2">
              UTILIZATION HEAT MAP
            </h2>
            <p className="text-sm text-muted-foreground">
              Visual representation of room usage patterns across time periods
            </p>
          </div>
          <div className="flex items-center space-x-2">
            {['week', 'month', 'quarter']?.map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 font-mono text-sm uppercase brutalist-border brutalist-transition ${
                  selectedPeriod === period
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card text-card-foreground border-border hover:border-primary'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="p-6">
        {/* Legend */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <span className="font-mono text-sm text-muted-foreground uppercase">
              Utilization Level:
            </span>
            {[
              { range: '0-25%', class: 'bg-muted border-border', label: 'MINIMAL' },
              { range: '25-50%', class: 'bg-secondary border-secondary', label: 'LOW' },
              { range: '50-75%', class: 'bg-primary border-primary', label: 'MEDIUM' },
              { range: '75-90%', class: 'bg-warning border-warning', label: 'HIGH' },
              { range: '90%+', class: 'bg-error border-error', label: 'CRITICAL' }
            ]?.map((item) => (
              <div key={item?.range} className="flex items-center space-x-2">
                <div className={`w-4 h-4 brutalist-border ${item?.class}`} />
                <span className="font-mono text-xs text-muted-foreground">
                  {item?.label}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="Info" size={16} />
            <span className="font-mono text-xs">
              Click cells for detailed breakdown
            </span>
          </div>
        </div>

        {/* Heat Map Grid */}
        <div className="overflow-x-auto">
          <div className="min-w-full">
            {/* Time Header */}
            <div className="flex">
              <div className="w-16 h-12 flex items-center justify-center font-mono text-xs text-muted-foreground uppercase">
                Time
              </div>
              {timeSlots?.map((time) => (
                <div
                  key={time}
                  className="flex-1 min-w-16 h-12 flex items-center justify-center font-mono text-xs text-muted-foreground border-l border-border"
                >
                  {time}
                </div>
              ))}
            </div>

            {/* Days and Data */}
            {days?.map((day, dayIndex) => (
              <div key={day} className="flex border-t border-border">
                <div className="w-16 h-12 flex items-center justify-center font-mono text-xs text-muted-foreground uppercase bg-muted border-r border-border">
                  {day}
                </div>
                {timeSlots?.map((time, timeIndex) => {
                  const utilization = data?.[dayIndex]?.[timeIndex] || Math.floor(Math.random() * 100);
                  const cellKey = `${dayIndex}-${timeIndex}`;
                  
                  return (
                    <div
                      key={cellKey}
                      className={`flex-1 min-w-16 h-12 brutalist-border border-l border-border cursor-pointer brutalist-transition hover:scale-95 relative ${getIntensityClass(utilization)}`}
                      onClick={() => onCellClick && onCellClick({ day, time, utilization })}
                      onMouseEnter={() => setHoveredCell(cellKey)}
                      onMouseLeave={() => setHoveredCell(null)}
                    >
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="font-mono text-xs font-700 text-white">
                          {utilization}%
                        </span>
                      </div>

                      {/* Tooltip */}
                      {hoveredCell === cellKey && (
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-popover text-popover-foreground brutalist-border border-border brutalist-shadow z-50 whitespace-nowrap">
                          <div className="font-mono text-xs">
                            <div className="font-700">{day} {time}</div>
                            <div className="text-muted-foreground">
                              {utilization}% - {getIntensityLabel(utilization)}
                            </div>
                            <div className="text-muted-foreground">
                              Click for details
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-muted brutalist-border border-border p-4">
            <div className="font-mono text-xs text-muted-foreground uppercase mb-1">
              Peak Hour
            </div>
            <div className="font-data text-lg text-foreground">14:00</div>
          </div>
          <div className="bg-muted brutalist-border border-border p-4">
            <div className="font-mono text-xs text-muted-foreground uppercase mb-1">
              Peak Day
            </div>
            <div className="font-data text-lg text-foreground">TUESDAY</div>
          </div>
          <div className="bg-muted brutalist-border border-border p-4">
            <div className="font-mono text-xs text-muted-foreground uppercase mb-1">
              Avg Utilization
            </div>
            <div className="font-data text-lg text-foreground">67%</div>
          </div>
          <div className="bg-muted brutalist-border border-border p-4">
            <div className="font-mono text-xs text-muted-foreground uppercase mb-1">
              Underutilized Slots
            </div>
            <div className="font-data text-lg text-foreground">23</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UtilizationHeatMap;