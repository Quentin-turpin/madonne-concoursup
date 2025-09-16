import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PreviewModal = ({ competition, onClose, onRegister }) => {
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

  const formatDeadline = (deadline) => {
    return new Date(deadline).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-surface border-b border-border p-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Icon name="Trophy" size={24} color="var(--primary)" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text-primary">{competition.title}</h2>
              <p className="text-text-secondary">{competition.organizer}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary-50 rounded-full transition-colors"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div>
              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-text-primary mb-3">Description</h3>
                <p className="text-text-secondary leading-relaxed">{competition.description}</p>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-text-primary mb-3">Modules d'évaluation</h3>
                <div className="space-y-2">
                  {competition.features?.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Icon name="CheckCircle" size={16} color="var(--success)" />
                      <span className="text-text-primary">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Requirements */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-text-primary mb-3">Prérequis</h3>
                <div className="space-y-2">
                  {competition.requirements?.map((requirement, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Icon name="AlertCircle" size={16} color="var(--warning)" />
                      <span className="text-text-primary">{requirement}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonials */}
              {competition.testimonials?.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-text-primary mb-3">Témoignages</h3>
                  <div className="space-y-3">
                    {competition.testimonials.map((testimonial, index) => (
                      <div key={index} className="bg-secondary-50 p-4 rounded-lg">
                        <p className="text-text-secondary italic mb-2">"{testimonial.comment}"</p>
                        <p className="text-text-primary font-medium text-sm">- {testimonial.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column */}
            <div>
              {/* Stats Card */}
              <div className="bg-secondary-50 p-6 rounded-lg mb-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Informations</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Niveau de difficulté</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(competition.difficulty)}`}>
                      {getDifficultyLabel(competition.difficulty)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Durée</span>
                    <span className="text-text-primary font-medium">{competition.duration}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Participants</span>
                    <span className="text-text-primary font-medium">{competition.participantCount}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Date limite</span>
                    <span className="text-text-primary font-medium">
                      {formatDeadline(competition.registrationDeadline)}
                    </span>
                  </div>
                  
                  {competition.rating && (
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Note</span>
                      <div className="flex items-center space-x-1">
                        <Icon name="Star" size={16} color="var(--warning)" />
                        <span className="text-text-primary font-medium">{competition.rating}/5</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Process Overview */}
              <div className="bg-primary-50 p-6 rounded-lg mb-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Processus d'inscription</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">1</div>
                    <span className="text-text-primary">Inscription en ligne</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">2</div>
                    <span className="text-text-primary">Validation des documents</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">3</div>
                    <span className="text-text-primary">Accès aux modules</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">4</div>
                    <span className="text-text-primary">Évaluation et résultats</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-text-primary mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {competition.tags?.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-surface border-t border-border p-6 flex justify-between items-center">
          <div className="text-text-secondary">
            <p className="text-sm">
              Inscriptions {competition.status === 'open' ? 'ouvertes' : 'fermées'} 
              jusqu'au {formatDeadline(competition.registrationDeadline)}
            </p>
          </div>
          <div className="flex space-x-3">
            <Button
              variant="outline"
              size="md"
              onClick={onClose}
            >
              Fermer
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => onRegister(competition.id)}
              disabled={competition.status === 'closed'}
            >
              {competition.status === 'closed' ? 'Inscriptions fermées' : 'S\'inscrire'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;