import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const CompetitionResultsSection = ({ competition, showDetailed = false }) => {
  const [expandedModule, setExpandedModule] = useState(null);

  // Mock detailed results data
  const mockModules = [
    {
      id: 'mod-001',
      title: 'Connaissances générales',
      type: 'qcm',
      score: 90,
      max_score: 100,
      time_spent: '25min',
      questions: [
        {
          id: 'q1',
          text: 'Quelle est la procédure standard lors d\'un contrôle routier ?',
          user_answer: 'Se présenter, expliquer le motif du contrôle, puis demander les documents',
          correct_answer: 'Se présenter, expliquer le motif du contrôle, puis demander les documents',
          is_correct: true,
          points: 5,
          max_points: 5,
          feedback: 'Excellente réponse ! Vous maîtrisez parfaitement la procédure.'
        },
        {
          id: 'q2',
          text: 'En cas de refus d\'obtempérer, quelle est la première action à entreprendre ?',
          user_answer: 'Tenter la désescalade verbale',
          correct_answer: 'Tenter la désescalade verbale',
          is_correct: true,
          points: 5,
          max_points: 5,
          feedback: 'Bonne approche privilégiant la communication.'
        }
      ]
    },
    {
      id: 'mod-002',
      title: 'Analyse de situation',
      type: 'open',
      score: 82,
      max_score: 100,
      time_spent: '40min',
      questions: [
        {
          id: 'q1',
          text: 'Analysez cette situation de conflit familial et proposez une intervention.',
          user_answer: 'Approche progressive avec écoute active et médiation...',
          points: 16,
          max_points: 20,
          feedback: 'Bonne analyse globale. Développez davantage les aspects légaux et les ressources mobilisables.',
          rubric_scores: [
            { criteria: 'Analyse de situation', score: 4, max_score: 5 },
            { criteria: 'Procédure d\'intervention', score: 4, max_score: 5 },
            { criteria: 'Gestion des risques', score: 3, max_score: 5 },
            { criteria: 'Communication', score: 5, max_score: 5 }
          ]
        }
      ]
    },
    {
      id: 'mod-003',
      title: 'Documents pratiques',
      type: 'file',
      score: 95,
      max_score: 100,
      time_spent: '10min',
      questions: [
        {
          id: 'q1',
          text: 'CV et documents justificatifs',
          status: 'submitted',
          files: ['cv_marie_dubois.pdf', 'diplome_droit.pdf'],
          points: 19,
          max_points: 20,
          feedback: 'Documents complets et bien formatés. Petite amélioration possible sur la présentation.'
        }
      ]
    }
  ];

  const toggleModuleExpansion = (moduleId) => {
    setExpandedModule(expandedModule === moduleId ? null : moduleId);
  };

  const getScoreColor = (score, maxScore) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 90) return 'text-success';
    if (percentage >= 80) return 'text-primary';
    if (percentage >= 70) return 'text-warning';
    return 'text-error';
  };

  const getScoreBackground = (score, maxScore) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 90) return 'bg-success-50';
    if (percentage >= 80) return 'bg-primary-50';
    if (percentage >= 70) return 'bg-warning-50';
    return 'bg-error-50';
  };

  const getModuleIcon = (type) => {
    switch (type) {
      case 'qcm':
        return 'CheckSquare';
      case 'open':
        return 'FileText';
      case 'file':
        return 'Upload';
      default:
        return 'HelpCircle';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">
          {showDetailed ? 'Résultats détaillés par module' : 'Résultats par module'}
        </h3>
        <span className="text-sm text-text-secondary">
          {mockModules.length} modules évalués
        </span>
      </div>

      {mockModules.map((module) => (
        <div key={module.id} className="bg-surface rounded-lg border border-border">
          <div
            className="p-4 cursor-pointer hover:bg-secondary-50 transition-colors duration-200"
            onClick={() => toggleModuleExpansion(module.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Icon name={getModuleIcon(module.type)} size={20} className="text-text-muted" />
                <div>
                  <h4 className="font-medium text-text-primary">{module.title}</h4>
                  <p className="text-sm text-text-secondary">
                    {module.type === 'qcm' ? 'Questions à choix multiples' : 
                     module.type === 'open'? 'Questions ouvertes' : 'Téléchargement de fichiers'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className={`text-lg font-bold ${getScoreColor(module.score, module.max_score)}`}>
                    {module.score}/{module.max_score}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {module.time_spent}
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  getScoreBackground(module.score, module.max_score)
                } ${getScoreColor(module.score, module.max_score)}`}>
                  {Math.round((module.score / module.max_score) * 100)}%
                </div>
                <Icon
                  name={expandedModule === module.id ? 'ChevronUp' : 'ChevronDown'}
                  size={16}
                  className="text-text-muted"
                />
              </div>
            </div>
          </div>

          {expandedModule === module.id && (
            <div className="border-t border-border p-4 bg-secondary-50">
              <div className="space-y-4">
                {module.questions?.map((question, index) => (
                  <div key={question.id} className="bg-surface rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h5 className="font-medium text-text-primary mb-2">
                          Question {index + 1}
                        </h5>
                        <p className="text-sm text-text-secondary mb-3">
                          {question.text}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`text-sm font-medium ${
                          question.is_correct ? 'text-success' : 'text-error'
                        }`}>
                          {question.points || 0}/{question.max_points || 0}
                        </span>
                        <Icon
                          name={question.is_correct ? 'CheckCircle' : 'XCircle'}
                          size={16}
                          className={question.is_correct ? 'text-success' : 'text-error'}
                        />
                      </div>
                    </div>

                    {/* QCM Question Details */}
                    {module.type === 'qcm' && question.user_answer && (
                      <div className="space-y-2">
                        <div className="bg-primary-50 p-3 rounded">
                          <p className="text-sm font-medium text-text-primary">Votre réponse :</p>
                          <p className="text-sm text-text-secondary">{question.user_answer}</p>
                        </div>
                        {question.user_answer !== question.correct_answer && (
                          <div className="bg-success-50 p-3 rounded">
                            <p className="text-sm font-medium text-text-primary">Réponse correcte :</p>
                            <p className="text-sm text-text-secondary">{question.correct_answer}</p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Open Question Details */}
                    {module.type === 'open' && question.rubric_scores && (
                      <div className="space-y-3">
                        <div className="bg-accent-50 p-3 rounded">
                          <p className="text-sm font-medium text-text-primary mb-2">Évaluation par critères :</p>
                          <div className="space-y-2">
                            {question.rubric_scores.map((rubric, idx) => (
                              <div key={idx} className="flex items-center justify-between">
                                <span className="text-sm text-text-secondary">{rubric.criteria}</span>
                                <span className="text-sm font-medium">{rubric.score}/{rubric.max_score}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* File Upload Details */}
                    {module.type === 'file' && question.files && (
                      <div className="bg-success-50 p-3 rounded">
                        <p className="text-sm font-medium text-text-primary mb-2">Fichiers soumis :</p>
                        <div className="space-y-1">
                          {question.files.map((file, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              <Icon name="File" size={14} />
                              <span className="text-sm text-text-secondary">{file}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Feedback */}
                    {question.feedback && (
                      <div className="mt-3 bg-info-50 p-3 rounded">
                        <p className="text-sm font-medium text-text-primary mb-1">
                          Commentaire du jury :
                        </p>
                        <p className="text-sm text-text-secondary">{question.feedback}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Performance Summary */}
      <div className="bg-accent-50 rounded-lg p-4">
        <h4 className="font-semibold text-text-primary mb-3">Résumé de performance</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-success">
              {mockModules.filter(m => (m.score / m.max_score) >= 0.9).length}
            </div>
            <div className="text-sm text-text-secondary">Modules excellents (≥90%)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              {mockModules.filter(m => (m.score / m.max_score) >= 0.8 && (m.score / m.max_score) < 0.9).length}
            </div>
            <div className="text-sm text-text-secondary">Modules très bien (80-89%)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">
              {mockModules.filter(m => (m.score / m.max_score) < 0.8).length}
            </div>
            <div className="text-sm text-text-secondary">Modules à améliorer (&lt;80%)</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitionResultsSection;