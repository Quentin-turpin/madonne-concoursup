import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CompetitionCard = ({ competition, onPreview, onSave, isSaved }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'bg-success-100 text-success-700';
      case 'intermediate': return 'bg-warning-100 text-warning-700';
      case 'advanced': return 'bg-error-100 text-error-700';
      default: return 'bg-secondary-100 text-secondary-700';
    }
  };

  const getDifficultyLabel = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'Débutant';
      case 'intermediate': return 'Intermédiaire';
      case 'advanced': return 'Avancé';
      default: return difficulty;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-success-100 text-success-700';
      case 'closed': return 'bg-error-100 text-error-700';
      case 'coming_soon': return 'bg-accent-100 text-accent-700';
      default: return 'bg-secondary-100 text-secondary-700';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'open': return 'Ouvert';
      case 'closed': return 'Fermé';
      case 'coming_soon': return 'Bientôt';
      default: return status;
    }
  };

  const formatDeadline = (deadline) => {
    const date = new Date(deadline);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Expiré';
    if (diffDays === 0) return 'Aujourd\'hui';
    if (diffDays === 1) return 'Demain';
    if (diffDays < 7) return `${diffDays} jours`;
    return date.toLocaleDateString('fr-FR');
  };

  return (
    <div className="bg-surface rounded-lg border border-border shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <Icon name="Trophy" size={20} color="var(--primary)" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary line-clamp-1">
                {competition.title}
              </h3>
              <p className="text-sm text-text-secondary">{competition.organizer}</p>
            </div>
          </div>
          <button
            onClick={() => onSave(competition.id)}
            className={`p-2 rounded-full transition-colors ${
              isSaved 
                ? 'bg-primary-100 text-primary' :'bg-secondary-100 text-text-secondary hover:bg-primary-100 hover:text-primary'
            }`}
          >
            <Icon name={isSaved ? "Heart" : "Heart"} size={16} />
          </button>
        </div>

        {/* Description */}
        <p className="text-text-secondary text-sm mb-4 line-clamp-2">
          {competition.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(competition.difficulty)}`}>
            {getDifficultyLabel(competition.difficulty)}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(competition.status)}`}>
            {getStatusLabel(competition.status)}
          </span>
          {competition.tags?.map((tag, index) => (
            <span key={index} className="px-2 py-1 bg-accent-100 text-accent-700 rounded-full text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-text-primary">{competition.participantCount}</div>
            <div className="text-xs text-text-secondary">Participants</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-text-primary">{competition.duration}</div>
            <div className="text-xs text-text-secondary">Durée</div>
          </div>
        </div>

        {/* Rating */}
        {competition.rating && (
          <div className="flex items-center justify-center mb-4">
            <div className="flex items-center space-x-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon
                  key={i}
                  name="Star"
                  size={14}
                  color={i < Math.floor(competition.rating) ? "var(--warning)" : "var(--text-muted)"}
                />
              ))}
              <span className="text-sm text-text-secondary ml-1">
                {competition.rating}
              </span>
            </div>
          </div>
        )}

        {/* Deadline */}
        <div className="text-center mb-4">
          <p className="text-xs text-text-secondary mb-1">Date limite d'inscription</p>
          <p className={`text-sm font-medium ${
            competition.status === 'closed' ? 'text-error' : 'text-text-primary'
          }`}>
            {formatDeadline(competition.registrationDeadline)}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 pb-6 space-y-2">
        <Button
          variant="primary"
          size="sm"
          fullWidth
          onClick={() => onPreview(competition)}
          disabled={competition.status === 'closed'}
        >
          {competition.status === 'closed' ? 'Inscriptions fermées' : 'Voir les détails'}
        </Button>
        <Button
          variant="outline"
          size="sm"
          fullWidth
          onClick={() => onPreview(competition)}
        >
          Aperçu rapide
        </Button>
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 bg-primary bg-opacity-0 group-hover:bg-opacity-5 transition-all duration-200 pointer-events-none" />
    </div>
  );
};

export default CompetitionCard;