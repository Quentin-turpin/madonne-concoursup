import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleContextHeader from '../../components/ui/RoleContextHeader';
import AdminNavigationSidebar from '../../components/ui/AdminNavigationSidebar';
import AuthenticationGate from '../../components/ui/AuthenticationGate';
import WizardHeader from './components/WizardHeader';
import BasicInfoStep from './components/BasicInfoStep';
import AssessmentModulesStep from './components/AssessmentModulesStep';
import SchedulingStep from './components/SchedulingStep';
import BrandingStep from './components/BrandingStep';
import ReviewStep from './components/ReviewStep';
import WizardNavigation from './components/WizardNavigation';

const CompetitionCreationWizard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Basic Info
    title: '',
    description: '',
    theme: '',
    visibility: 'public',
    code: '',
    
    // Assessment Modules
    modules: [],
    
    // Scheduling
    registrationStart: '',
    registrationEnd: '',
    competitionStart: '',
    competitionEnd: '',
    resultsPublication: '',
    timezone: 'Europe/Paris',
    isRecurring: false,
    recurringCycles: [],
    autoPublishResults: false,
    
    // Branding
    logo: null,
    logoFile: null,
    colorScheme: 'blue',
    colors: {
      primary: '#2563EB',
      secondary: '#3B82F6',
      accent: '#1D4ED8'
    },
    organization: '',
    slogan: '',
    showWatermark: true
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const steps = [
    {
      id: 'basic',
      title: 'Informations',
      description: 'Détails de base',
      icon: 'Info',
      component: BasicInfoStep
    },
    {
      id: 'modules',
      title: 'Modules',
      description: 'Évaluations',
      icon: 'Package',
      component: AssessmentModulesStep
    },
    {
      id: 'scheduling',
      title: 'Planification',
      description: 'Dates et horaires',
      icon: 'Calendar',
      component: SchedulingStep
    },
    {
      id: 'branding',
      title: 'Image de Marque',
      description: 'Apparence',
      icon: 'Palette',
      component: BrandingStep
    },
    {
      id: 'review',
      title: 'Révision',
      description: 'Validation finale',
      icon: 'CheckCircle',
      component: ReviewStep
    }
  ];

  // Auto-save functionality
  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      localStorage.setItem('competition-draft', JSON.stringify(formData));
    }, 30000); // Save every 30 seconds

    return () => clearInterval(autoSaveInterval);
  }, [formData]);

  // Load draft on component mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('competition-draft');
    if (savedDraft) {
      try {
        const parsedDraft = JSON.parse(savedDraft);
        setFormData(parsedDraft);
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  const updateFormData = (updates) => {
    setFormData(prev => ({
      ...prev,
      ...updates
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear draft after successful submission
      localStorage.removeItem('competition-draft');
      
      // Navigate to admin dashboard with success message
      navigate('/admin-dashboard', { 
        state: { 
          message: 'Compétition créée avec succès !',
          type: 'success'
        }
      });
    } catch (error) {
      console.error('Error creating competition:', error);
      alert('Erreur lors de la création de la compétition. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 0: // Basic Info
        return formData.title && formData.description && formData.theme && formData.visibility;
      case 1: // Modules
        return formData.modules && formData.modules.length > 0;
      case 2: // Scheduling
        return formData.registrationStart && formData.registrationEnd && 
               formData.competitionStart && formData.competitionEnd;
      case 3: // Branding
        return true; // Branding is optional
      case 4: // Review
        return true; // Review step handles its own validation
      default:
        return true;
    }
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <AuthenticationGate requiredRole="admin">
      <div className="min-h-screen bg-background">
        <RoleContextHeader />
        <AdminNavigationSidebar />
        
        <div className="lg:ml-64">
          <div className="pt-16">
            <WizardHeader
              currentStep={currentStep}
              totalSteps={steps.length}
              steps={steps}
            />
            
            <main className="py-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <CurrentStepComponent
                  formData={formData}
                  updateFormData={updateFormData}
                  onSubmit={handleSubmit}
                  isSubmitting={isSubmitting}
                />
              </div>
            </main>
            
            <WizardNavigation
              currentStep={currentStep}
              totalSteps={steps.length}
              onPrevious={handlePrevious}
              onNext={handleNext}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              canProceed={validateCurrentStep()}
            />
          </div>
        </div>
      </div>
    </AuthenticationGate>
  );
};

export default CompetitionCreationWizard;