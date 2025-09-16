import React from 'react';
import Icon from '../../../components/AppIcon';

const ResultsSummaryCard = ({ competition, className = '' }) => {
  // Mock data for demonstration
  const mockResults = {
    overall_score: competition?.final_score || 85,
    ranking_position: 12,
    total_candidates: 45,
    completion_status: 'completed',
    modules_completed: 3,
    total_modules: 3,
    time_spent: '2h 15min',
    pass_threshold: 70,
    achievement_level: 'Excellent'
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-primary';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  const getScoreBackground = (score) => {
    if (score >= 90) return 'bg-success';
    if (score >= 80) return 'bg-primary';
    if (score >= 70) return 'bg-warning';
    return 'bg-error';
  };

  const getAchievementIcon = (level) => {
    switch (level) {
      case 'Excellent':
        return 'Trophy';
      case 'Très Bien':
        return 'Award';
      case 'Bien':
        return 'Star';
      default:
        return 'CheckCircle';
    }
  };

  const progressPercentage = (mockResults.modules_completed / mockResults.total_modules) * 100;

  return (
    <div className={`bg-surface rounded-lg border border-border p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-heading font-bold text-text-primary">
            {competition?.competition?.title || 'Concours RP - Gendarmerie'}
          </h2>
          <p className="text-text-secondary">
            Terminé le {new Date(competition?.completed_at || Date.now()).toLocaleDateString()}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Icon 
            name={getAchievementIcon(mockResults.achievement_level)} 
            size={24} 
            className="text-primary" 
          />
          <span className="text-sm font-medium text-text-secondary">
            {mockResults.achievement_level}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Overall Score */}
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-3">
            <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#E2E8F0"
                strokeWidth="10"
                fill="none"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="10"
                fill="none"
                strokeDasharray={`${mockResults.overall_score * 2.51} 251`}
                className={getScoreColor(mockResults.overall_score)}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={`text-xl font-bold ${getScoreColor(mockResults.overall_score)}`}>
                {mockResults.overall_score}%
              </span>
            </div>
          </div>
          <div className="text-sm text-text-secondary">Score Global</div>
        </div>

        {/* Ranking */}
        <div className="text-center">
          <div className="text-3xl font-bold text-text-primary mb-2">
            #{mockResults.ranking_position}
          </div>
          <div className="text-sm text-text-secondary">
            sur {mockResults.total_candidates} candidats
          </div>
          <div className="text-xs text-text-muted mt-1">
            Classement
          </div>
        </div>

        {/* Completion Status */}
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-3 bg-success-50 rounded-full flex items-center justify-center">
            <Icon name="CheckCircle" size={32} className="text-success" />
          </div>
          <div className="text-sm text-text-secondary">
            {mockResults.completion_status === 'completed' ? 'Terminé' : 'En cours'}
          </div>
        </div>

        {/* Time Spent */}
        <div className="text-center">
          <div className="text-3xl font-bold text-text-primary mb-2">
            {mockResults.time_spent}
          </div>
          <div className="text-sm text-text-secondary">
            Temps passé
          </div>
          <div className="text-xs text-text-muted mt-1">
            Durée totale
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-primary">
            Progression des modules
          </span>
          <span className="text-sm text-text-secondary">
            {mockResults.modules_completed}/{mockResults.total_modules}
          </span>
        </div>
        <div className="w-full bg-secondary-100 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Pass/Fail Indicator */}
      <div className="mt-4 flex items-center justify-center">
        <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
          mockResults.overall_score >= mockResults.pass_threshold
            ? 'bg-success-50 text-success' :'bg-error-50 text-error'
        }`}>
          <Icon
            name={mockResults.overall_score >= mockResults.pass_threshold ? 'CheckCircle' : 'XCircle'}
            size={16}
          />
          <span className="text-sm font-medium">
            {mockResults.overall_score >= mockResults.pass_threshold
              ? `Admis (seuil: ${mockResults.pass_threshold}%)`
              : `Non admis (seuil: ${mockResults.pass_threshold}%)`
            }
          </span>
        </div>
      </div>
    </div>
  );
};

export default ResultsSummaryCard;