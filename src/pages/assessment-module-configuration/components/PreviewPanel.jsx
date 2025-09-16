import React from 'react';
import Icon from 'components/AppIcon';

const PreviewPanel = ({ moduleType, configuration, scoring }) => {
  const getPreviewContent = () => {
    switch (moduleType) {
      case 'qcm':
        return (
          <div className="space-y-4">
            <div className="bg-secondary-50 rounded-lg p-4">
              <h4 className="font-medium text-text-primary mb-2">Configuration Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Questions:</span>
                  <span className="text-text-primary">{configuration?.questions?.length || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Time Limit:</span>
                  <span className="text-text-primary">{configuration?.timeLimit || 0} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Passing Score:</span>
                  <span className="text-text-primary">{configuration?.passingScore || 0}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Randomized:</span>
                  <span className="text-text-primary">{configuration?.randomizeQuestions ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </div>

            {/* Sample Question Preview */}
            {configuration?.questions?.length > 0 && (
              <div className="border border-border rounded-lg p-4">
                <h4 className="font-medium text-text-primary mb-3">Sample Question</h4>
                <div className="bg-background rounded p-3">
                  <p className="text-text-primary mb-3">{configuration.questions[0].question}</p>
                  <div className="space-y-2">
                    {configuration.questions[0].options.map((option, index) => (
                      <label key={index} className="flex items-center space-x-2 text-sm">
                        <input type="radio" name="preview" className="rounded" />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'openEnded':
        return (
          <div className="space-y-4">
            <div className="bg-secondary-50 rounded-lg p-4">
              <h4 className="font-medium text-text-primary mb-2">Configuration Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Questions:</span>
                  <span className="text-text-primary">{configuration?.questions?.length || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Time Limit:</span>
                  <span className="text-text-primary">{configuration?.timeLimit || 0} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Word Limit:</span>
                  <span className="text-text-primary">{configuration?.wordLimit || 0} words</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">File Upload:</span>
                  <span className="text-text-primary">{configuration?.allowFileUpload ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Rubric Criteria:</span>
                  <span className="text-text-primary">{configuration?.rubric?.criteria?.length || 0}</span>
                </div>
              </div>
            </div>

            {/* Sample Question Preview */}
            {configuration?.questions?.length > 0 && (
              <div className="border border-border rounded-lg p-4">
                <h4 className="font-medium text-text-primary mb-3">Sample Question</h4>
                <div className="bg-background rounded p-3">
                  <p className="text-text-primary mb-2">{configuration.questions[0].question}</p>
                  {configuration.questions[0].description && (
                    <p className="text-text-secondary text-sm mb-3">{configuration.questions[0].description}</p>
                  )}
                  <textarea
                    className="w-full h-24 p-2 border border-border rounded text-sm"
                    placeholder="Your answer here..."
                    disabled
                  />
                  <div className="flex justify-between text-xs text-text-secondary mt-2">
                    <span>Word limit: {configuration.questions[0].wordLimit}</span>
                    <span>Time: {configuration.questions[0].timeLimit} min</span>
                  </div>
                </div>
              </div>
            )}

            {/* Rubric Preview */}
            {configuration?.rubric?.criteria?.length > 0 && (
              <div className="border border-border rounded-lg p-4">
                <h4 className="font-medium text-text-primary mb-3">Evaluation Rubric</h4>
                <div className="space-y-2">
                  {configuration.rubric.criteria.slice(0, 2).map((criterion) => (
                    <div key={criterion.id} className="text-sm">
                      <div className="font-medium text-text-primary">{criterion.name}</div>
                      <div className="text-text-secondary text-xs">{criterion.description}</div>
                    </div>
                  ))}
                  {configuration.rubric.criteria.length > 2 && (
                    <div className="text-xs text-text-secondary">
                      +{configuration.rubric.criteria.length - 2} more criteria
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );

      default:
        return (
          <div className="text-center py-8 text-text-secondary">
            <Icon name="Eye" size={48} className="mx-auto mb-4 opacity-50" />
            <p>Select a module type to see preview</p>
          </div>
        );
    }
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Eye" size={20} className="text-primary" />
        <h3 className="text-lg font-medium text-text-primary">Live Preview</h3>
      </div>

      {getPreviewContent()}

      {/* Scoring Preview */}
      {scoring && (
        <div className="mt-6 pt-6 border-t border-border">
          <h4 className="font-medium text-text-primary mb-3">Scoring Configuration</h4>
          <div className="bg-secondary-50 rounded-lg p-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Passing Threshold:</span>
                <span className="text-text-primary">{scoring.passingThreshold}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Normalization:</span>
                <span className="text-text-primary capitalize">{scoring.normalization}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Bonus Points:</span>
                <span className="text-text-primary">{scoring.bonusPoints ? 'Enabled' : 'Disabled'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Categories:</span>
                <span className="text-text-primary">{scoring.weightedCategories?.length || 0}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Validation Status */}
      <div className="mt-6 pt-6 border-t border-border">
        <h4 className="font-medium text-text-primary mb-3">Validation Status</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm">
            <Icon 
              name={configuration?.questions?.length > 0 ? "CheckCircle" : "AlertCircle"} 
              size={16} 
              className={configuration?.questions?.length > 0 ? "text-success" : "text-warning"} 
            />
            <span className="text-text-secondary">Questions configured</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Icon 
              name={configuration?.timeLimit > 0 ? "CheckCircle" : "AlertCircle"} 
              size={16} 
              className={configuration?.timeLimit > 0 ? "text-success" : "text-warning"} 
            />
            <span className="text-text-secondary">Time limits set</span>
          </div>
          {moduleType === 'openEnded' && (
            <div className="flex items-center space-x-2 text-sm">
              <Icon 
                name={configuration?.rubric?.criteria?.length > 0 ? "CheckCircle" : "AlertCircle"} 
                size={16} 
                className={configuration?.rubric?.criteria?.length > 0 ? "text-success" : "text-warning"} 
              />
              <span className="text-text-secondary">Rubric defined</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PreviewPanel;