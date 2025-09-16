import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const ScoringRubricPanel = ({ 
  currentQuestion, 
  selectedCandidate, 
  onScoreUpdate,
  onSaveEvaluation 
}) => {
  const [scores, setScores] = useState({});
  const [comments, setComments] = useState({
    private: '',
    public: ''
  });
  const [expandedCriteria, setExpandedCriteria] = useState({});

  if (!currentQuestion || !selectedCandidate) {
    return (
      <div className="h-full flex items-center justify-center bg-secondary-50">
        <div className="text-center">
          <Icon name="ClipboardList" size={48} className="text-text-muted mx-auto mb-4" />
          <p className="text-text-secondary">Sélectionnez une question pour voir la grille d'évaluation</p>
        </div>
      </div>
    );
  }

  const mockRubric = {
    totalPoints: 20,
    criteria: [
      {
        id: 'comprehension',
        title: 'Compréhension de la situation',
        description: 'Évalue la capacité du candidat à analyser et comprendre les enjeux de la situation présentée',
        maxPoints: 5,
        type: 'slider',
        examples: [
          { score: 5, description: 'Analyse complète et nuancée de tous les aspects' },
          { score: 3, description: 'Compréhension correcte des éléments principaux' },
          { score: 1, description: 'Compréhension partielle ou superficielle' }
        ]
      },
      {
        id: 'procedure',
        title: 'Respect des procédures',
        description: 'Vérifie si les actions proposées respectent les protocoles et réglementations en vigueur',
        maxPoints: 6,
        type: 'dropdown',
        options: [
          { value: 6, label: 'Parfaite maîtrise des procédures' },
          { value: 4, label: 'Bonne connaissance avec quelques imprécisions' },
          { value: 2, label: 'Connaissance de base suffisante' },
          { value: 0, label: 'Méconnaissance des procédures essentielles' }
        ]
      },
      {
        id: 'communication',
        title: 'Qualité de la communication',
        description: 'Évalue la clarté, la structure et la pertinence de la réponse écrite',
        maxPoints: 4,
        type: 'checkbox',
        items: [
          { id: 'clarity', label: 'Clarté de l\'expression', points: 1 },
          { id: 'structure', label: 'Structure logique', points: 1 },
          { id: 'vocabulary', label: 'Vocabulaire professionnel approprié', points: 1 },
          { id: 'synthesis', label: 'Capacité de synthèse', points: 1 }
        ]
      },
      {
        id: 'initiative',
        title: 'Prise d\'initiative et leadership',
        description: 'Mesure la capacité à prendre des décisions et à proposer des solutions innovantes',
        maxPoints: 5,
        type: 'slider',
        examples: [
          { score: 5, description: 'Leadership exemplaire avec solutions créatives' },
          { score: 3, description: 'Bonnes initiatives dans le cadre établi' },
          { score: 1, description: 'Initiatives limitées ou peu pertinentes' }
        ]
      }
    ]
  };

  const handleScoreChange = (criteriaId, value) => {
    const newScores = { ...scores, [criteriaId]: value };
    setScores(newScores);
    onScoreUpdate && onScoreUpdate(newScores);
  };

  const handleCommentChange = (type, value) => {
    setComments(prev => ({ ...prev, [type]: value }));
  };

  const toggleCriteriaExpansion = (criteriaId) => {
    setExpandedCriteria(prev => ({
      ...prev,
      [criteriaId]: !prev[criteriaId]
    }));
  };

  const calculateTotalScore = () => {
    return Object.values(scores).reduce((total, score) => {
      if (Array.isArray(score)) {
        return total + score.reduce((sum, val) => sum + val, 0);
      }
      return total + (score || 0);
    }, 0);
  };

  const renderCriteriaInput = (criteria) => {
    switch (criteria.type) {
      case 'slider':
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">0 points</span>
              <span className="text-sm font-medium text-text-primary">
                {scores[criteria.id] || 0} / {criteria.maxPoints}
              </span>
              <span className="text-sm text-text-secondary">{criteria.maxPoints} points</span>
            </div>
            <input
              type="range"
              min="0"
              max={criteria.maxPoints}
              value={scores[criteria.id] || 0}
              onChange={(e) => handleScoreChange(criteria.id, parseInt(e.target.value))}
              className="w-full h-2 bg-secondary-200 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
        );

      case 'dropdown':
        return (
          <select
            value={scores[criteria.id] || ''}
            onChange={(e) => handleScoreChange(criteria.id, parseInt(e.target.value))}
            className="w-full p-2 border border-border rounded-md bg-surface text-text-primary focus:border-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <option value="">Sélectionnez une note...</option>
            {criteria.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.value} pts - {option.label}
              </option>
            ))}
          </select>
        );

      case 'checkbox':
        return (
          <div className="space-y-2">
            {criteria.items.map((item) => (
              <label key={item.id} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={(scores[criteria.id] || []).includes(item.points)}
                  onChange={(e) => {
                    const currentScores = scores[criteria.id] || [];
                    const newScores = e.target.checked
                      ? [...currentScores, item.points]
                      : currentScores.filter(score => score !== item.points);
                    handleScoreChange(criteria.id, newScores);
                  }}
                  className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
                />
                <span className="text-sm text-text-primary">{item.label}</span>
                <span className="text-xs text-text-secondary">({item.points} pt)</span>
              </label>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="h-full flex flex-col bg-surface">
      {/* Header */}
      <div className="p-4 border-b border-border bg-primary-50">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-text-primary">Grille d'évaluation</h3>
            <p className="text-sm text-text-secondary">{currentQuestion.title}</p>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold text-primary">
              {calculateTotalScore()} / {mockRubric.totalPoints}
            </div>
            <div className="text-xs text-text-secondary">points</div>
          </div>
        </div>
      </div>

      {/* Scoring Criteria */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {mockRubric.criteria.map((criteria) => (
          <div key={criteria.id} className="border border-border rounded-lg bg-surface">
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-medium text-text-primary">{criteria.title}</h4>
                  <p className="text-sm text-text-secondary mt-1">{criteria.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-text-primary">
                    {criteria.maxPoints} pts
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleCriteriaExpansion(criteria.id)}
                    iconName={expandedCriteria[criteria.id] ? "ChevronUp" : "ChevronDown"}
                  />
                </div>
              </div>

              {renderCriteriaInput(criteria)}

              {/* Examples */}
              {expandedCriteria[criteria.id] && criteria.examples && (
                <div className="mt-4 p-3 bg-secondary-50 rounded-md">
                  <h5 className="text-sm font-medium text-text-primary mb-2">Exemples d'évaluation :</h5>
                  <div className="space-y-2">
                    {criteria.examples.map((example, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <span className="text-xs font-medium text-primary bg-primary-50 px-2 py-1 rounded">
                          {example.score} pts
                        </span>
                        <span className="text-xs text-text-secondary">{example.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Comments Section */}
      <div className="p-4 border-t border-border bg-secondary-50">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              <Icon name="MessageSquare" size={16} className="inline mr-2" />
              Commentaire pour le candidat
            </label>
            <textarea
              value={comments.public}
              onChange={(e) => handleCommentChange('public', e.target.value)}
              placeholder="Commentaire constructif visible par le candidat..."
              className="w-full h-20 p-3 border border-border rounded-md bg-surface text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary focus:ring-offset-2 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              <Icon name="Lock" size={16} className="inline mr-2" />
              Notes privées (jury uniquement)
            </label>
            <textarea
              value={comments.private}
              onChange={(e) => handleCommentChange('private', e.target.value)}
              placeholder="Notes internes pour le jury..."
              className="w-full h-16 p-3 border border-border rounded-md bg-surface text-text-primary placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary focus:ring-offset-2 resize-none"
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-4 border-t border-border bg-surface">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="RotateCcw">
              Réinitialiser
            </Button>
            <Button variant="ghost" size="sm" iconName="Save">
              Sauvegarder brouillon
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" iconName="Flag">
              Signaler
            </Button>
            <Button 
              variant="primary" 
              onClick={onSaveEvaluation}
              iconName="Check"
            >
              Valider l'évaluation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoringRubricPanel;