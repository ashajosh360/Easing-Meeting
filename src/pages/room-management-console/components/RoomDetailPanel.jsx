import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';

const RoomDetailPanel = ({ room, onClose, userRole }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!room) return null;

  const utilizationData = [
    { day: 'Mon', hours: 7.5, bookings: 5 },
    { day: 'Tue', hours: 8.0, bookings: 6 },
    { day: 'Wed', hours: 6.5, bookings: 4 },
    { day: 'Thu', hours: 9.0, bookings: 7 },
    { day: 'Fri', hours: 5.5, bookings: 3 },
    { day: 'Sat', hours: 2.0, bookings: 1 },
    { day: 'Sun', hours: 1.5, bookings: 1 }
  ];

  const maintenanceLog = [
    {
      id: 1,
      date: "2025-01-05",
      type: "Routine Cleaning",
      technician: "John Smith",
      status: "completed",
      notes: "Deep cleaning and equipment check completed successfully."
    },
    {
      id: 2,
      date: "2025-01-03",
      type: "Equipment Repair",
      technician: "Sarah Johnson",
      status: "completed",
      notes: "Projector bulb replacement and calibration."
    },
    {
      id: 3,
      date: "2025-01-01",
      type: "Preventive Maintenance",
      technician: "Mike Wilson",
      status: "scheduled",
      notes: "Quarterly HVAC system inspection scheduled."
    }
  ];

  const occupancyData = [
    { time: '08:00', occupied: true, booking: 'Team Standup' },
    { time: '09:00', occupied: true, booking: 'Team Standup' },
    { time: '10:00', occupied: false, booking: null },
    { time: '11:00', occupied: true, booking: 'Client Meeting' },
    { time: '12:00', occupied: true, booking: 'Client Meeting' },
    { time: '13:00', occupied: false, booking: null },
    { time: '14:00', occupied: true, booking: 'Project Review' },
    { time: '15:00', occupied: true, booking: 'Project Review' },
    { time: '16:00', occupied: false, booking: null },
    { time: '17:00', occupied: true, booking: 'Training Session' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'utilization', label: 'Utilization', icon: 'BarChart3' },
    { id: 'maintenance', label: 'Maintenance', icon: 'Wrench' },
    { id: 'occupancy', label: 'Occupancy', icon: 'Users' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'maintenance': return 'text-warning';
      case 'inactive': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getMaintenanceStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'scheduled': return 'text-warning';
      case 'overdue': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="fixed inset-0 z-200 bg-background/80 backdrop-blur-sm">
      <div className="fixed right-0 top-0 bottom-0 w-1/2 bg-card brutalist-border border-l-3 border-border brutalist-shadow overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-3 border-border bg-muted">
          <div>
            <h2 className="font-heading font-700 text-xl text-foreground">
              {room?.name}
            </h2>
            <div className="flex items-center space-x-4 mt-2">
              <span className="text-sm text-muted-foreground">
                ID: {room?.id}
              </span>
              <span className={`font-mono text-sm font-700 ${getStatusColor(room?.status)}`}>
                {room?.status?.toUpperCase()}
              </span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
          />
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b-3 border-border bg-muted">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-3 font-medium text-sm brutalist-transition ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground border-b-3 border-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">
                      LOCATION
                    </label>
                    <div className="text-foreground font-medium">{room?.location}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">
                      CAPACITY
                    </label>
                    <div className="text-foreground font-medium font-mono">{room?.capacity} people</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">
                      HOURLY RATE
                    </label>
                    <div className="text-foreground font-medium font-mono">${room?.hourlyRate}</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">
                      CURRENT UTILIZATION
                    </label>
                    <div className="flex items-center space-x-2">
                      <span className="text-foreground font-medium font-mono">{room?.utilization}%</span>
                      <div className="w-24 h-2 bg-muted brutalist-border border-border">
                        <div
                          className={`h-full ${
                            room?.utilization >= 80 ? 'bg-error' :
                            room?.utilization >= 60 ? 'bg-warning' : 'bg-success'
                          }`}
                          style={{ width: `${room?.utilization}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">
                      LAST MAINTENANCE
                    </label>
                    <div className="text-foreground font-medium">Jan 5, 2025</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">
                      NEXT MAINTENANCE
                    </label>
                    <div className="text-warning font-medium">Jan 15, 2025</div>
                  </div>
                </div>
              </div>

              {/* Equipment */}
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-3">
                  AVAILABLE EQUIPMENT
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {room?.equipment?.map((eq) => (
                    <div
                      key={eq}
                      className="flex items-center space-x-2 p-3 bg-secondary text-secondary-foreground brutalist-border border-secondary"
                    >
                      <Icon name="CheckCircle" size={16} />
                      <span className="text-sm font-medium">{eq?.toUpperCase()}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              {userRole === 'admin' && (
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-3">
                    QUICK ACTIONS
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" iconName="Edit" iconPosition="left">
                      Edit Room
                    </Button>
                    <Button variant="outline" size="sm" iconName="Wrench" iconPosition="left">
                      Schedule Maintenance
                    </Button>
                    <Button variant="outline" size="sm" iconName="Calendar" iconPosition="left">
                      View Bookings
                    </Button>
                    <Button variant="destructive" size="sm" iconName="XCircle" iconPosition="left">
                      Deactivate
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'utilization' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-heading font-700 text-lg text-foreground mb-4">
                  WEEKLY UTILIZATION
                </h3>
                <div className="h-64 bg-background brutalist-border border-border p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={utilizationData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis 
                        dataKey="day" 
                        stroke="var(--color-muted-foreground)"
                        fontSize={12}
                        fontFamily="monospace"
                      />
                      <YAxis 
                        stroke="var(--color-muted-foreground)"
                        fontSize={12}
                        fontFamily="monospace"
                      />
                      <Bar dataKey="hours" fill="var(--color-primary)">
                        {utilizationData?.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry?.hours >= 8 ? 'var(--color-error)' : 
                                  entry?.hours >= 6 ? 'var(--color-warning)' : 'var(--color-success)'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-muted brutalist-border border-border">
                  <div className="text-2xl font-mono font-700 text-foreground">42.5</div>
                  <div className="text-sm text-muted-foreground">AVG HOURS/WEEK</div>
                </div>
                <div className="p-4 bg-muted brutalist-border border-border">
                  <div className="text-2xl font-mono font-700 text-foreground">27</div>
                  <div className="text-sm text-muted-foreground">TOTAL BOOKINGS</div>
                </div>
                <div className="p-4 bg-muted brutalist-border border-border">
                  <div className="text-2xl font-mono font-700 text-foreground">85%</div>
                  <div className="text-sm text-muted-foreground">PEAK UTILIZATION</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'maintenance' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-700 text-lg text-foreground">
                  MAINTENANCE LOG
                </h3>
                {userRole === 'admin' && (
                  <Button variant="outline" size="sm" iconName="Plus" iconPosition="left">
                    Schedule Maintenance
                  </Button>
                )}
              </div>

              <div className="space-y-3">
                {maintenanceLog?.map((log) => (
                  <div
                    key={log?.id}
                    className="p-4 bg-background brutalist-border border-border"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className="font-medium text-foreground">{log?.type}</span>
                        <span className={`font-mono text-sm font-700 ${getMaintenanceStatusColor(log?.status)}`}>
                          {log?.status?.toUpperCase()}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground font-mono">
                        {new Date(log.date)?.toLocaleDateString()}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">
                      Technician: {log?.technician}
                    </div>
                    <div className="text-sm text-foreground">
                      {log?.notes}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'occupancy' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-heading font-700 text-lg text-foreground mb-4">
                  TODAY'S OCCUPANCY
                </h3>
                <div className="space-y-2">
                  {occupancyData?.map((slot) => (
                    <div
                      key={slot?.time}
                      className={`flex items-center justify-between p-3 brutalist-border ${
                        slot?.occupied 
                          ? 'bg-error/10 border-error text-error' :'bg-success/10 border-success text-success'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="font-mono font-700">{slot?.time}</span>
                        <Icon 
                          name={slot?.occupied ? 'Users' : 'UserX'} 
                          size={16} 
                        />
                        <span className="font-medium">
                          {slot?.occupied ? 'OCCUPIED' : 'AVAILABLE'}
                        </span>
                      </div>
                      {slot?.booking && (
                        <span className="text-sm font-medium">
                          {slot?.booking}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted brutalist-border border-border">
                  <div className="text-2xl font-mono font-700 text-foreground">6/10</div>
                  <div className="text-sm text-muted-foreground">HOURS OCCUPIED TODAY</div>
                </div>
                <div className="p-4 bg-muted brutalist-border border-border">
                  <div className="text-2xl font-mono font-700 text-foreground">60%</div>
                  <div className="text-sm text-muted-foreground">TODAY'S UTILIZATION</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoomDetailPanel;