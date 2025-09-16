import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuestionNavigationTabs = ({ 
  questions, 
  currentQuestion, 
  onQuestionSelect,
  evaluationStatus 
}) => {
  const mockQuestions = [
    {
      id: 'q1',
      number: 1,
      title: 'Analyse de situation d\'urgence',
      type: 'open',
      maxPoints: 20,
      timeLimit: 30,
      description: 'Vous êtes Lieutenant de Police et devez gérer une situation d\'urgence...'
    },
    {
      id: 'q2', 
      number: 2,
      title: 'Procédures réglementaires',
      type: 'open',
      maxPoints: 15,
      timeLimit: 20,
      description: 'Décrivez les procédures à suivre lors d\'un contrôle d\'identité...'
    },
    {
      id: 'q3',
      number: 3,
      title: 'Gestion d\'équipe',
      type: 'open', 
      maxPoints: 25,
      timeLimit: 45,
      description: 'Comment organiseriez-vous une équipe de patrouille...'
    },
    {
      id: 'q4',
      number: 4,
      title: 'Éthique professionnelle',
      type: 'open',
      maxPoints: 20,
      timeLimit: 25,
      description: 'Analysez ce dilemme éthique et proposez une solution...'
    },
    {
      id: 'q5',
      number: 5,
      title: 'Communication et rapport',
      type: 'open',
      maxPoints: 20,
      timeLimit: 30,
      description: 'Rédigez un rapport de synthèse sur l\'incident suivant...'
    }
  ];

  const getQuestionStatus = (questionId) => {
    return evaluationStatus[questionId] || 'pending';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success bg-success-50 border-success-200';
      case 'in-progress':
        return 'text-warning bg-warning-50 border-warning-200';
      case 'flagged':
        return 'text-error bg-error-50 border-error-200';
      default:
        return 'text-text-secondary bg-secondary-50 border-secondary-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'in-progress':
        return 'Clock';
      case 'flagged':
        return 'Flag';
      default:
        return 'Circle';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'open':
        return 'FileText';
      case 'mcq':
        return 'CheckSquare';
      case 'file':
        return 'Upload';
      default:
        return 'HelpCircle';
    }
  };

  return (
    <div className="bg-surface border-b border-border">
      <div className="px-6 py-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-text-primary">Questions à évaluer</h3>
          <div className="flex items-center space-x-2 text-xs text-text-secondary">
            <span>Total : {mockQuestions.reduce((sum, q) => sum + q.maxPoints, 0)} points</span>
            <span>•</span>
            <span>Durée : {mockQuestions.reduce((sum, q) => sum + q.timeLimit, 0)} min</span>
          </div>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden md:flex items-center space-x-2 overflow-x-auto pb-2">
          {mockQuestions.map((question) => {
            const status = getQuestionStatus(question.id);
            const isActive = currentQuestion?.id === question.id;

            return (
              <button
                key={question.id}
                onClick={() => onQuestionSelect(question)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg border transition-all duration-200 hover:shadow-md flex-shrink-0 ${
                  isActive
                    ? 'bg-primary text-primary-foreground border-primary shadow-md'
                    : `${getStatusColor(status)} hover:bg-opacity-80`
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={getStatusIcon(status)} 
                    size={16} 
                    className={isActive ? 'text-primary-foreground' : ''} 
                  />
                  <Icon 
                    name={getTypeIcon(question.type)} 
                    size={16} 
                    className={isActive ? 'text-primary-foreground' : ''} 
                  />
                </div>
                <div className="text-left">
                  <div className="font-medium text-sm">
                    Question {question.number}
                  </div>
                  <div className="text-xs opacity-75">
                    {question.maxPoints} pts • {question.timeLimit} min
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile Dropdown */}
        <div className="md:hidden">
          <select
            value={currentQuestion?.id || ''}
            onChange={(e) => {
              const question = mockQuestions.find(q => q.id === e.target.value);
              if (question) onQuestionSelect(question);
            }}
            className="w-full p-3 border border-border rounded-lg bg-surface text-text-primary focus:border-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <option value="">Sélectionnez une question...</option>
            {mockQuestions.map((question) => (
              <option key={question.id} value={question.id}>
                Question {question.number} - {question.title} ({question.maxPoints} pts)
              </option>
            ))}
          </select>
        </div>

        {/* Question Details */}
        {currentQuestion && (
          <div className="mt-4 p-4 bg-secondary-50 rounded-lg border border-border">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name={getTypeIcon(currentQuestion.type)} size={16} className="text-text-secondary" />
                  <h4 className="font-medium text-text-primary">{currentQuestion.title}</h4>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(getQuestionStatus(currentQuestion.id))}`}>
                    <Icon name={getStatusIcon(getQuestionStatus(currentQuestion.id))} size={12} className="inline mr-1" />
                    {getQuestionStatus(currentQuestion.id) === 'completed' ? 'Évaluée' : 
                     getQuestionStatus(currentQuestion.id) === 'in-progress' ? 'En cours' :
                     getQuestionStatus(currentQuestion.id) === 'flagged' ? 'Signalée' : 'En attente'}
                  </div>
                </div>
                <p className="text-sm text-text-secondary mb-3">{currentQuestion.description}</p>
                <div className="flex items-center space-x-4 text-xs text-text-muted">
                  <span>Points maximum : {currentQuestion.maxPoints}</span>
                  <span>Temps alloué : {currentQuestion.timeLimit} minutes</span>
                  <span>Type : Question ouverte</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 ml-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onQuestionSelect(mockQuestions[Math.max(0, currentQuestion.number - 2)])}
                  disabled={currentQuestion.number === 1}
                  iconName="ChevronLeft"
                >
                  Précédente
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onQuestionSelect(mockQuestions[Math.min(mockQuestions.length - 1, currentQuestion.number)])}
                  disabled={currentQuestion.number === mockQuestions.length}
                  iconName="ChevronRight"
                  iconPosition="right"
                >
                  Suivante
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionNavigationTabs;