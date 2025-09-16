import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ModuleOverviewSidebar = ({ 
  modules, 
  currentModuleIndex, 
  completedModules,
  responses,
  onModuleSelect,
  isOpen,
  onToggle 
}) => {
  const getModuleStatus = (index) => {
    if (completedModules.includes(index)) return 'completed';
    if (index === currentModuleIndex) return 'current';
    return 'upcoming';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'current':
        return 'Play';
      default:
        return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success bg-success-50 border-success-200';
      case 'current':
        return 'text-primary bg-primary-50 border-primary-200';
      default:
        return 'text-text-muted bg-secondary-50 border-secondary-200';
    }
  };

  const getModuleProgress = (moduleId) => {
    const moduleResponses = responses[moduleId];
    if (!moduleResponses) return 0;
    
    const module = modules.find(m => m.id === moduleId);
    if (!module || !module.questions) return 0;
    
    const totalQuestions = module.questions.length;
    const answeredQuestions = Object.keys(moduleResponses).length;
    
    return (answeredQuestions / totalQuestions) * 100;
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed right-0 top-16 h-[calc(100vh-4rem)] w-80 bg-surface border-l border-border shadow-lg z-50 transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="text-lg font-heading font-semibold text-text-primary">
              Vue d'ensemble
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              iconName="X"
              iconSize={16}
              className="lg:hidden"
            />
          </div>

          {/* Progress Summary */}
          <div className="p-4 border-b border-border">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Progression globale</span>
                <span className="text-sm font-medium text-text-primary">
                  {completedModules.length} / {modules.length}
                </span>
              </div>
              <div className="w-full h-2 bg-secondary-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300 ease-out"
                  style={{ width: `${(completedModules.length / modules.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Module List */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-3">
              {modules.map((module, index) => {
                const status = getModuleStatus(index);
                const progress = getModuleProgress(module.id);
                const isClickable = completedModules.includes(index) || index <= currentModuleIndex;

                return (
                  <button
                    key={module.id}
                    onClick={() => isClickable && onModuleSelect(index)}
                    disabled={!isClickable}
                    className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                      getStatusColor(status)
                    } ${
                      isClickable 
                        ? 'hover:shadow-md cursor-pointer' 
                        : 'opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <Icon name={getStatusIcon(status)} size={16} className="flex-shrink-0 mt-1" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">
                          {module.title}
                        </h4>
                        <p className="text-xs opacity-75 mt-1">
                          {module.type === 'qcm' && 'Questions à choix multiples'}
                          {module.type === 'open' && 'Questions ouvertes'}
                          {module.type === 'file' && 'Téléchargement de fichiers'}
                        </p>
                        
                        {/* Module Progress */}
                        {status !== 'upcoming' && (
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span>Progression</span>
                              <span>{Math.round(progress)}%</span>
                            </div>
                            <div className="w-full h-1 bg-white bg-opacity-50 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-current transition-all duration-300 ease-out"
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          </div>
                        )}
                        
                        {/* Time Estimate */}
                        {module.estimatedTime && (
                          <div className="flex items-center space-x-1 mt-2 text-xs opacity-75">
                            <Icon name="Clock" size={12} />
                            <span>{module.estimatedTime}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-border">
            <div className="space-y-2">
              <Button
                variant="outline"
                fullWidth
                iconName="Save"
                iconPosition="left"
                size="sm"
              >
                Sauvegarder tout
              </Button>
              <Button
                variant="ghost"
                fullWidth
                iconName="HelpCircle"
                iconPosition="left"
                size="sm"
              >
                Aide
              </Button>
            </div>
          </div>
        </div>
      </aside>

      {/* Toggle Button for Mobile */}
      <Button
        variant="primary"
        size="sm"
        onClick={onToggle}
        iconName="Menu"
        iconSize={16}
        className="fixed bottom-20 right-4 lg:hidden z-40 w-12 h-12 rounded-full shadow-lg"
      />
    </>
  );
};

export default ModuleOverviewSidebar;