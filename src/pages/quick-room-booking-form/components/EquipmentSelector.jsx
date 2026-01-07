import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';


const EquipmentSelector = ({ 
  formData, 
  onFormChange, 
  selectedRoom,
  errors = {} 
}) => {
  const [selectedEquipment, setSelectedEquipment] = useState(formData?.additionalEquipment || []);

  // Mock equipment data with availability
  const availableEquipment = [
    {
      id: 'laptop-001',
      name: 'Business Laptop',
      category: 'Computing',
      description: 'Dell Latitude with presentation software',
      hourlyRate: 5,
      availability: 'available',
      quantity: 3,
      icon: 'Laptop'
    },
    {
      id: 'projector-portable',
      name: 'Portable Projector',
      category: 'Display',
      description: 'Compact HD projector for mobile presentations',
      hourlyRate: 15,
      availability: 'available',
      quantity: 2,
      icon: 'Monitor'
    },
    {
      id: 'microphone-wireless',
      name: 'Wireless Microphone Set',
      category: 'Audio',
      description: 'Professional wireless microphone system',
      hourlyRate: 10,
      availability: 'limited',
      quantity: 1,
      icon: 'Mic'
    },
    {
      id: 'camera-conference',
      name: 'Conference Camera',
      category: 'Video',
      description: '4K conference camera with auto-tracking',
      hourlyRate: 20,
      availability: 'available',
      quantity: 2,
      icon: 'Camera'
    },
    {
      id: 'flipchart-stand',
      name: 'Flipchart Stand',
      category: 'Presentation',
      description: 'Mobile flipchart with paper pad',
      hourlyRate: 3,
      availability: 'available',
      quantity: 5,
      icon: 'FileText'
    },
    {
      id: 'extension-cables',
      name: 'Extension Cable Kit',
      category: 'Connectivity',
      description: 'HDMI, USB, and power extension cables',
      hourlyRate: 2,
      availability: 'available',
      quantity: 10,
      icon: 'Cable'
    },
    {
      id: 'whiteboard-mobile',
      name: 'Mobile Whiteboard',
      category: 'Presentation',
      description: 'Double-sided mobile whiteboard with markers',
      hourlyRate: 5,
      availability: 'maintenance',
      quantity: 0,
      icon: 'PenTool'
    },
    {
      id: 'speaker-bluetooth',
      name: 'Bluetooth Speaker',
      category: 'Audio',
      description: 'High-quality portable speaker for presentations',
      hourlyRate: 8,
      availability: 'available',
      quantity: 4,
      icon: 'Volume2'
    },
    {
      id: 'tablet-presentation',
      name: 'Presentation Tablet',
      category: 'Computing',
      description: 'iPad with presentation remote app',
      hourlyRate: 7,
      availability: 'available',
      quantity: 3,
      icon: 'Tablet'
    },
    {
      id: 'lighting-kit',
      name: 'Video Lighting Kit',
      category: 'Video',
      description: 'Professional LED lighting for video calls',
      hourlyRate: 12,
      availability: 'limited',
      quantity: 1,
      icon: 'Lightbulb'
    }
  ];

  const categories = [...new Set(availableEquipment.map(eq => eq.category))];

  const getAvailabilityStatus = (availability, quantity) => {
    if (availability === 'maintenance' || quantity === 0) {
      return { color: 'text-error', bg: 'bg-error/10', border: 'border-error', label: 'UNAVAILABLE' };
    } else if (availability === 'limited' || quantity === 1) {
      return { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning', label: 'LIMITED' };
    } else {
      return { color: 'text-success', bg: 'bg-success/10', border: 'border-success', label: 'AVAILABLE' };
    }
  };

  const handleEquipmentToggle = (equipment, checked) => {
    let updatedEquipment;
    if (checked) {
      updatedEquipment = [...selectedEquipment, equipment];
    } else {
      updatedEquipment = selectedEquipment?.filter(eq => eq?.id !== equipment?.id);
    }
    setSelectedEquipment(updatedEquipment);
    onFormChange('additionalEquipment', updatedEquipment);
  };

  const isEquipmentSelected = (equipmentId) => {
    return selectedEquipment?.some(eq => eq?.id === equipmentId);
  };

  const getTotalEquipmentCost = () => {
    const duration = formData?.duration || 60;
    const hours = duration / 60;
    return selectedEquipment?.reduce((total, eq) => total + (eq?.hourlyRate * hours), 0);
  };

  const getRoomIncludedEquipment = () => {
    if (!selectedRoom) return [];
    
    const equipmentMap = {
      'projector': 'Built-in Projector',
      'whiteboard': 'Wall-mounted Whiteboard',
      'video-conference': 'Video Conference System',
      'audio-system': 'Integrated Audio System',
      'smart-display': 'Smart Display Screen',
      'microphone': 'Built-in Microphones',
      'phone': 'Conference Phone',
      'privacy-glass': 'Smart Privacy Glass'
    };

    return selectedRoom?.equipment?.map(eq => equipmentMap?.[eq] || eq);
  };

  const roomIncludedEquipment = getRoomIncludedEquipment();

  return (
    <div className="bg-card brutalist-border border-border p-6">
      <div className="mb-6">
        <h2 className="font-heading font-900 text-xl text-foreground mb-2">
          EQUIPMENT & RESOURCES
        </h2>
        <div className="w-12 h-1 bg-primary" />
      </div>
      {/* Room Included Equipment */}
      {selectedRoom && roomIncludedEquipment?.length > 0 && (
        <div className="mb-6 bg-success/10 brutalist-border border-success p-4">
          <h3 className="font-heading font-700 text-sm text-foreground mb-3 flex items-center">
            <Icon name="CheckCircle" size={16} className="mr-2 text-success" />
            INCLUDED WITH {selectedRoom?.name?.toUpperCase()}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {roomIncludedEquipment?.map((equipment, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Icon name="Check" size={14} className="text-success" />
                <span className="text-sm text-foreground">{equipment}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Additional Equipment Selection */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-700 text-sm text-foreground">
            ADDITIONAL EQUIPMENT
          </h3>
          {selectedEquipment?.length > 0 && (
            <div className="text-sm font-mono text-primary">
              {selectedEquipment?.length} SELECTED | ${getTotalEquipmentCost()?.toFixed(2)} TOTAL
            </div>
          )}
        </div>

        {categories?.map((category) => {
          const categoryEquipment = availableEquipment?.filter(eq => eq?.category === category);
          
          return (
            <div key={category} className="space-y-3">
              <h4 className="font-heading font-700 text-sm text-muted-foreground uppercase tracking-wider">
                {category}
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {categoryEquipment?.map((equipment) => {
                  const status = getAvailabilityStatus(equipment?.availability, equipment?.quantity);
                  const isSelected = isEquipmentSelected(equipment?.id);
                  const isDisabled = equipment?.availability === 'maintenance' || equipment?.quantity === 0;
                  const duration = formData?.duration || 60;
                  const hours = duration / 60;
                  const totalCost = equipment?.hourlyRate * hours;

                  return (
                    <div
                      key={equipment?.id}
                      className={`
                        brutalist-border p-4 brutalist-transition
                        ${isSelected 
                          ? 'border-primary bg-primary/10' 
                          : isDisabled 
                            ? 'border-border bg-muted opacity-75' :'border-border bg-card hover:border-primary'
                        }
                      `}
                    >
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <Checkbox
                            checked={isSelected}
                            onChange={(e) => handleEquipmentToggle(equipment, e?.target?.checked)}
                            disabled={isDisabled}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-muted brutalist-border border-border flex items-center justify-center">
                                <Icon name={equipment?.icon} size={20} className="text-foreground" />
                              </div>
                              <div>
                                <h5 className="font-heading font-700 text-sm text-foreground">
                                  {equipment?.name}
                                </h5>
                                <p className="text-xs text-muted-foreground">
                                  {equipment?.description}
                                </p>
                              </div>
                            </div>

                            <div className={`px-2 py-1 brutalist-border ${status?.border} ${status?.bg}`}>
                              <span className={`text-xs font-mono font-700 ${status?.color}`}>
                                {status?.label}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                <Icon name="DollarSign" size={14} className="text-muted-foreground" />
                                <span className="text-sm font-mono text-foreground">
                                  ${equipment?.hourlyRate}/hr
                                </span>
                              </div>
                              
                              <div className="flex items-center space-x-1">
                                <Icon name="Package" size={14} className="text-muted-foreground" />
                                <span className="text-sm font-mono text-foreground">
                                  {equipment?.quantity} available
                                </span>
                              </div>
                            </div>

                            {isSelected && (
                              <div className="text-sm font-mono text-primary">
                                ${totalCost?.toFixed(2)} for {hours}h
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Equipment Summary */}
        {selectedEquipment?.length > 0 && (
          <div className="bg-primary/10 brutalist-border border-primary p-4">
            <h4 className="font-heading font-700 text-sm text-foreground mb-3">
              EQUIPMENT BOOKING SUMMARY
            </h4>
            
            <div className="space-y-2 mb-4">
              {selectedEquipment?.map((equipment) => {
                const duration = formData?.duration || 60;
                const hours = duration / 60;
                const totalCost = equipment?.hourlyRate * hours;
                
                return (
                  <div key={equipment?.id} className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{equipment?.name}</span>
                    <span className="text-sm font-mono text-foreground">
                      ${equipment?.hourlyRate}/hr × {hours}h = ${totalCost?.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t-3 border-primary">
              <div className="flex items-center justify-between">
                <span className="font-heading font-700 text-sm text-foreground">
                  TOTAL EQUIPMENT COST:
                </span>
                <span className="font-heading font-900 text-lg text-primary">
                  ${getTotalEquipmentCost()?.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Special Requirements */}
        <div className="pt-4 border-t-3 border-border">
          <h4 className="font-heading font-700 text-sm text-foreground mb-3">
            SPECIAL REQUIREMENTS
          </h4>
          
          <textarea
            className="w-full h-20 px-4 py-3 bg-input text-foreground brutalist-border border-border focus:border-primary focus:outline-none resize-none"
            placeholder="Any special equipment needs or setup requirements..."
            value={formData?.specialRequirements || ''}
            onChange={(e) => onFormChange('specialRequirements', e?.target?.value)}
          />
        </div>

        {/* Equipment Policies */}
        <div className="bg-warning/10 brutalist-border border-warning p-4">
          <div className="flex items-start space-x-3">
            <Icon name="AlertTriangle" size={20} className="text-warning flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-heading font-700 text-sm text-foreground mb-2">
                EQUIPMENT BOOKING POLICIES
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Equipment must be returned in the same condition</li>
                <li>• Damage or loss will result in replacement charges</li>
                <li>• Equipment pickup is 15 minutes before meeting start</li>
                <li>• Late returns may incur additional hourly charges</li>
                <li>• Technical support available during business hours</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {errors?.additionalEquipment && (
        <p className="mt-4 text-sm text-error font-medium">
          {errors?.additionalEquipment}
        </p>
      )}
    </div>
  );
};

export default EquipmentSelector;