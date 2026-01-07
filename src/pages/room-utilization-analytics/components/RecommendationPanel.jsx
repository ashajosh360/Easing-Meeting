import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecommendationPanel = ({ recommendations = [] }) => {
  const [expandedCard, setExpandedCard] = useState(null);

  const mockRecommendations = [
    {
      id: 1,
      type: 'optimization',
      priority: 'high',
      title: 'Underutilized Conference Room A-301',
      description: 'Room A-301 shows only 23% utilization rate over the past 30 days despite being a premium conference room.',
      impact: 'Cost Savings: $2,400/month',
      action: 'Consider converting to smaller meeting spaces or relocating high-demand equipment.',
      metrics: {
        currentUtilization: 23,
        targetUtilization: 65,
        potentialSavings: 2400
      },
      timeline: '2-4 weeks implementation',
      category: 'Space Optimization'
    },
    {
      id: 2,
      type: 'capacity',
      priority: 'medium',
      title: 'High Demand for Small Meeting Rooms',
      description: 'Huddle spaces (2-4 person capacity) are overbooked by 40% during peak hours (2-4 PM).',
      impact: 'Productivity Loss: 15 hours/week',
      action: 'Add 2 additional huddle spaces or convert underused larger rooms.',
      metrics: {
        currentDemand: 140,
        currentCapacity: 100,
        recommendedCapacity: 140
      },
      timeline: '1-2 weeks setup',
      category: 'Capacity Planning'
    },
    {
      id: 3,
      type: 'scheduling',
      priority: 'low',
      title: 'Frequent No-Shows in Training Room B-205',
      description: 'Training Room B-205 has a 35% no-show rate, indicating potential scheduling issues.',
      impact: 'Efficiency Loss: 12 hours/week',
      action: 'Implement stricter booking policies or automated reminder system.',
      metrics: {
        noShowRate: 35,
        targetNoShowRate: 10,
        wastedHours: 12
      },
      timeline: 'Immediate policy change',
      category: 'Booking Efficiency'
    },
    {
      id: 4,
      type: 'equipment',
      priority: 'high',
      title: 'Video Conferencing Equipment Bottleneck',
      description: 'Rooms with video conferencing are booked 85% more frequently than those without.',
      impact: 'User Satisfaction: 67% report difficulty booking VC rooms',
      action: 'Upgrade 3 additional rooms with video conferencing capabilities.',
      metrics: {
        vcRoomUtilization: 92,
        nonVcRoomUtilization: 45,
        userSatisfaction: 67
      },
      timeline: '3-5 weeks installation',
      category: 'Equipment Upgrade'
    }
  ];

  const data = recommendations?.length > 0 ? recommendations : mockRecommendations;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-error bg-error text-error-foreground';
      case 'medium': return 'border-warning bg-warning text-warning-foreground';
      case 'low': return 'border-success bg-success text-success-foreground';
      default: return 'border-muted bg-muted text-muted-foreground';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'AlertCircle';
      case 'low': return 'Info';
      default: return 'Circle';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'optimization': return 'Target';
      case 'capacity': return 'Users';
      case 'scheduling': return 'Calendar';
      case 'equipment': return 'Monitor';
      default: return 'Lightbulb';
    }
  };

  const handleImplement = (recommendation) => {
    // Mock implementation action
    alert(`Implementation started for: ${recommendation?.title}`);
  };

  const handleDismiss = (recommendationId) => {
    // Mock dismiss action
    alert(`Recommendation ${recommendationId} dismissed`);
  };

  return (
    <div className="bg-card brutalist-border border-border brutalist-shadow">
      <div className="p-6 border-b-3 border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary brutalist-border border-primary flex items-center justify-center">
              <Icon name="Lightbulb" size={20} className="text-primary-foreground" />
            </div>
            <div>
              <h2 className="font-heading font-700 text-xl text-foreground">
                OPTIMIZATION RECOMMENDATIONS
              </h2>
              <p className="text-sm text-muted-foreground">
                AI-powered insights for space utilization improvements
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="font-mono text-sm text-muted-foreground">
              {data?.length} Active Recommendations
            </div>
            <Button
              variant="outline"
              size="sm"
              iconName="RefreshCw"
              iconPosition="left"
            >
              Refresh
            </Button>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {data?.map((recommendation) => (
            <div
              key={recommendation?.id}
              className="bg-muted brutalist-border border-border brutalist-shadow"
            >
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    {/* Priority Badge */}
                    <div className={`px-3 py-1 brutalist-border ${getPriorityColor(recommendation?.priority)} flex items-center space-x-2`}>
                      <Icon name={getPriorityIcon(recommendation?.priority)} size={14} />
                      <span className="font-mono text-xs uppercase font-700">
                        {recommendation?.priority}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Icon name={getTypeIcon(recommendation?.type)} size={16} className="text-muted-foreground" />
                        <span className="font-mono text-xs text-muted-foreground uppercase">
                          {recommendation?.category}
                        </span>
                      </div>
                      
                      <h3 className="font-heading font-700 text-lg text-foreground mb-2">
                        {recommendation?.title}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground mb-3">
                        {recommendation?.description}
                      </p>

                      <div className="flex items-center space-x-6 mb-3">
                        <div className="flex items-center space-x-2">
                          <Icon name="TrendingUp" size={14} className="text-success" />
                          <span className="font-mono text-sm text-foreground">
                            {recommendation?.impact}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Icon name="Clock" size={14} className="text-muted-foreground" />
                          <span className="font-mono text-sm text-muted-foreground">
                            {recommendation?.timeline}
                          </span>
                        </div>
                      </div>

                      {/* Expandable Details */}
                      {expandedCard === recommendation?.id && (
                        <div className="mt-4 p-4 bg-card brutalist-border border-border">
                          <h4 className="font-heading font-700 text-sm text-foreground mb-3 uppercase">
                            Recommended Action
                          </h4>
                          <p className="text-sm text-muted-foreground mb-4">
                            {recommendation?.action}
                          </p>

                          <h4 className="font-heading font-700 text-sm text-foreground mb-3 uppercase">
                            Key Metrics
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {Object.entries(recommendation?.metrics)?.map(([key, value]) => (
                              <div key={key} className="bg-muted brutalist-border border-border p-3">
                                <div className="font-mono text-xs text-muted-foreground uppercase mb-1">
                                  {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                                </div>
                                <div className="font-data text-lg text-foreground">
                                  {typeof value === 'number' && key?.includes('Rate') ? `${value}%` : 
                                   typeof value === 'number' && key?.includes('Savings') ? `$${value}` :
                                   typeof value === 'number' && key?.includes('Hours') ? `${value}h` :
                                   value}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2 ml-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setExpandedCard(
                        expandedCard === recommendation?.id ? null : recommendation?.id
                      )}
                      iconName={expandedCard === recommendation?.id ? "ChevronUp" : "ChevronDown"}
                    />
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleImplement(recommendation)}
                      iconName="Play"
                      iconPosition="left"
                    >
                      Implement
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDismiss(recommendation?.id)}
                      iconName="X"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-card brutalist-border border-border p-4">
            <div className="font-mono text-xs text-muted-foreground uppercase mb-1">
              High Priority
            </div>
            <div className="font-data text-2xl text-error">
              {data?.filter(r => r?.priority === 'high')?.length}
            </div>
          </div>
          
          <div className="bg-card brutalist-border border-border p-4">
            <div className="font-mono text-xs text-muted-foreground uppercase mb-1">
              Medium Priority
            </div>
            <div className="font-data text-2xl text-warning">
              {data?.filter(r => r?.priority === 'medium')?.length}
            </div>
          </div>
          
          <div className="bg-card brutalist-border border-border p-4">
            <div className="font-mono text-xs text-muted-foreground uppercase mb-1">
              Low Priority
            </div>
            <div className="font-data text-2xl text-success">
              {data?.filter(r => r?.priority === 'low')?.length}
            </div>
          </div>
          
          <div className="bg-card brutalist-border border-border p-4">
            <div className="font-mono text-xs text-muted-foreground uppercase mb-1">
              Potential Savings
            </div>
            <div className="font-data text-2xl text-foreground">
              $12.8K
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationPanel;