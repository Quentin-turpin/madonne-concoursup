import React, { useState } from 'react';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Icon from 'components/AppIcon';

const OpenEndedConfiguration = ({ configuration, onChange }) => {
  const [newQuestion, setNewQuestion] = useState({
    question: '',
    description: '',
    wordLimit: 500,
    timeLimit: 30,
    allowFileUpload: false,
    fileTypes: ['pdf', 'doc', 'docx'],
    maxFileSize: 5,
    points: 10
  });
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [newCriterion, setNewCriterion] = useState({
    name: '',
    description: '',
    maxPoints: 10,
    levels: [
      { name: 'Excellent', points: 10, description: '' },
      { name: 'Good', points: 7, description: '' },
      { name: 'Satisfactory', points: 5, description: '' },
      { name: 'Needs Improvement', points: 2, description: '' }
    ]
  });
  const [showCriterionForm, setShowCriterionForm] = useState(false);

  const handleAddQuestion = () => {
    if (newQuestion.question.trim()) {
      onChange('questions', [...configuration.questions, { ...newQuestion, id: Date.now() }]);
      setNewQuestion({
        question: '',
        description: '',
        wordLimit: 500,
        timeLimit: 30,
        allowFileUpload: false,
        fileTypes: ['pdf', 'doc', 'docx'],
        maxFileSize: 5,
        points: 10
      });
      setShowQuestionForm(false);
    }
  };

  const handleRemoveQuestion = (questionId) => {
    onChange('questions', configuration.questions.filter(q => q.id !== questionId));
  };

  const handleAddCriterion = () => {
    if (newCriterion.name.trim()) {
      onChange('rubric', {
        ...configuration.rubric,
        criteria: [...configuration.rubric.criteria, { ...newCriterion, id: Date.now() }]
      });
      setNewCriterion({
        name: '',
        description: '',
        maxPoints: 10,
        levels: [
          { name: 'Excellent', points: 10, description: '' },
          { name: 'Good', points: 7, description: '' },
          { name: 'Satisfactory', points: 5, description: '' },
          { name: 'Needs Improvement', points: 2, description: '' }
        ]
      });
      setShowCriterionForm(false);
    }
  };

  const handleRemoveCriterion = (criterionId) => {
    onChange('rubric', {
      ...configuration.rubric,
      criteria: configuration.rubric.criteria.filter(c => c.id !== criterionId)
    });
  };

  const handleCriterionLevelChange = (levelIndex, field, value) => {
    const newLevels = [...newCriterion.levels];
    newLevels[levelIndex] = { ...newLevels[levelIndex], [field]: value };
    setNewCriterion({ ...newCriterion, levels: newLevels });
  };

  const addEvaluationGuideline = () => {
    const newGuideline = `Guideline ${configuration.evaluationGuidelines.length + 1}`;
    onChange('evaluationGuidelines', [...configuration.evaluationGuidelines, newGuideline]);
  };

  const updateEvaluationGuideline = (index, value) => {
    const newGuidelines = [...configuration.evaluationGuidelines];
    newGuidelines[index] = value;
    onChange('evaluationGuidelines', newGuidelines);
  };

  const removeEvaluationGuideline = (index) => {
    onChange('evaluationGuidelines', configuration.evaluationGuidelines.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-text-primary">Open-Ended Configuration</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowQuestionForm(!showQuestionForm)}
          iconName="Plus"
          iconSize={16}
        >
          Add Question
        </Button>
      </div>

      {/* Basic Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Default Time Limit (minutes)
          </label>
          <Input
            type="number"
            min="1"
            max="300"
            value={configuration.timeLimit}
            onChange={(e) => onChange('timeLimit', parseInt(e.target.value))}
            placeholder="120"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Default Word Limit
          </label>
          <Input
            type="number"
            min="50"
            max="2000"
            value={configuration.wordLimit}
            onChange={(e) => onChange('wordLimit', parseInt(e.target.value))}
            placeholder="500"
          />
        </div>
      </div>

      {/* File Upload Settings */}
      <div className="bg-secondary-50 rounded-lg p-4">
        <h4 className="font-medium text-text-primary mb-3">File Upload Settings</h4>
        <label className="flex items-center space-x-3 mb-3">
          <Input
            type="checkbox"
            checked={configuration.allowFileUpload}
            onChange={(e) => onChange('allowFileUpload', e.target.checked)}
          />
          <span className="text-sm text-text-primary">Allow file uploads</span>
        </label>
        
        {configuration.allowFileUpload && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Max File Size (MB)
              </label>
              <Input
                type="number"
                min="1"
                max="50"
                value={configuration.maxFileSize || 5}
                onChange={(e) => onChange('maxFileSize', parseInt(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Allowed File Types
              </label>
              <div className="flex flex-wrap gap-2">
                {['pdf', 'doc', 'docx', 'txt', 'rtf'].map(type => (
                  <label key={type} className="flex items-center space-x-1">
                    <Input
                      type="checkbox"
                      checked={configuration.fileTypes?.includes(type)}
                      onChange={(e) => {
                        const currentTypes = configuration.fileTypes || [];
                        if (e.target.checked) {
                          onChange('fileTypes', [...currentTypes, type]);
                        } else {
                          onChange('fileTypes', currentTypes.filter(t => t !== type));
                        }
                      }}
                    />
                    <span className="text-xs text-text-secondary">{type}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Question Form */}
      {showQuestionForm && (
        <div className="border border-border rounded-lg p-4">
          <h4 className="font-medium text-text-primary mb-4">Add New Question</h4>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Question
              </label>
              <textarea
                value={newQuestion.question}
                onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                rows="3"
                placeholder="Enter your question here..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Description/Instructions
              </label>
              <textarea
                value={newQuestion.description}
                onChange={(e) => setNewQuestion({ ...newQuestion, description: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                rows="3"
                placeholder="Provide additional context or instructions..."
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Word Limit
                </label>
                <Input
                  type="number"
                  min="50"
                  max="2000"
                  value={newQuestion.wordLimit}
                  onChange={(e) => setNewQuestion({ ...newQuestion, wordLimit: parseInt(e.target.value) })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Time Limit (min)
                </label>
                <Input
                  type="number"
                  min="5"
                  max="180"
                  value={newQuestion.timeLimit}
                  onChange={(e) => setNewQuestion({ ...newQuestion, timeLimit: parseInt(e.target.value) })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Points
                </label>
                <Input
                  type="number"
                  min="1"
                  max="50"
                  value={newQuestion.points}
                  onChange={(e) => setNewQuestion({ ...newQuestion, points: parseInt(e.target.value) })}
                />
              </div>
            </div>

            <label className="flex items-center space-x-3">
              <Input
                type="checkbox"
                checked={newQuestion.allowFileUpload}
                onChange={(e) => setNewQuestion({ ...newQuestion, allowFileUpload: e.target.checked })}
              />
              <span className="text-sm text-text-primary">Allow file upload for this question</span>
            </label>

            <div className="flex items-center space-x-3">
              <Button
                onClick={handleAddQuestion}
                iconName="Plus"
                iconSize={16}
              >
                Add Question
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowQuestionForm(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Question Bank */}
      <div>
        <h4 className="font-medium text-text-primary mb-3">
          Question Bank ({configuration.questions.length} questions)
        </h4>
        
        {configuration.questions.length === 0 ? (
          <div className="text-center py-8 text-text-secondary">
            <Icon name="FileText" size={48} className="mx-auto mb-4 opacity-50" />
            <p>No questions added yet</p>
            <p className="text-sm">Click "Add Question" to get started</p>
          </div>
        ) : (
          <div className="space-y-4">
            {configuration.questions.map((question, index) => (
              <div key={question.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h5 className="font-medium text-text-primary mb-1">
                      {index + 1}. {question.question}
                    </h5>
                    {question.description && (
                      <p className="text-sm text-text-secondary mb-2">{question.description}</p>
                    )}
                    <div className="flex items-center space-x-4 text-sm text-text-secondary">
                      <span className="flex items-center space-x-1">
                        <Icon name="Clock" size={14} />
                        <span>{question.timeLimit} min</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="Type" size={14} />
                        <span>{question.wordLimit} words</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="Award" size={14} />
                        <span>{question.points} points</span>
                      </span>
                      {question.allowFileUpload && (
                        <span className="flex items-center space-x-1">
                          <Icon name="Paperclip" size={14} />
                          <span>File upload</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveQuestion(question.id)}
                    iconName="Trash2"
                    iconSize={16}
                    className="text-error hover:text-error-700"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rubric Builder */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-text-primary">Evaluation Rubric</h4>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCriterionForm(!showCriterionForm)}
            iconName="Plus"
            iconSize={16}
          >
            Add Criterion
          </Button>
        </div>

        {/* Add Criterion Form */}
        {showCriterionForm && (
          <div className="border border-border rounded-lg p-4 mb-4">
            <h5 className="font-medium text-text-primary mb-3">Add Evaluation Criterion</h5>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Criterion Name
                </label>
                <Input
                  type="text"
                  value={newCriterion.name}
                  onChange={(e) => setNewCriterion({ ...newCriterion, name: e.target.value })}
                  placeholder="e.g., Content Quality, Organization, Grammar"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Description
                </label>
                <textarea
                  value={newCriterion.description}
                  onChange={(e) => setNewCriterion({ ...newCriterion, description: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  rows="2"
                  placeholder="What should be evaluated under this criterion?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Performance Levels
                </label>
                <div className="space-y-2">
                  {newCriterion.levels.map((level, levelIndex) => (
                    <div key={levelIndex} className="grid grid-cols-1 md:grid-cols-3 gap-2 p-2 bg-secondary-50 rounded">
                      <Input
                        type="text"
                        value={level.name}
                        onChange={(e) => handleCriterionLevelChange(levelIndex, 'name', e.target.value)}
                        placeholder="Level name"
                      />
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        value={level.points}
                        onChange={(e) => handleCriterionLevelChange(levelIndex, 'points', parseInt(e.target.value))}
                        placeholder="Points"
                      />
                      <Input
                        type="text"
                        value={level.description}
                        onChange={(e) => handleCriterionLevelChange(levelIndex, 'description', e.target.value)}
                        placeholder="Description"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Button
                  onClick={handleAddCriterion}
                  iconName="Plus"
                  iconSize={16}
                >
                  Add Criterion
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCriterionForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Criteria List */}
        <div className="space-y-3">
          {configuration.rubric.criteria.map((criterion) => (
            <div key={criterion.id} className="border border-border rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h5 className="font-medium text-text-primary">{criterion.name}</h5>
                  <p className="text-sm text-text-secondary">{criterion.description}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveCriterion(criterion.id)}
                  iconName="Trash2"
                  iconSize={16}
                  className="text-error hover:text-error-700"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                {criterion.levels.map((level, levelIndex) => (
                  <div key={levelIndex} className="p-2 bg-secondary-50 rounded text-sm">
                    <div className="font-medium">{level.name} ({level.points} pts)</div>
                    <div className="text-text-secondary text-xs">{level.description}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Evaluation Guidelines */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-text-primary">Evaluation Guidelines</h4>
          <Button
            variant="outline"
            size="sm"
            onClick={addEvaluationGuideline}
            iconName="Plus"
            iconSize={16}
          >
            Add Guideline
          </Button>
        </div>

        <div className="space-y-2">
          {configuration.evaluationGuidelines.map((guideline, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Input
                type="text"
                value={guideline}
                onChange={(e) => updateEvaluationGuideline(index, e.target.value)}
                placeholder="Enter evaluation guideline..."
                className="flex-1"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeEvaluationGuideline(index)}
                iconName="Trash2"
                iconSize={16}
                className="text-error hover:text-error-700"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OpenEndedConfiguration;