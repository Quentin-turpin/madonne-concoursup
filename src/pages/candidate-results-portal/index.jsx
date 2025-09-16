import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import competitionService from '../../utils/competitionService';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import ResultsSummaryCard from './components/ResultsSummaryCard';
import CompetitionResultsSection from './components/CompetitionResultsSection';
import PerformanceChart from './components/PerformanceChart';
import CertificateDownload from './components/CertificateDownload';
import FeedbackForm from './components/FeedbackForm';
import HistoricalResults from './components/HistoricalResults';
import SocialSharing from './components/SocialSharing';

const CandidateResultsPortal = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCompetition, setSelectedCompetition] = useState(null);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await competitionService.getUserCompetitions();
      if (response.success) {
        const completedResults = response.data?.filter(
          comp => comp.status === 'completed' || comp.completion_status === 'completed'
        ) || [];
        setResults(completedResults);
        if (completedResults.length > 0) {
          setSelectedCompetition(completedResults[0]);
        }
      } else {
        setError(response.error || 'Failed to load results');
      }
    } catch (err) {
      setError('An unexpected error occurred');
      console.error('Error loading results:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCompetitionSelect = (competition) => {
    setSelectedCompetition(competition);
    setActiveTab('overview');
  };

  const handleRetakeCompetition = () => {
    navigate('/public-competition-catalog');
  };

  const handleShareResults = (platform) => {
    console.log('Sharing results on:', platform);
    // Implementation for social sharing
  };

  const handleFeedbackSubmit = (feedback) => {
    console.log('Feedback submitted:', feedback);
    setShowFeedbackForm(false);
    // Implementation for feedback submission
  };

  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: 'Eye' },
    { id: 'detailed', label: 'Détails', icon: 'BarChart3' },
    { id: 'feedback', label: 'Commentaires', icon: 'MessageSquare' },
    { id: 'certificates', label: 'Certificats', icon: 'Award' },
    { id: 'history', label: 'Historique', icon: 'Clock' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
              <p className="text-text-secondary">Chargement de vos résultats...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <Icon name="AlertCircle" size={48} className="text-error mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-text-primary mb-2">
              Erreur de chargement
            </h2>
            <p className="text-text-secondary mb-6">{error}</p>
            <Button onClick={loadResults} iconName="RefreshCw">
              Réessayer
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!results || results.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <Icon name="FileText" size={48} className="text-text-muted mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-text-primary mb-2">
              Aucun résultat disponible
            </h2>
            <p className="text-text-secondary mb-6">
              Vous n'avez pas encore de résultats de concours. Participez à un concours pour voir vos résultats ici.
            </p>
            <Button onClick={handleRetakeCompetition} iconName="Search">
              Parcourir les concours
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/public-competition-catalog')}
                iconName="ArrowLeft"
                size="sm"
              />
              <div>
                <h1 className="text-xl font-heading font-bold text-text-primary">
                  Mes Résultats
                </h1>
                <p className="text-sm text-text-secondary">
                  Consultez vos performances et téléchargez vos certificats
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                onClick={() => setShowFeedbackForm(true)}
                iconName="MessageSquare"
                size="sm"
              >
                Donner un avis
              </Button>
              <Button
                onClick={handleRetakeCompetition}
                iconName="Plus"
                size="sm"
              >
                Nouveau concours
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Competition Selector Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-surface rounded-lg border border-border p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Mes Concours
              </h3>
              <div className="space-y-3">
                {results.map((competition) => (
                  <button
                    key={competition.id}
                    onClick={() => handleCompetitionSelect(competition)}
                    className={`w-full p-3 rounded-lg border text-left transition-all duration-200 ${
                      selectedCompetition?.id === competition.id
                        ? 'border-primary bg-primary-50 text-primary' :'border-border hover:border-primary-300 hover:bg-primary-50'
                    }`}
                  >
                    <div className="font-medium text-sm">
                      {competition.competition?.title || 'Concours'}
                    </div>
                    <div className="text-xs text-text-secondary mt-1">
                      {competition.competition?.created_at 
                        ? new Date(competition.competition.created_at).toLocaleDateString()
                        : 'Date inconnue'
                      }
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs bg-success-50 text-success px-2 py-1 rounded">
                        Terminé
                      </span>
                      {competition.final_score && (
                        <span className="text-xs font-medium">
                          {competition.final_score}%
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {selectedCompetition && (
              <>
                {/* Results Summary */}
                <ResultsSummaryCard
                  competition={selectedCompetition}
                  className="mb-6"
                />

                {/* Tab Navigation */}
                <div className="bg-surface rounded-lg border border-border mb-6">
                  <div className="border-b border-border px-6 py-4">
                    <div className="flex space-x-1 overflow-x-auto">
                      {tabs.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                            activeTab === tab.id
                              ? 'bg-primary text-primary-foreground'
                              : 'text-text-secondary hover:text-text-primary hover:bg-secondary-50'
                          }`}
                        >
                          <Icon name={tab.icon} size={16} />
                          <span>{tab.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-6">
                    {activeTab === 'overview' && (
                      <div className="space-y-6">
                        <CompetitionResultsSection
                          competition={selectedCompetition}
                        />
                        <PerformanceChart
                          competition={selectedCompetition}
                        />
                      </div>
                    )}

                    {activeTab === 'detailed' && (
                      <CompetitionResultsSection
                        competition={selectedCompetition}
                        showDetailed={true}
                      />
                    )}

                    {activeTab === 'feedback' && (
                      <div className="space-y-6">
                        <div className="bg-accent-50 p-4 rounded-lg">
                          <h4 className="font-semibold text-text-primary mb-2">
                            Commentaires du jury
                          </h4>
                          <p className="text-text-secondary">
                            Excellente performance globale. Votre maîtrise des concepts techniques 
                            et votre approche méthodique sont remarquables.
                          </p>
                        </div>
                        <div className="bg-warning-50 p-4 rounded-lg">
                          <h4 className="font-semibold text-text-primary mb-2">
                            Axes d'amélioration
                          </h4>
                          <ul className="text-text-secondary space-y-1">
                            <li>• Améliorer la gestion du temps sur les questions ouvertes</li>
                            <li>• Développer les exemples pratiques dans les réponses</li>
                            <li>• Renforcer les connaissances en procédures spécialisées</li>
                          </ul>
                        </div>
                      </div>
                    )}

                    {activeTab === 'certificates' && (
                      <CertificateDownload
                        competition={selectedCompetition}
                      />
                    )}

                    {activeTab === 'history' && (
                      <HistoricalResults
                        results={results}
                        onCompetitionSelect={handleCompetitionSelect}
                      />
                    )}
                  </div>
                </div>

                {/* Social Sharing */}
                <SocialSharing
                  competition={selectedCompetition}
                  onShare={handleShareResults}
                />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Feedback Form Modal */}
      {showFeedbackForm && (
        <FeedbackForm
          competition={selectedCompetition}
          onSubmit={handleFeedbackSubmit}
          onClose={() => setShowFeedbackForm(false)}
        />
      )}
    </div>
  );
};

export default CandidateResultsPortal;