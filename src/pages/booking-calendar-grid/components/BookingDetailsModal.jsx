import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const BookingDetailsModal = ({
  booking,
  isOpen,
  onClose,
  onUpdate,
  onCancel,
  onApprove,
  onReject,
  userRole,
  rooms
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedBooking, setEditedBooking] = useState(booking || {});
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen || !booking) return null;

  const canEdit = userRole !== 'employee' || booking?.organizer === 'current-user';
  const canApprove = (userRole === 'manager' || userRole === 'admin') && booking?.status === 'pending';
  const canCancel = canEdit || userRole !== 'employee';

  const statusColors = {
    confirmed: 'bg-success text-success-foreground border-success',
    pending: 'bg-warning text-warning-foreground border-warning',
    cancelled: 'bg-error text-error-foreground border-error',
    rejected: 'bg-destructive text-destructive-foreground border-destructive'
  };

  const priorityOptions = [
    { value: 'low', label: 'Low Priority' },
    { value: 'normal', label: 'Normal Priority' },
    { value: 'high', label: 'High Priority' },
    { value: 'urgent', label: 'Urgent' }
  ];

  const roomOptions = rooms?.map(room => ({
    value: room?.id,
    label: `${room?.name} (${room?.capacity} people)`
  }));

  const handleSave = async () => {
    setIsLoading(true);
    try {
      await onUpdate(editedBooking);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update booking:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = async () => {
    setIsLoading(true);
    try {
      await onCancel(booking?.id);
      onClose();
    } catch (error) {
      console.error('Failed to cancel booking:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async () => {
    setIsLoading(true);
    try {
      await onApprove(booking?.id);
      onClose();
    } catch (error) {
      console.error('Failed to approve booking:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReject = async () => {
    setIsLoading(true);
    try {
      await onReject(booking?.id);
      onClose();
    } catch (error) {
      console.error('Failed to reject booking:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-200 flex items-center justify-center p-4 bg-black/50">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card brutalist-border border-4 border-border brutalist-shadow">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-3 border-border bg-muted">
          <div className="flex items-center space-x-4">
            <div className={`px-3 py-1 brutalist-border border-2 ${statusColors?.[booking?.status]}`}>
              <span className="text-sm font-mono font-bold uppercase">
                {booking?.status}
              </span>
            </div>
            <h2 className="text-xl font-heading font-700 text-foreground">
              Booking Details
            </h2>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="brutalist-border border-transparent hover:border-border"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <Input
                label="Meeting Title"
                value={isEditing ? editedBooking?.title : booking?.title}
                onChange={(e) => setEditedBooking({...editedBooking, title: e?.target?.value})}
                disabled={!isEditing}
                className="w-full"
              />
              
              <Input
                label="Organizer"
                value={booking?.organizer}
                disabled
                className="w-full"
              />
              
              <Input
                label="Department"
                value={booking?.department}
                disabled
                className="w-full"
              />
            </div>
            
            <div className="space-y-4">
              <Input
                label="Date"
                type="date"
                value={isEditing ? editedBooking?.date?.toISOString()?.split('T')?.[0] : booking?.date?.toISOString()?.split('T')?.[0]}
                onChange={(e) => setEditedBooking({...editedBooking, date: new Date(e.target.value)})}
                disabled={!isEditing}
                className="w-full"
              />
              
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Start Time"
                  type="time"
                  value={isEditing ? editedBooking?.startTime : booking?.startTime}
                  onChange={(e) => setEditedBooking({...editedBooking, startTime: e?.target?.value})}
                  disabled={!isEditing}
                  className="w-full"
                />
                
                <Input
                  label="End Time"
                  type="time"
                  value={isEditing ? editedBooking?.endTime : booking?.endTime}
                  onChange={(e) => setEditedBooking({...editedBooking, endTime: e?.target?.value})}
                  disabled={!isEditing}
                  className="w-full"
                />
              </div>
              
              <Select
                label="Priority"
                options={priorityOptions}
                value={isEditing ? editedBooking?.priority : booking?.priority}
                onChange={(value) => setEditedBooking({...editedBooking, priority: value})}
                disabled={!isEditing}
                className="w-full"
              />
            </div>
          </div>

          {/* Room Information */}
          <div className="border-t-3 border-border pt-6">
            <h3 className="text-lg font-heading font-700 text-foreground mb-4">
              Room Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Room"
                options={roomOptions}
                value={isEditing ? editedBooking?.roomId : booking?.roomId}
                onChange={(value) => setEditedBooking({...editedBooking, roomId: value})}
                disabled={!isEditing}
                className="w-full"
              />
              
              <Input
                label="Expected Attendees"
                type="number"
                value={isEditing ? editedBooking?.attendees : booking?.attendees}
                onChange={(e) => setEditedBooking({...editedBooking, attendees: parseInt(e?.target?.value)})}
                disabled={!isEditing}
                className="w-full"
              />
            </div>
          </div>

          {/* Description */}
          <div className="border-t-3 border-border pt-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              Description
            </label>
            <textarea
              value={isEditing ? editedBooking?.description : booking?.description}
              onChange={(e) => setEditedBooking({...editedBooking, description: e?.target?.value})}
              disabled={!isEditing}
              rows={4}
              className="w-full p-3 bg-input text-foreground brutalist-border border-3 border-border focus:border-ring focus:outline-none resize-none"
              placeholder="Meeting description..."
            />
          </div>

          {/* Equipment Requirements */}
          {booking?.equipment && booking?.equipment?.length > 0 && (
            <div className="border-t-3 border-border pt-6">
              <h3 className="text-lg font-heading font-700 text-foreground mb-4">
                Equipment Requirements
              </h3>
              <div className="flex flex-wrap gap-2">
                {booking?.equipment?.map((item, index) => (
                  <div
                    key={index}
                    className="px-3 py-1 bg-secondary text-secondary-foreground brutalist-border border-secondary"
                  >
                    <span className="text-sm font-mono uppercase">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Booking History */}
          <div className="border-t-3 border-border pt-6">
            <h3 className="text-lg font-heading font-700 text-foreground mb-4">
              Booking History
            </h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-4 text-sm">
                <span className="font-mono text-muted-foreground">CREATED:</span>
                <span className="text-foreground">
                  {booking?.createdAt?.toLocaleDateString()} at {booking?.createdAt?.toLocaleTimeString()}
                </span>
              </div>
              {booking?.modifiedAt && (
                <div className="flex items-center space-x-4 text-sm">
                  <span className="font-mono text-muted-foreground">MODIFIED:</span>
                  <span className="text-foreground">
                    {booking?.modifiedAt?.toLocaleDateString()} at {booking?.modifiedAt?.toLocaleTimeString()}
                  </span>
                </div>
              )}
              <div className="flex items-center space-x-4 text-sm">
                <span className="font-mono text-muted-foreground">BOOKING ID:</span>
                <span className="text-foreground font-mono">{booking?.id}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-6 border-t-3 border-border bg-muted space-y-4 sm:space-y-0">
          <div className="flex flex-wrap gap-2">
            {canApprove && (
              <>
                <Button
                  variant="success"
                  size="sm"
                  onClick={handleApprove}
                  loading={isLoading}
                  iconName="Check"
                  iconPosition="left"
                  className="brutalist-border border-success hover:border-success-foreground"
                >
                  Approve
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleReject}
                  loading={isLoading}
                  iconName="X"
                  iconPosition="left"
                  className="brutalist-border border-destructive hover:border-destructive-foreground"
                >
                  Reject
                </Button>
              </>
            )}
            
            {canCancel && booking?.status !== 'cancelled' && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleCancel}
                loading={isLoading}
                iconName="Trash2"
                iconPosition="left"
                className="brutalist-border border-error hover:border-error text-error hover:text-error-foreground hover:bg-error"
              >
                Cancel Booking
              </Button>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            {canEdit && (
              <>
                {isEditing ? (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setIsEditing(false);
                        setEditedBooking(booking);
                      }}
                      className="brutalist-border border-border hover:border-muted-foreground"
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="default"
                      size="sm"
                      onClick={handleSave}
                      loading={isLoading}
                      iconName="Save"
                      iconPosition="left"
                      className="brutalist-border border-primary hover:border-primary-foreground"
                    >
                      Save Changes
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditing(true)}
                    iconName="Edit"
                    iconPosition="left"
                    className="brutalist-border border-border hover:border-primary"
                  >
                    Edit
                  </Button>
                )}
              </>
            )}
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="brutalist-border border-transparent hover:border-border"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetailsModal;