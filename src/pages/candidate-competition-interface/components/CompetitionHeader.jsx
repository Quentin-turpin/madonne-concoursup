import React from 'react';
import Icon from '../../../components/AppIcon';

const CompetitionHeader = ({ 
  competitionTitle, 
  candidateName, 
  timeRemaining, 
  isConnected = true 
}) => {
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeColor = () => {
    if (timeRemaining <= 300) return 'text-error'; // 5 minutes
    if (timeRemaining <= 900) return 'text-warning'; // 15 minutes
    return 'text-text-primary';
  };

  return (
    <header className="bg-surface border-b border-border shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Competition Info */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Trophy" size={20} color="white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-heading font-semibold text-text-primary truncate max-w-xs lg:max-w-md">
                  {competitionTitle}
                </h1>
                <p className="text-sm text-text-secondary">
                  Candidat: {candidateName}
                </p>
              </div>
            </div>
          </div>

          {/* Timer and Status */}
          <div className="flex items-center space-x-4">
            {/* Connection Status */}
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-success' : 'bg-error'}`} />
              <span className="text-xs text-text-secondary hidden sm:inline">
                {isConnected ? 'Connecté' : 'Déconnecté'}
              </span>
            </div>

            {/* Timer */}
            <div className="flex items-center space-x-2 bg-secondary-50 px-3 py-2 rounded-lg">
              <Icon name="Clock" size={16} className="text-text-secondary" />
              <span className={`font-mono text-sm font-medium ${getTimeColor()}`}>
                {formatTime(timeRemaining)}
              </span>
            </div>

            {/* Mobile Menu */}
            <div className="sm:hidden">
              <Icon name="Menu" size={20} className="text-text-secondary" />
            </div>
          </div>
        </div>

        {/* Mobile Competition Title */}
        <div className="sm:hidden pb-3">
          <h1 className="text-base font-heading font-semibold text-text-primary truncate">
            {competitionTitle}
          </h1>
          <p className="text-sm text-text-secondary">
            Candidat: {candidateName}
          </p>
        </div>
      </div>
    </header>
  );
};

export default CompetitionHeader;