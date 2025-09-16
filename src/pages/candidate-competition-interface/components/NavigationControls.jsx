import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NavigationControls = ({ 
  currentModuleIndex, 
  totalModules, 
  canGoNext, 
  canGoPrevious,
  onPrevious, 
  onNext, 
  onSubmit,
  isLastModule,
  hasUnsavedChanges 
}) => {
  const handleSubmit = () => {
    if (window.confirm('Êtes-vous sûr de vouloir soumettre votre évaluation ? Cette action est irréversible.')) {
      onSubmit();
    }
  };

  return (
    <div className="bg-surface border-t border-border p-4 sticky bottom-0 z-40">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          {/* Previous Button */}
          <div className="flex-1">
            {canGoPrevious && (
              <Button
                variant="outline"
                onClick={onPrevious}
                iconName="ChevronLeft"
                iconPosition="left"
                disabled={!canGoPrevious}
              >
                Précédent
              </Button>
            )}
          </div>

          {/* Module Indicator */}
          <div className="flex-1 flex justify-center">
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <span>Module</span>
              <span className="font-medium text-text-primary">
                {currentModuleIndex + 1}
              </span>
              <span>sur</span>
              <span className="font-medium text-text-primary">
                {totalModules}
              </span>
            </div>
          </div>

          {/* Next/Submit Button */}
          <div className="flex-1 flex justify-end">
            {isLastModule ? (
              <Button
                variant="success"
                onClick={handleSubmit}
                iconName="Send"
                iconPosition="right"
              >
                Soumettre l'évaluation
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={onNext}
                iconName="ChevronRight"
                iconPosition="right"
                disabled={!canGoNext}
              >
                Suivant
              </Button>
            )}
          </div>
        </div>

        {/* Unsaved Changes Warning */}
        {hasUnsavedChanges && (
          <div className="mt-3 flex items-center justify-center space-x-2 text-sm text-warning">
            <Icon name="AlertTriangle" size={16} />
            <span>Vous avez des modifications non sauvegardées</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavigationControls;