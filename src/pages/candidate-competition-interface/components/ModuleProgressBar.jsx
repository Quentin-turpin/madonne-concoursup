import React from 'react';
import Icon from '../../../components/AppIcon';

const ModuleProgressBar = ({ 
  modules, 
  currentModuleIndex, 
  completedModules,
  onModuleSelect 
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

  const calculateProgress = () => {
    const totalModules = modules.length;
    const completedCount = completedModules.length;
    return (completedCount / totalModules) * 100;
  };

  return (
    <div className="bg-surface border-b border-border p-4">
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-primary">
            Progression
          </span>
          <span className="text-sm text-text-secondary">
            {completedModules.length} / {modules.length} modules
          </span>
        </div>
        <div className="w-full h-2 bg-secondary-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${calculateProgress()}%` }}
          />
        </div>
      </div>

      {/* Module Steps - Desktop */}
      <div className="hidden md:flex items-center justify-between space-x-2 overflow-x-auto">
        {modules.map((module, index) => {
          const status = getModuleStatus(index);
          const isClickable = completedModules.includes(index) || index <= currentModuleIndex;

          return (
            <div key={module.id} className="flex items-center space-x-2">
              <button
                onClick={() => isClickable && onModuleSelect(index)}
                disabled={!isClickable}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg border text-sm font-medium transition-all duration-200 ${
                  getStatusColor(status)
                } ${
                  isClickable 
                    ? 'hover:shadow-md cursor-pointer' 
                    : 'opacity-60 cursor-not-allowed'
                }`}
              >
                <Icon name={getStatusIcon(status)} size={16} />
                <span className="whitespace-nowrap">{module.title}</span>
              </button>
              {index < modules.length - 1 && (
                <Icon name="ChevronRight" size={16} className="text-text-muted flex-shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      {/* Module Steps - Mobile */}
      <div className="md:hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon 
              name={getStatusIcon(getModuleStatus(currentModuleIndex))} 
              size={16} 
              className="text-primary" 
            />
            <span className="text-sm font-medium text-text-primary">
              {modules[currentModuleIndex]?.title}
            </span>
          </div>
          <span className="text-xs text-text-secondary">
            {currentModuleIndex + 1} / {modules.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ModuleProgressBar;