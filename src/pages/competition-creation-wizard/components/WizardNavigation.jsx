import React from 'react';
import Button from '../../../components/ui/Button';

const WizardNavigation = ({ 
  currentStep, 
  totalSteps, 
  onPrevious, 
  onNext, 
  onSubmit, 
  isSubmitting,
  canProceed = true 
}) => {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className="bg-surface border-t border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={onPrevious}
              disabled={isFirstStep || isSubmitting}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              Précédent
            </Button>
            
            <div className="text-sm text-text-secondary">
              Étape {currentStep + 1} sur {totalSteps}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              onClick={() => {
                if (confirm('Êtes-vous sûr de vouloir quitter ? Vos modifications seront perdues.')) {
                  window.history.back();
                }
              }}
              iconName="X"
              iconSize={16}
            >
              Annuler
            </Button>

            {isLastStep ? (
              <Button
                variant="primary"
                onClick={onSubmit}
                disabled={!canProceed || isSubmitting}
                loading={isSubmitting}
                iconName="Check"
                iconPosition="right"
              >
                {isSubmitting ? 'Création...' : 'Créer la Compétition'}
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={onNext}
                disabled={!canProceed || isSubmitting}
                iconName="ChevronRight"
                iconPosition="right"
              >
                Suivant
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WizardNavigation;