import React, { useState } from 'react';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Icon from 'components/AppIcon';

const QCMConfiguration = ({ configuration, onChange }) => {
  const [newQuestion, setNewQuestion] = useState({
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    difficulty: 'medium',
    points: 1,
    explanation: ''
  });
  const [showQuestionForm, setShowQuestionForm] = useState(false);

  const handleAddQuestion = () => {
    if (newQuestion.question.trim() && newQuestion.options.every(opt => opt.trim())) {
      onChange('questions', [...configuration.questions, { ...newQuestion, id: Date.now() }]);
      setNewQuestion({
        question: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
        difficulty: 'medium',
        points: 1,
        explanation: ''
      });
      setShowQuestionForm(false);
    }
  };

  const handleRemoveQuestion = (questionId) => {
    onChange('questions', configuration.questions.filter(q => q.id !== questionId));
  };

  const handleQuestionChange = (questionId, field, value) => {
    onChange('questions', configuration.questions.map(q => 
      q.id === questionId ? { ...q, [field]: value } : q
    ));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...newQuestion.options];
    newOptions[index] = value;
    setNewQuestion({ ...newQuestion, options: newOptions });
  };

  const difficultyColors = {
    easy: 'text-success bg-success-50',
    medium: 'text-warning bg-warning-50',
    hard: 'text-error bg-error-50'
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-text-primary">QCM Configuration</h3>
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
            Time Limit (minutes)
          </label>
          <Input
            type="number"
            min="1"
            max="180"
            value={configuration.timeLimit}
            onChange={(e) => onChange('timeLimit', parseInt(e.target.value))}
            placeholder="60"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Passing Score (%)
          </label>
          <Input
            type="number"
            min="0"
            max="100"
            value={configuration.passingScore}
            onChange={(e) => onChange('passingScore', parseInt(e.target.value))}
            placeholder="70"
          />
        </div>
      </div>

      {/* Question Behavior */}
      <div className="bg-secondary-50 rounded-lg p-4">
        <h4 className="font-medium text-text-primary mb-3">Question Behavior</h4>
        <div className="space-y-3">
          <label className="flex items-center space-x-3">
            <Input
              type="checkbox"
              checked={configuration.randomizeQuestions}
              onChange={(e) => onChange('randomizeQuestions', e.target.checked)}
            />
            <span className="text-sm text-text-primary">Randomize question order</span>
          </label>
          <label className="flex items-center space-x-3">
            <Input
              type="checkbox"
              checked={configuration.randomizeOptions}
              onChange={(e) => onChange('randomizeOptions', e.target.checked)}
            />
            <span className="text-sm text-text-primary">Randomize answer options</span>
          </label>
          <label className="flex items-center space-x-3">
            <Input
              type="checkbox"
              checked={configuration.allowReview}
              onChange={(e) => onChange('allowReview', e.target.checked)}
            />
            <span className="text-sm text-text-primary">Allow answer review</span>
          </label>
          <label className="flex items-center space-x-3">
            <Input
              type="checkbox"
              checked={configuration.showResults}
              onChange={(e) => onChange('showResults', e.target.checked)}
            />
            <span className="text-sm text-text-primary">Show results immediately</span>
          </label>
        </div>
      </div>

      {/* Difficulty Weights */}
      <div className="bg-secondary-50 rounded-lg p-4">
        <h4 className="font-medium text-text-primary mb-3">Difficulty Weights</h4>
        <div className="grid grid-cols-3 gap-4">
          {Object.entries(configuration.difficultyWeights).map(([difficulty, weight]) => (
            <div key={difficulty}>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </label>
              <Input
                type="number"
                min="0.1"
                max="10"
                step="0.1"
                value={weight}
                onChange={(e) => onChange('difficultyWeights', {
                  ...configuration.difficultyWeights,
                  [difficulty]: parseFloat(e.target.value)
                })}
              />
            </div>
          ))}
        </div>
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
                Answer Options
              </label>
              <div className="space-y-2">
                {newQuestion.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Input
                      type="radio"
                      name="correctAnswer"
                      checked={newQuestion.correctAnswer === index}
                      onChange={() => setNewQuestion({ ...newQuestion, correctAnswer: index })}
                    />
                    <Input
                      type="text"
                      value={option}
                      onChange={(e) => handleOptionChange(index, e.target.value)}
                      placeholder={`Option ${index + 1}`}
                      className="flex-1"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Difficulty
                </label>
                <select
                  value={newQuestion.difficulty}
                  onChange={(e) => setNewQuestion({ ...newQuestion, difficulty: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Points
                </label>
                <Input
                  type="number"
                  min="1"
                  max="10"
                  value={newQuestion.points}
                  onChange={(e) => setNewQuestion({ ...newQuestion, points: parseInt(e.target.value) })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Explanation (Optional)
              </label>
              <textarea
                value={newQuestion.explanation}
                onChange={(e) => setNewQuestion({ ...newQuestion, explanation: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                rows="2"
                placeholder="Explanation for the correct answer..."
              />
            </div>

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
            <Icon name="HelpCircle" size={48} className="mx-auto mb-4 opacity-50" />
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
                    <div className="flex items-center space-x-4 text-sm text-text-secondary">
                      <span className={`px-2 py-1 rounded-full text-xs ${difficultyColors[question.difficulty]}`}>
                        {question.difficulty}
                      </span>
                      <span>{question.points} points</span>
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
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-4">
                  {question.options.map((option, optIndex) => (
                    <div
                      key={optIndex}
                      className={`flex items-center space-x-2 p-2 rounded text-sm ${
                        optIndex === question.correctAnswer ? 'bg-success-50 text-success' : 'text-text-secondary'
                      }`}
                    >
                      <Icon 
                        name={optIndex === question.correctAnswer ? 'CheckCircle' : 'Circle'} 
                        size={16} 
                      />
                      <span>{option}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default QCMConfiguration;