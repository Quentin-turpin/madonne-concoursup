import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QCMModule = ({ 
  module, 
  responses, 
  onResponseChange, 
  onSave,
  autoSaveStatus 
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState({});

  useEffect(() => {
    // Load existing responses
    if (responses[module.id]) {
      setSelectedAnswers(responses[module.id]);
    }
  }, [module.id, responses]);

  const handleAnswerSelect = (questionId, answerId) => {
    const newAnswers = {
      ...selectedAnswers,
      [questionId]: answerId
    };
    setSelectedAnswers(newAnswers);
    onResponseChange(module.id, newAnswers);
  };

  const getAnsweredCount = () => {
    return Object.keys(selectedAnswers).length;
  };

  const getTotalQuestions = () => {
    return module.questions?.length || 0;
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Module Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-heading font-semibold text-text-primary">
            {module.title}
          </h2>
          <div className="flex items-center space-x-4">
            {/* Auto-save Status */}
            <div className="flex items-center space-x-2">
              <Icon 
                name={autoSaveStatus === 'saving' ? 'Loader2' : 'Check'} 
                size={16} 
                className={`${
                  autoSaveStatus === 'saving' ? 'animate-spin text-warning' : 'text-success'
                }`} 
              />
              <span className="text-sm text-text-secondary">
                {autoSaveStatus === 'saving' ? 'Sauvegarde...' : 'Sauvegardé'}
              </span>
            </div>
            
            {/* Progress */}
            <div className="text-sm text-text-secondary">
              {getAnsweredCount()} / {getTotalQuestions()} réponses
            </div>
          </div>
        </div>

        {module.description && (
          <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-4 mb-6">
            <p className="text-text-secondary">{module.description}</p>
          </div>
        )}

        {/* Progress Bar */}
        <div className="w-full h-2 bg-secondary-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out"
            style={{ width: `${(getAnsweredCount() / getTotalQuestions()) * 100}%` }}
          />
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-8">
        {module.questions?.map((question, questionIndex) => (
          <div key={question.id} className="bg-surface border border-border rounded-lg p-6 shadow-sm">
            <div className="mb-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-50 text-primary rounded-full flex items-center justify-center text-sm font-medium">
                  {questionIndex + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-text-primary mb-2">
                    {question.text}
                  </h3>
                  {question.description && (
                    <p className="text-text-secondary text-sm mb-4">
                      {question.description}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Answer Options */}
            <div className="space-y-3 ml-11">
              {question.options?.map((option) => (
                <label
                  key={option.id}
                  className={`flex items-start space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                    selectedAnswers[question.id] === option.id
                      ? 'border-primary bg-primary-50' :'border-secondary-200 hover:border-secondary-300 hover:bg-secondary-50'
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option.id}
                    checked={selectedAnswers[question.id] === option.id}
                    onChange={() => handleAnswerSelect(question.id, option.id)}
                    className="sr-only"
                  />
                  <div className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedAnswers[question.id] === option.id
                      ? 'border-primary bg-primary' :'border-secondary-300'
                  }`}>
                    {selectedAnswers[question.id] === option.id && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <div className="flex-1">
                    <span className="text-text-primary font-medium">
                      {option.text}
                    </span>
                    {option.description && (
                      <p className="text-text-secondary text-sm mt-1">
                        {option.description}
                      </p>
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <div className="mt-8 flex justify-center">
        <Button
          variant="primary"
          onClick={() => onSave(module.id, selectedAnswers)}
          iconName="Save"
          iconPosition="left"
        >
          Sauvegarder les réponses
        </Button>
      </div>
    </div>
  );
};

export default QCMModule;