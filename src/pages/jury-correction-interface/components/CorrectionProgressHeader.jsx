import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CorrectionProgressHeader = ({ 
  totalCandidates, 
  correctedCandidates, 
  currentCandidate,
  onExportResults,
  onBulkActions 
}) => {
  const [timeSpent, setTimeSpent] = useState(0);
  const [averageTime, setAverageTime] = useState(0);

  useEffect(() => {
    // Simulate time tracking
    const timer = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Calculate average time per correction
    if (correctedCandidates > 0) {
      setAverageTime(Math.floor(timeSpent / correctedCandidates));
    }
  }, [timeSpent, correctedCandidates]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m ${secs}s`;
  };

  const calculateProgress = () => {
    return totalCandidates > 0 ? (correctedCandidates / totalCandidates) * 100 : 0;
  };

  const estimatedTimeRemaining = () => {
    if (averageTime === 0 || correctedCandidates === 0) return 0;
    const remainingCandidates = totalCandidates - correctedCandidates;
    return remainingCandidates * averageTime;
  };

  const mockStats = {
    averageScore: 78.5,
    highestScore: 95,
    lowestScore: 42,
    flaggedResponses: 3
  };

  return (
    <div className="bg-surface border-b border-border shadow-sm">
      <div className="px-6 py-4">
        {/* Main Progress Section */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-6">
            <div>
              <h1 className="text-xl font-heading font-semibold text-text-primary">
                Interface de Correction
              </h1>
              <p className="text-sm text-text-secondary">
                Concours de Recrutement Police Nationale - Session Janvier 2024
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} className="text-text-secondary" />
                <span className="text-sm text-text-primary">
                  {correctedCandidates} / {totalCandidates} candidats corrigés
                </span>
              </div>
              
              <div className="w-48 h-2 bg-secondary-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300 ease-out"
                  style={{ width: `${calculateProgress()}%` }}
                />
              </div>
              
              <span className="text-sm font-medium text-text-primary">
                {Math.round(calculateProgress())}%
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" iconName="BarChart3">
              Statistiques
            </Button>
            <Button variant="outline" size="sm" iconName="Download" onClick={onExportResults}>
              Exporter
            </Button>
            <Button variant="primary" size="sm" iconName="Save">
              Sauvegarder tout
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-4">
          <div className="bg-primary-50 rounded-lg p-3 border border-primary-100">
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={16} className="text-primary" />
              <div>
                <p className="text-xs text-text-secondary">Temps passé</p>
                <p className="text-sm font-medium text-text-primary">{formatTime(timeSpent)}</p>
              </div>
            </div>
          </div>

          <div className="bg-success-50 rounded-lg p-3 border border-success-100">
            <div className="flex items-center space-x-2">
              <Icon name="Timer" size={16} className="text-success" />
              <div>
                <p className="text-xs text-text-secondary">Temps moyen</p>
                <p className="text-sm font-medium text-text-primary">{formatTime(averageTime)}</p>
              </div>
            </div>
          </div>

          <div className="bg-warning-50 rounded-lg p-3 border border-warning-100">
            <div className="flex items-center space-x-2">
              <Icon name="TrendingUp" size={16} className="text-warning" />
              <div>
                <p className="text-xs text-text-secondary">Score moyen</p>
                <p className="text-sm font-medium text-text-primary">{mockStats.averageScore}/100</p>
              </div>
            </div>
          </div>

          <div className="bg-accent-50 rounded-lg p-3 border border-accent-100">
            <div className="flex items-center space-x-2">
              <Icon name="Award" size={16} className="text-accent" />
              <div>
                <p className="text-xs text-text-secondary">Meilleur score</p>
                <p className="text-sm font-medium text-text-primary">{mockStats.highestScore}/100</p>
              </div>
            </div>
          </div>

          <div className="bg-error-50 rounded-lg p-3 border border-error-100">
            <div className="flex items-center space-x-2">
              <Icon name="TrendingDown" size={16} className="text-error" />
              <div>
                <p className="text-xs text-text-secondary">Score le plus bas</p>
                <p className="text-sm font-medium text-text-primary">{mockStats.lowestScore}/100</p>
              </div>
            </div>
          </div>

          <div className="bg-secondary-50 rounded-lg p-3 border border-secondary-200">
            <div className="flex items-center space-x-2">
              <Icon name="Flag" size={16} className="text-text-secondary" />
              <div>
                <p className="text-xs text-text-secondary">Signalements</p>
                <p className="text-sm font-medium text-text-primary">{mockStats.flaggedResponses}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Current Candidate Info */}
        {currentCandidate && (
          <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg border border-border">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-primary-foreground">
                  {currentCandidate.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">
                  Correction en cours : {currentCandidate.name}
                </p>
                <p className="text-xs text-text-secondary">
                  ID: {currentCandidate.id} • {currentCandidate.questionsAnswered}/{currentCandidate.totalQuestions} questions répondues
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {estimatedTimeRemaining() > 0 && (
                <div className="text-xs text-text-secondary">
                  Temps estimé restant : {formatTime(estimatedTimeRemaining())}
                </div>
              )}
              <Button variant="ghost" size="sm" iconName="MoreHorizontal">
                Actions
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CorrectionProgressHeader;