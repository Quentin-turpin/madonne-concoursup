import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import RegistrationModal from './RegistrationModal';

const RegistrationCard = ({ competition }) => {
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);

  const isRegistrationOpen = () => {
    const now = new Date();
    const deadline = new Date(competition.registrationDeadline);
    return now < deadline;
  };

  const getRegistrationStatus = () => {
    if (!isRegistrationOpen()) {
      return { status: 'closed', text: 'Inscriptions fermées', color: 'text-error' };
    }
    
    const spotsLeft = competition.maxParticipants - competition.participantCount;
    if (spotsLeft <= 0) {
      return { status: 'full', text: 'Complet', color: 'text-warning' };
    }
    
    return { status: 'open', text: 'Inscriptions ouvertes', color: 'text-success' };
  };

  const registrationStatus = getRegistrationStatus();
  const spotsLeft = Math.max(0, competition.maxParticipants - competition.participantCount);

  return (
    <>
      <div className="bg-surface rounded-lg border border-border shadow-lg p-6 sticky top-20">
        <div className="space-y-4">
          {/* Status */}
          <div className="text-center">
            <div className={`text-sm font-medium ${registrationStatus.color} mb-1`}>
              {registrationStatus.text}
            </div>
            <div className="text-2xl font-bold text-text-primary">
              {competition.participantCount}/{competition.maxParticipants}
            </div>
            <div className="text-sm text-text-secondary">
              participants inscrits
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-secondary-100 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{
                width: `${Math.min((competition.participantCount / competition.maxParticipants) * 100, 100)}%`
              }}
            />
          </div>

          {/* Spots Left */}
          {spotsLeft > 0 && (
            <div className="text-center">
              <div className="text-sm text-text-secondary">
                {spotsLeft} place{spotsLeft > 1 ? 's' : ''} restante{spotsLeft > 1 ? 's' : ''}
              </div>
            </div>
          )}

          {/* Key Info */}
          <div className="space-y-3 border-t border-border pt-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} className="text-text-muted" />
                <span className="text-text-secondary">Début</span>
              </div>
              <span className="font-medium text-text-primary">
                {new Date(competition.startDate).toLocaleDateString('fr-FR')}
              </span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-text-muted" />
                <span className="text-text-secondary">Durée</span>
              </div>
              <span className="font-medium text-text-primary">
                {competition.duration}
              </span>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Award" size={16} className="text-text-muted" />
                <span className="text-text-secondary">Récompense</span>
              </div>
              <span className="font-medium text-text-primary">
                {competition.reward}
              </span>
            </div>
          </div>

          {/* Registration Button */}
          <div className="pt-4">
            {registrationStatus.status === 'open' ? (
              <Button
                variant="primary"
                fullWidth
                onClick={() => setShowRegistrationModal(true)}
                iconName="UserPlus"
                iconPosition="left"
              >
                S'inscrire maintenant
              </Button>
            ) : (
              <Button
                variant="secondary"
                fullWidth
                disabled
                iconName={registrationStatus.status === 'closed' ? 'Lock' : 'Users'}
                iconPosition="left"
              >
                {registrationStatus.status === 'closed' ? 'Inscriptions fermées' : 'Complet'}
              </Button>
            )}
          </div>

          {/* Social Sharing */}
          <div className="border-t border-border pt-4">
            <div className="text-sm text-text-secondary mb-3 text-center">
              Partager ce concours
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                iconName="Share2"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: competition.title,
                      text: `Découvrez ce concours RP : ${competition.title}`,
                      url: window.location.href
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                  }
                }}
              >
                Partager
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="Copy"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                }}
              >
                Copier le lien
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Registration Modal */}
      <RegistrationModal
        isOpen={showRegistrationModal}
        onClose={() => setShowRegistrationModal(false)}
        competition={competition}
      />
    </>
  );
};

export default RegistrationCard;