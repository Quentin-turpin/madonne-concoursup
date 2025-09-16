import React from 'react';
import Icon from '../../../components/AppIcon';

const WizardHeader = ({ currentStep, totalSteps, steps }) => {
  const progressPercentage = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="bg-surface border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-heading font-semibold text-text-primary mb-2">
            Créer une Nouvelle Compétition
          </h1>
          <p className="text-text-secondary">
            Configurez votre compétition RP étape par étape
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-primary">
              Étape {currentStep + 1} sur {totalSteps}
            </span>
            <span className="text-sm text-text-secondary">
              {Math.round(progressPercentage)}% complété
            </span>
          </div>
          <div className="w-full bg-secondary-100 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Step Indicators */}
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-200 ${
                    index <= currentStep
                      ? 'bg-primary border-primary text-primary-foreground'
                      : 'bg-surface border-secondary-200 text-text-muted'
                  }`}
                >
                  {index < currentStep ? (
                    <Icon name="Check" size={16} />
                  ) : (
                    <Icon name={step.icon} size={16} />
                  )}
                </div>
                <div className="mt-2 text-center">
                  <div
                    className={`text-sm font-medium ${
                      index <= currentStep ? 'text-text-primary' : 'text-text-muted'
                    }`}
                  >
                    {step.title}
                  </div>
                  <div className="text-xs text-text-secondary hidden sm:block">
                    {step.description}
                  </div>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`hidden md:block w-16 h-0.5 mx-4 ${
                    index < currentStep ? 'bg-primary' : 'bg-secondary-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WizardHeader;