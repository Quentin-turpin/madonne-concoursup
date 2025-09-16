import React from 'react';
import Icon from 'components/AppIcon';

const ModuleTypeSelector = ({ selectedType, onTypeChange }) => {
  const moduleTypes = [
    {
      id: 'qcm',
      label: 'QCM Module',
      description: 'Multiple choice questions with automated scoring',
      icon: 'CheckSquare',
      features: ['Question Banks', 'Difficulty Tagging', 'Time Limits', 'Randomization']
    },
    {
      id: 'openEnded',
      label: 'Open-Ended Module',
      description: 'Essay questions with manual evaluation',
      icon: 'FileText',
      features: ['Rubric Builder', 'Evaluation Guidelines', 'Word Limits', 'File Upload']
    },
    {
      id: 'practical',
      label: 'Practical Module',
      description: 'Hands-on assessments with observation criteria',
      icon: 'Tool',
      features: ['Observation Sheets', 'Skill Checklists', 'Performance Metrics', 'Video Recording']
    }
  ];

  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <h3 className="text-lg font-medium text-text-primary mb-4 flex items-center">
        <Icon name="Layers" size={20} className="mr-2" />
        Module Type
      </h3>
      
      <div className="space-y-4">
        {moduleTypes.map((type) => (
          <div
            key={type.id}
            className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
              selectedType === type.id 
                ? 'border-primary bg-primary-50 shadow-md' 
                : 'border-border hover:border-primary hover:shadow-sm'
            }`}
            onClick={() => onTypeChange(type.id)}
          >
            <div className="flex items-center space-x-3 mb-2">
              <Icon 
                name={type.icon} 
                size={20} 
                className={selectedType === type.id ? 'text-primary' : 'text-text-secondary'} 
              />
              <h4 className="font-medium text-text-primary">{type.label}</h4>
            </div>
            <p className="text-sm text-text-secondary mb-3">{type.description}</p>
            <div className="flex flex-wrap gap-1">
              {type.features.map((feature, index) => (
                <span
                  key={index}
                  className={`px-2 py-1 text-xs rounded-full ${
                    selectedType === type.id 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-secondary-100 text-text-secondary'
                  }`}
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Module Statistics */}
      <div className="mt-6 p-4 bg-secondary-50 rounded-lg">
        <h4 className="text-sm font-medium text-text-primary mb-2">Quick Stats</h4>
        <div className="space-y-2 text-xs text-text-secondary">
          <div className="flex justify-between">
            <span>Total Modules:</span>
            <span>24</span>
          </div>
          <div className="flex justify-between">
            <span>QCM Modules:</span>
            <span>18</span>
          </div>
          <div className="flex justify-between">
            <span>Open-Ended:</span>
            <span>6</span>
          </div>
          <div className="flex justify-between">
            <span>Active:</span>
            <span>22</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleTypeSelector;