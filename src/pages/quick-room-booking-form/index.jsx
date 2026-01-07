import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import MeetingDetailsForm from './components/MeetingDetailsForm';
import RoomSelector from './components/RoomSelector';
import TimeSlotSelector from './components/TimeSlotSelector';
import EquipmentSelector from './components/EquipmentSelector';
import BookingSummary from './components/BookingSummary';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import { useNavigate } from 'react-router-dom';

const QuickRoomBookingForm = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userRole] = useState('manager'); // Changed from 'employee' to 'manager' to show full navigation
  const [isOnline] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    meetingType: '',
    description: '',
    attendeeCount: '',
    department: '',
    priority: 'normal',
    costCenter: '',
    requiresApproval: false,
    hasExternalAttendees: false,
    cateringRequired: false,
    recordingAllowed: false,
    organizerEmail: '',
    contactPhone: '',
    date: '',
    startTime: '',
    endTime: '',
    duration: 60,
    isRecurring: false,
    recurringPattern: '',
    recurringEndDate: '',
    occurrenceCount: '',
    setupTime: 0,
    cleanupTime: 0,
    additionalEquipment: [],
    specialRequirements: ''
  });

  const [selectedRoom, setSelectedRoom] = useState(null);
  const [errors, setErrors] = useState({});
  const [autoSaveStatus, setAutoSaveStatus] = useState('');

  // Auto-save functionality
  useEffect(() => {
    const autoSaveTimer = setTimeout(() => {
      if (formData?.title || formData?.date || selectedRoom) {
        localStorage.setItem('quickBookingDraft', JSON.stringify({
          formData,
          selectedRoom,
          timestamp: new Date()?.toISOString()
        }));
        setAutoSaveStatus('Draft saved automatically');
        setTimeout(() => setAutoSaveStatus(''), 3000);
      }
    }, 2000);

    return () => clearTimeout(autoSaveTimer);
  }, [formData, selectedRoom]);

  // Load draft on component mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('quickBookingDraft');
    if (savedDraft) {
      try {
        const { formData: savedFormData, selectedRoom: savedRoom } = JSON.parse(savedDraft);
        setFormData(savedFormData);
        setSelectedRoom(savedRoom);
        setAutoSaveStatus('Draft loaded from previous session');
        setTimeout(() => setAutoSaveStatus(''), 3000);
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  const steps = [
    { id: 1, title: 'Meeting Details', icon: 'FileText' },
    { id: 2, title: 'Time & Schedule', icon: 'Clock' },
    { id: 3, title: 'Room Selection', icon: 'Building' },
    { id: 4, title: 'Equipment', icon: 'Settings' },
    { id: 5, title: 'Review & Submit', icon: 'CheckCircle' }
  ];

  const handleFormChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear related errors
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleRoomSelect = (room) => {
    setSelectedRoom(room);
    if (errors?.selectedRoom) {
      setErrors(prev => ({
        ...prev,
        selectedRoom: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData?.title) newErrors.title = 'Meeting title is required';
        if (!formData?.meetingType) newErrors.meetingType = 'Meeting type is required';
        if (!formData?.attendeeCount) newErrors.attendeeCount = 'Attendee count is required';
        if (!formData?.department) newErrors.department = 'Department is required';
        if (!formData?.organizerEmail) newErrors.organizerEmail = 'Organizer email is required';
        break;
      
      case 2:
        if (!formData?.date) newErrors.date = 'Meeting date is required';
        if (!formData?.startTime) newErrors.startTime = 'Start time is required';
        if (!formData?.duration) newErrors.duration = 'Duration is required';
        if (formData?.isRecurring && !formData?.recurringPattern) {
          newErrors.recurringPattern = 'Recurrence pattern is required';
        }
        break;
      
      case 3:
        if (!selectedRoom) newErrors.selectedRoom = 'Room selection is required';
        break;
      
      case 4:
        // Equipment is optional, no validation needed
        break;
      
      case 5:
        // Final validation
        if (!formData?.title) newErrors.title = 'Meeting title is required';
        if (!formData?.date) newErrors.date = 'Meeting date is required';
        if (!formData?.startTime) newErrors.startTime = 'Start time is required';
        if (!selectedRoom) newErrors.selectedRoom = 'Room selection is required';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps?.length));
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(5)) return;

    setIsSubmitting(true);
    
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear draft
      localStorage.removeItem('quickBookingDraft');
      
      // Show success and redirect
      alert('Booking request submitted successfully!');
      navigate('/room-booking-dashboard');
    } catch (error) {
      console.error('Booking submission error:', error);
      alert('Error submitting booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveTemplate = () => {
    const template = {
      ...formData,
      templateName: `${formData?.title} Template`,
      createdAt: new Date()?.toISOString()
    };
    
    const savedTemplates = JSON.parse(localStorage.getItem('bookingTemplates') || '[]');
    savedTemplates?.push(template);
    localStorage.setItem('bookingTemplates', JSON.stringify(savedTemplates));
    
    alert('Template saved successfully!');
  };

  const clearDraft = () => {
    localStorage.removeItem('quickBookingDraft');
    setFormData({
      title: '',
      meetingType: '',
      description: '',
      attendeeCount: '',
      department: '',
      priority: 'normal',
      costCenter: '',
      requiresApproval: false,
      hasExternalAttendees: false,
      cateringRequired: false,
      recordingAllowed: false,
      organizerEmail: '',
      contactPhone: '',
      date: '',
      startTime: '',
      endTime: '',
      duration: 60,
      isRecurring: false,
      recurringPattern: '',
      recurringEndDate: '',
      occurrenceCount: '',
      setupTime: 0,
      cleanupTime: 0,
      additionalEquipment: [],
      specialRequirements: ''
    });
    setSelectedRoom(null);
    setErrors({});
    setCurrentStep(1);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <MeetingDetailsForm
            formData={formData}
            onFormChange={handleFormChange}
            errors={errors}
            userRole={userRole}
          />
        );
      case 2:
        return (
          <TimeSlotSelector
            formData={formData}
            onFormChange={handleFormChange}
            errors={errors}
          />
        );
      case 3:
        return (
          <RoomSelector
            formData={formData}
            onFormChange={handleFormChange}
            errors={errors}
            selectedRoom={selectedRoom}
            onRoomSelect={handleRoomSelect}
          />
        );
      case 4:
        return (
          <EquipmentSelector
            formData={formData}
            onFormChange={handleFormChange}
            selectedRoom={selectedRoom}
            errors={errors}
          />
        );
      case 5:
        return (
          <BookingSummary
            formData={formData}
            selectedRoom={selectedRoom}
            onSubmit={handleSubmit}
            onSaveTemplate={handleSaveTemplate}
            isSubmitting={isSubmitting}
            userRole={userRole}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Quick Room Booking - BrutalistBooker</title>
        <meta name="description" content="Fast and efficient room booking interface with smart suggestions and instant availability checking." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header userRole={userRole} isOnline={isOnline} />
        
        <main className="pt-4 brutalist-transition">
          <div className="p-6">
            {/* Page Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 style={{fontSize: '30px'}} className="font-heading font-900 text-foreground mb-2">
                    QUICK ROOM BOOKING
                  </h1>
                  <p className="text-muted-foreground">
                    Streamlined interface for rapid meeting room reservations
                  </p>
                </div>
                
                <div className="flex items-center space-x-4">
                  {autoSaveStatus && (
                    <div className="flex items-center space-x-2 text-success">
                      <Icon name="Check" size={16} />
                      <span className="text-sm font-mono">{autoSaveStatus}</span>
                    </div>
                  )}
                  
                  <Button
                    variant="outline"
                    onClick={clearDraft}
                    className="brutalist-border border-border"
                    iconName="Trash2"
                    iconPosition="left"
                  >
                    CLEAR FORM
                  </Button>
                </div>
              </div>

              {/* Progress Steps */}
              <div className="bg-card brutalist-border border-border p-4">
                <div className="flex items-center justify-between">
                  {steps?.map((step, index) => (
                    <React.Fragment key={step?.id}>
                      <div className="flex items-center space-x-3">
                        <div className={`
                          w-10 h-10 brutalist-border flex items-center justify-center
                          ${currentStep >= step?.id 
                            ? 'bg-primary text-primary-foreground border-primary' 
                            : 'bg-muted text-muted-foreground border-border'
                          }
                        `}>
                          <Icon name={step?.icon} size={20} />
                        </div>
                        <div className="hidden md:block">
                          <div className={`text-sm font-heading font-700 ${
                            currentStep >= step?.id ? 'text-foreground' : 'text-muted-foreground'
                          }`}>
                            STEP {step?.id}
                          </div>
                          <div className={`text-xs ${
                            currentStep >= step?.id ? 'text-foreground' : 'text-muted-foreground'
                          }`}>
                            {step?.title}
                          </div>
                        </div>
                      </div>
                      
                      {index < steps?.length - 1 && (
                        <div className={`flex-1 h-0.5 mx-4 ${
                          currentStep > step?.id ? 'bg-primary' : 'bg-border'
                        }`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* Step Content */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                {renderStepContent()}
              </div>
              
              {/* Quick Info Sidebar */}
              <div className="space-y-6">
                {/* Current Step Info */}
                <div className="bg-card brutalist-border border-border p-6">
                  <h3 className="font-heading font-900 text-lg text-foreground mb-4">
                    {steps?.[currentStep - 1]?.title?.toUpperCase()}
                  </h3>
                  <div className="space-y-3">
                    {currentStep === 1 && (
                      <div className="text-sm text-muted-foreground">
                        <p className="mb-2">Provide essential meeting information:</p>
                        <ul className="space-y-1 text-xs">
                          <li>• Meeting title and type</li>
                          <li>• Expected attendee count</li>
                          <li>• Department and priority</li>
                          <li>• Contact information</li>
                        </ul>
                      </div>
                    )}
                    
                    {currentStep === 2 && (
                      <div className="text-sm text-muted-foreground">
                        <p className="mb-2">Schedule your meeting:</p>
                        <ul className="space-y-1 text-xs">
                          <li>• Select date and start time</li>
                          <li>• Choose meeting duration</li>
                          <li>• Set up recurring patterns</li>
                          <li>• Configure buffer times</li>
                        </ul>
                      </div>
                    )}
                    
                    {currentStep === 3 && (
                      <div className="text-sm text-muted-foreground">
                        <p className="mb-2">Find the perfect room:</p>
                        <ul className="space-y-1 text-xs">
                          <li>• Filter by capacity and location</li>
                          <li>• Check equipment availability</li>
                          <li>• View smart suggestions</li>
                          <li>• Compare room features</li>
                        </ul>
                      </div>
                    )}
                    
                    {currentStep === 4 && (
                      <div className="text-sm text-muted-foreground">
                        <p className="mb-2">Add required equipment:</p>
                        <ul className="space-y-1 text-xs">
                          <li>• Select additional equipment</li>
                          <li>• View included room features</li>
                          <li>• Calculate equipment costs</li>
                          <li>• Add special requirements</li>
                        </ul>
                      </div>
                    )}
                    
                    {currentStep === 5 && (
                      <div className="text-sm text-muted-foreground">
                        <p className="mb-2">Review and submit:</p>
                        <ul className="space-y-1 text-xs">
                          <li>• Verify all booking details</li>
                          <li>• Check total costs</li>
                          <li>• Review approval requirements</li>
                          <li>• Submit booking request</li>
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="bg-card brutalist-border border-border p-6">
                  <h3 className="font-heading font-900 text-lg text-foreground mb-4">
                    BOOKING PROGRESS
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Completion:</span>
                      <span className="text-sm font-mono text-foreground">
                        {Math.round((currentStep / steps?.length) * 100)}%
                      </span>
                    </div>
                    
                    <div className="w-full bg-muted h-2 brutalist-border border-border">
                      <div 
                        className="h-full bg-primary brutalist-transition"
                        style={{ width: `${(currentStep / steps?.length) * 100}%` }}
                      />
                    </div>
                    
                    {formData?.title && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Meeting:</span>
                        <span className="text-sm font-mono text-foreground truncate ml-2">
                          {formData?.title}
                        </span>
                      </div>
                    )}
                    
                    {selectedRoom && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Room:</span>
                        <span className="text-sm font-mono text-foreground truncate ml-2">
                          {selectedRoom?.name}
                        </span>
                      </div>
                    )}
                    
                    {formData?.date && formData?.startTime && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">When:</span>
                        <span className="text-sm font-mono text-foreground">
                          {new Date(`${formData.date}T${formData.startTime}`)?.toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Help & Support */}
                <div className="bg-card brutalist-border border-border p-6">
                  <h3 className="font-heading font-900 text-lg text-foreground mb-4">
                    NEED HELP?
                  </h3>
                  
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full justify-start brutalist-border border-border"
                      iconName="HelpCircle"
                      iconPosition="left"
                    >
                      BOOKING GUIDE
                    </Button>
                    
                    <Button
                      variant="outline"
                      className="w-full justify-start brutalist-border border-border"
                      iconName="Phone"
                      iconPosition="left"
                    >
                      CONTACT SUPPORT
                    </Button>
                    
                    <Button
                      variant="outline"
                      className="w-full justify-start brutalist-border border-border"
                      iconName="MessageSquare"
                      iconPosition="left"
                    >
                      LIVE CHAT
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="mt-8 flex items-center justify-between bg-card brutalist-border border-border p-6">
              <Button
                variant="outline"
                onClick={handlePrevStep}
                disabled={currentStep === 1}
                className="brutalist-border border-border"
                iconName="ChevronLeft"
                iconPosition="left"
              >
                PREVIOUS STEP
              </Button>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm font-mono text-muted-foreground">
                  STEP {currentStep} OF {steps?.length}
                </span>
              </div>
              
              {currentStep < steps?.length ? (
                <Button
                  variant="default"
                  onClick={handleNextStep}
                  className="brutalist-border border-primary"
                  iconName="ChevronRight"
                  iconPosition="right"
                >
                  NEXT STEP
                </Button>
              ) : (
                <Button
                  variant="default"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  loading={isSubmitting}
                  className="brutalist-border border-primary"
                  iconName="Send"
                  iconPosition="right"
                >
                  {isSubmitting ? 'SUBMITTING...' : 'SUBMIT BOOKING'}
                </Button>
              )}
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default QuickRoomBookingForm;