import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookingSummary = ({ 
  formData, 
  selectedRoom, 
  onSubmit, 
  onSaveTemplate,
  isSubmitting = false,
  userRole = 'employee'
}) => {
  const calculateTotalCost = () => {
    if (!selectedRoom) return 0;
    
    const duration = formData?.duration || 60;
    const hours = duration / 60;
    const roomCost = selectedRoom?.hourlyRate * hours;
    
    const equipmentCost = (formData?.additionalEquipment || [])?.reduce((total, eq) => total + (eq?.hourlyRate * hours), 0);
    
    const setupCost = (formData?.setupTime || 0) * (selectedRoom?.hourlyRate / 60);
    const cleanupCost = (formData?.cleanupTime || 0) * (selectedRoom?.hourlyRate / 60);
    
    return roomCost + equipmentCost + setupCost + cleanupCost;
  };

  const formatDateTime = (date, time) => {
    if (!date || !time) return 'Not specified';
    
    const dateObj = new Date(`${date}T${time}`);
    return dateObj?.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRecurrenceDescription = () => {
    if (!formData?.isRecurring) return null;
    
    const pattern = formData?.recurringPattern;
    const endDate = formData?.recurringEndDate;
    const occurrences = formData?.occurrenceCount;
    
    let description = `${pattern?.charAt(0)?.toUpperCase()}${pattern?.slice(1)} meetings`;
    
    if (endDate) {
      description += ` until ${new Date(endDate)?.toLocaleDateString()}`;
    } else if (occurrences) {
      description += ` for ${occurrences} occurrences`;
    }
    
    return description;
  };

  const getApprovalRequirement = () => {
    if (!selectedRoom) return null;
    
    if (selectedRoom?.isPremium || formData?.requiresApproval) {
      return {
        required: true,
        reason: selectedRoom?.isPremium ? 'Premium room booking' : 'Special approval requested'
      };
    }
    
    return { required: false };
  };

  const approval = getApprovalRequirement();
  const totalCost = calculateTotalCost();
  const duration = formData?.duration || 60;
  const hours = duration / 60;

  const getSummaryValidation = () => {
    const errors = [];
    
    if (!formData?.title) errors?.push('Meeting title is required');
    if (!formData?.date) errors?.push('Meeting date is required');
    if (!formData?.startTime) errors?.push('Start time is required');
    if (!selectedRoom) errors?.push('Room selection is required');
    if (!formData?.attendeeCount) errors?.push('Attendee count is required');
    if (!formData?.organizerEmail) errors?.push('Organizer email is required');
    
    return errors;
  };

  const validationErrors = getSummaryValidation();
  const canSubmit = validationErrors?.length === 0 && !isSubmitting;

  return (
    <div className="bg-card brutalist-border border-border p-6">
      <div className="mb-6">
        <h2 className="font-heading font-900 text-xl text-foreground mb-2">
          BOOKING SUMMARY
        </h2>
        <div className="w-12 h-1 bg-primary" />
      </div>
      <div className="space-y-6">
        {/* Meeting Details Summary */}
        <div className="bg-muted brutalist-border border-border p-4">
          <h3 className="font-heading font-700 text-sm text-foreground mb-3">
            MEETING DETAILS
          </h3>
          
          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <span className="text-sm text-muted-foreground">Title:</span>
              <span className="text-sm font-medium text-foreground text-right">
                {formData?.title || 'Not specified'}
              </span>
            </div>
            
            <div className="flex items-start justify-between">
              <span className="text-sm text-muted-foreground">Type:</span>
              <span className="text-sm font-medium text-foreground text-right">
                {formData?.meetingType?.replace('-', ' ')?.toUpperCase() || 'Not specified'}
              </span>
            </div>
            
            <div className="flex items-start justify-between">
              <span className="text-sm text-muted-foreground">Attendees:</span>
              <span className="text-sm font-medium text-foreground text-right">
                {formData?.attendeeCount || 0} people
              </span>
            </div>
            
            <div className="flex items-start justify-between">
              <span className="text-sm text-muted-foreground">Department:</span>
              <span className="text-sm font-medium text-foreground text-right">
                {formData?.department?.toUpperCase() || 'Not specified'}
              </span>
            </div>
            
            <div className="flex items-start justify-between">
              <span className="text-sm text-muted-foreground">Priority:</span>
              <span className="text-sm font-medium text-foreground text-right">
                {formData?.priority?.toUpperCase() || 'NORMAL'}
              </span>
            </div>
          </div>
        </div>

        {/* Schedule Summary */}
        <div className="bg-muted brutalist-border border-border p-4">
          <h3 className="font-heading font-700 text-sm text-foreground mb-3">
            SCHEDULE
          </h3>
          
          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <span className="text-sm text-muted-foreground">Start:</span>
              <span className="text-sm font-medium text-foreground text-right">
                {formatDateTime(formData?.date, formData?.startTime)}
              </span>
            </div>
            
            <div className="flex items-start justify-between">
              <span className="text-sm text-muted-foreground">Duration:</span>
              <span className="text-sm font-medium text-foreground text-right">
                {duration} minutes ({hours}h)
              </span>
            </div>
            
            <div className="flex items-start justify-between">
              <span className="text-sm text-muted-foreground">End:</span>
              <span className="text-sm font-medium text-foreground text-right">
                {formatDateTime(formData?.date, formData?.endTime)}
              </span>
            </div>
            
            {formData?.isRecurring && (
              <div className="flex items-start justify-between">
                <span className="text-sm text-muted-foreground">Recurrence:</span>
                <span className="text-sm font-medium text-foreground text-right">
                  {getRecurrenceDescription()}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Room Summary */}
        {selectedRoom && (
          <div className="bg-muted brutalist-border border-border p-4">
            <h3 className="font-heading font-700 text-sm text-foreground mb-3">
              SELECTED ROOM
            </h3>
            
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <span className="text-sm text-muted-foreground">Room:</span>
                <span className="text-sm font-medium text-foreground text-right">
                  {selectedRoom?.name}
                  {selectedRoom?.isPremium && (
                    <span className="ml-2 inline-flex items-center px-1 py-0.5 text-xs font-bold text-warning-foreground bg-warning brutalist-border border-warning">
                      PREMIUM
                    </span>
                  )}
                </span>
              </div>
              
              <div className="flex items-start justify-between">
                <span className="text-sm text-muted-foreground">Location:</span>
                <span className="text-sm font-medium text-foreground text-right">
                  {selectedRoom?.location}
                </span>
              </div>
              
              <div className="flex items-start justify-between">
                <span className="text-sm text-muted-foreground">Capacity:</span>
                <span className="text-sm font-medium text-foreground text-right">
                  {selectedRoom?.capacity} people
                </span>
              </div>
              
              <div className="flex items-start justify-between">
                <span className="text-sm text-muted-foreground">Rate:</span>
                <span className="text-sm font-medium text-foreground text-right">
                  ${selectedRoom?.hourlyRate}/hour
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Equipment Summary */}
        {formData?.additionalEquipment && formData?.additionalEquipment?.length > 0 && (
          <div className="bg-muted brutalist-border border-border p-4">
            <h3 className="font-heading font-700 text-sm text-foreground mb-3">
              ADDITIONAL EQUIPMENT
            </h3>
            
            <div className="space-y-2">
              {formData?.additionalEquipment?.map((equipment) => (
                <div key={equipment?.id} className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{equipment?.name}</span>
                  <span className="text-sm font-medium text-foreground">
                    ${(equipment?.hourlyRate * hours)?.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cost Breakdown */}
        <div className="bg-primary/10 brutalist-border border-primary p-4">
          <h3 className="font-heading font-700 text-sm text-foreground mb-3">
            COST BREAKDOWN
          </h3>
          
          <div className="space-y-2">
            {selectedRoom && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Room ({hours}h)</span>
                <span className="text-sm font-medium text-foreground">
                  ${(selectedRoom?.hourlyRate * hours)?.toFixed(2)}
                </span>
              </div>
            )}
            
            {formData?.additionalEquipment && formData?.additionalEquipment?.length > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Equipment</span>
                <span className="text-sm font-medium text-foreground">
                  ${formData?.additionalEquipment?.reduce((total, eq) => total + (eq?.hourlyRate * hours), 0)?.toFixed(2)}
                </span>
              </div>
            )}
            
            {(formData?.setupTime || 0) > 0 && selectedRoom && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Setup Time</span>
                <span className="text-sm font-medium text-foreground">
                  ${((formData?.setupTime || 0) * (selectedRoom?.hourlyRate / 60))?.toFixed(2)}
                </span>
              </div>
            )}
            
            {(formData?.cleanupTime || 0) > 0 && selectedRoom && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Cleanup Time</span>
                <span className="text-sm font-medium text-foreground">
                  ${((formData?.cleanupTime || 0) * (selectedRoom?.hourlyRate / 60))?.toFixed(2)}
                </span>
              </div>
            )}
          </div>
          
          <div className="pt-3 mt-3 border-t-3 border-primary">
            <div className="flex items-center justify-between">
              <span className="font-heading font-700 text-sm text-foreground">
                TOTAL COST:
              </span>
              <span className="font-heading font-900 text-lg text-primary">
                ${totalCost?.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Approval Status */}
        {approval?.required && (
          <div className="bg-warning/10 brutalist-border border-warning p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Clock" size={20} className="text-warning flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-heading font-700 text-sm text-foreground mb-1">
                  APPROVAL REQUIRED
                </h4>
                <p className="text-sm text-muted-foreground">
                  {approval?.reason} - This booking will be pending until approved by a manager.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Validation Errors */}
        {validationErrors?.length > 0 && (
          <div className="bg-error/10 brutalist-border border-error p-4">
            <div className="flex items-start space-x-3">
              <Icon name="AlertCircle" size={20} className="text-error flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-heading font-700 text-sm text-foreground mb-2">
                  PLEASE COMPLETE REQUIRED FIELDS
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {validationErrors?.map((error, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Icon name="X" size={12} className="text-error" />
                      <span>{error}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            variant="default"
            onClick={onSubmit}
            disabled={!canSubmit}
            loading={isSubmitting}
            className="w-full brutalist-border border-primary"
            iconName="Calendar"
            iconPosition="left"
          >
            {isSubmitting ? 'SUBMITTING BOOKING...' : 'SUBMIT BOOKING REQUEST'}
          </Button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={onSaveTemplate}
              disabled={!formData?.title}
              className="brutalist-border border-border"
              iconName="Save"
              iconPosition="left"
            >
              SAVE AS TEMPLATE
            </Button>

            <Button
              variant="outline"
              onClick={() => window.print()}
              className="brutalist-border border-border"
              iconName="Printer"
              iconPosition="left"
            >
              PRINT SUMMARY
            </Button>
          </div>
        </div>

        {/* Booking Policies */}
        <div className="bg-muted brutalist-border border-border p-4">
          <h4 className="font-heading font-700 text-sm text-foreground mb-2">
            BOOKING POLICIES
          </h4>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Bookings can be cancelled up to 2 hours before start time</li>
            <li>• No-show bookings will incur a 50% charge</li>
            <li>• Room access requires valid employee badge</li>
            <li>• Equipment damage will result in replacement charges</li>
            <li>• Meeting rooms must be left clean and organized</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;