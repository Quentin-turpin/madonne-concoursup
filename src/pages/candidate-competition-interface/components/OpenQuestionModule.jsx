import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OpenQuestionModule = ({ 
  module, 
  responses, 
  onResponseChange, 
  onSave,
  autoSaveStatus 
}) => {
  const [answers, setAnswers] = useState({});
  const textareaRefs = useRef({});

  useEffect(() => {
    // Load existing responses
    if (responses[module.id]) {
      setAnswers(responses[module.id]);
    }
  }, [module.id, responses]);

  const handleAnswerChange = (questionId, value) => {
    const newAnswers = {
      ...answers,
      [questionId]: value
    };
    setAnswers(newAnswers);
    onResponseChange(module.id, newAnswers);
  };

  const getWordCount = (text) => {
    return text ? text.trim().split(/\s+/).filter(word => word.length > 0).length : 0;
  };

  const getCharacterCount = (text) => {
    return text ? text.length : 0;
  };

  const getAnsweredCount = () => {
    return Object.values(answers).filter(answer => answer && answer.trim().length > 0).length;
  };

  const getTotalQuestions = () => {
    return module.questions?.length || 0;
  };

  const adjustTextareaHeight = (questionId) => {
    const textarea = textareaRefs.current[questionId];
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.max(120, textarea.scrollHeight)}px`;
    }
  };

  useEffect(() => {
    // Adjust all textareas on mount
    Object.keys(answers).forEach(questionId => {
      adjustTextareaHeight(questionId);
    });
  }, [answers]);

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
                  
                  {/* Question Requirements */}
                  {(question.minWords || question.maxWords || question.maxCharacters) && (
                    <div className="flex flex-wrap gap-4 text-xs text-text-muted mb-4">
                      {question.minWords && (
                        <span>Minimum: {question.minWords} mots</span>
                      )}
                      {question.maxWords && (
                        <span>Maximum: {question.maxWords} mots</span>
                      )}
                      {question.maxCharacters && (
                        <span>Maximum: {question.maxCharacters} caractères</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Answer Textarea */}
            <div className="ml-11">
              <div className="relative">
                <textarea
                  ref={el => textareaRefs.current[question.id] = el}
                  value={answers[question.id] || ''}
                  onChange={(e) => {
                    handleAnswerChange(question.id, e.target.value);
                    adjustTextareaHeight(question.id);
                  }}
                  placeholder="Saisissez votre réponse ici..."
                  className="w-full min-h-[120px] p-4 border border-secondary-200 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary focus:ring-offset-2 resize-none transition-all duration-200"
                  style={{ fontFamily: 'inherit' }}
                />
                
                {/* Character/Word Counter */}
                <div className="absolute bottom-2 right-2 flex items-center space-x-4 text-xs text-text-muted bg-surface px-2 py-1 rounded">
                  <span>
                    {getWordCount(answers[question.id] || '')} mots
                  </span>
                  <span>
                    {getCharacterCount(answers[question.id] || '')} caractères
                  </span>
                </div>
              </div>

              {/* Validation Messages */}
              {question.minWords && getWordCount(answers[question.id] || '') < question.minWords && (
                <p className="text-warning text-sm mt-2 flex items-center space-x-1">
                  <Icon name="AlertTriangle" size={14} />
                  <span>
                    Minimum {question.minWords} mots requis 
                    ({question.minWords - getWordCount(answers[question.id] || '')} mots manquants)
                  </span>
                </p>
              )}
              
              {question.maxWords && getWordCount(answers[question.id] || '') > question.maxWords && (
                <p className="text-error text-sm mt-2 flex items-center space-x-1">
                  <Icon name="AlertCircle" size={14} />
                  <span>
                    Maximum {question.maxWords} mots autorisés 
                    ({getWordCount(answers[question.id] || '') - question.maxWords} mots en trop)
                  </span>
                </p>
              )}
              
              {question.maxCharacters && getCharacterCount(answers[question.id] || '') > question.maxCharacters && (
                <p className="text-error text-sm mt-2 flex items-center space-x-1">
                  <Icon name="AlertCircle" size={14} />
                  <span>
                    Maximum {question.maxCharacters} caractères autorisés
                  </span>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <div className="mt-8 flex justify-center">
        <Button
          variant="primary"
          onClick={() => onSave(module.id, answers)}
          iconName="Save"
          iconPosition="left"
        >
          Sauvegarder les réponses
        </Button>
      </div>
    </div>
  );
};

export default OpenQuestionModule;