import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CompetitionHeader = ({ competition }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getTimeRemaining = (endDate) => {
    const now = new Date();
    const end = new Date(endDate);
    const diff = end - now;
    
    if (diff <= 0) return { expired: true };
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    return { days, hours, minutes, expired: false };
  };

  const timeRemaining = getTimeRemaining(competition.registrationDeadline);

  return (
    <div className="bg-gradient-to-r from-primary to-primary-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0">
          {/* Competition Info */}
          <div className="flex-1">
            <div className="flex items-center space-x-4 mb-4">
              {competition.logo && (
                <div className="w-16 h-16 bg-white rounded-lg p-2 flex-shrink-0">
                  <Image
                    src={competition.logo}
                    alt={`Logo ${competition.title}`}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
              <div>
                <h1 className="text-2xl lg:text-3xl font-heading font-bold text-white">
                  {competition.title}
                </h1>
                <p className="text-primary-100 text-sm lg:text-base">
                  Organisé par {competition.agency}
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} color="white" />
                <span>Début: {formatDate(competition.startDate)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} color="white" />
                <span>Fin: {formatDate(competition.endDate)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} color="white" />
                <span>{competition.participantCount} participants</span>
              </div>
            </div>
          </div>

          {/* Countdown Timer */}
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4 lg:p-6">
            <h3 className="text-sm font-medium text-primary-100 mb-2 text-center">
              Temps restant pour s'inscrire
            </h3>
            {timeRemaining.expired ? (
              <div className="text-center">
                <div className="text-2xl font-bold text-error">Expiré</div>
                <div className="text-sm text-primary-100">Inscriptions fermées</div>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{timeRemaining.days}</div>
                  <div className="text-xs text-primary-100">Jours</div>
                </div>
                <div className="text-2xl font-bold">:</div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{timeRemaining.hours}</div>
                  <div className="text-xs text-primary-100">Heures</div>
                </div>
                <div className="text-2xl font-bold">:</div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{timeRemaining.minutes}</div>
                  <div className="text-xs text-primary-100">Minutes</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitionHeader;