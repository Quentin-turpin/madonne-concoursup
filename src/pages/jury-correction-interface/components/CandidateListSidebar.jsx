import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CandidateListSidebar = ({ 
  candidates, 
  selectedCandidate, 
  onCandidateSelect,
  onFilterChange,
  isCollapsed,
  onToggleCollapse 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const mockCandidates = [
    {
      id: 'CAND001',
      name: 'Marie Dubois',
      email: 'marie.dubois@email.com',
      status: 'completed',
      score: 85,
      progress: 100,
      submissionTime: '2024-01-15 16:30:00',
      questionsAnswered: 5,
      totalQuestions: 5,
      flagged: false
    },
    {
      id: 'CAND002', 
      name: 'Pierre Martin',
      email: 'pierre.martin@email.com',
      status: 'in-progress',
      score: 0,
      progress: 60,
      submissionTime: null,
      questionsAnswered: 3,
      totalQuestions: 5,
      flagged: true
    },
    {
      id: 'CAND003',
      name: 'Sophie Laurent',
      email: 'sophie.laurent@email.com', 
      status: 'completed',
      score: 92,
      progress: 100,
      submissionTime: '2024-01-15 15:45:00',
      questionsAnswered: 5,
      totalQuestions: 5,
      flagged: false
    },
    {
      id: 'CAND004',
      name: 'Thomas Bernard',
      email: 'thomas.bernard@email.com',
      status: 'not-started',
      score: 0,
      progress: 0,
      submissionTime: null,
      questionsAnswered: 0,
      totalQuestions: 5,
      flagged: false
    },
    {
      id: 'CAND005',
      name: 'Julie Moreau',
      email: 'julie.moreau@email.com',
      status: 'completed',
      score: 78,
      progress: 100,
      submissionTime: '2024-01-15 17:15:00',
      questionsAnswered: 5,
      totalQuestions: 5,
      flagged: false
    }
  ];

  const filteredCandidates = mockCandidates
    .filter(candidate => {
      const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           candidate.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || candidate.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'score':
          return b.score - a.score;
        case 'submission':
          if (!a.submissionTime) return 1;
          if (!b.submissionTime) return -1;
          return new Date(b.submissionTime) - new Date(a.submissionTime);
        default:
          return 0;
      }
    });

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success bg-success-50 border-success-100';
      case 'in-progress':
        return 'text-warning bg-warning-50 border-warning-100';
      case 'not-started':
        return 'text-text-muted bg-secondary-50 border-secondary-200';
      default:
        return 'text-text-secondary bg-secondary-50 border-secondary-200';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed':
        return 'Terminé';
      case 'in-progress':
        return 'En cours';
      case 'not-started':
        return 'Non commencé';
      default:
        return 'Inconnu';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'in-progress':
        return 'Clock';
      case 'not-started':
        return 'Circle';
      default:
        return 'HelpCircle';
    }
  };

  return (
    <div className={`h-full bg-surface border-r border-border transition-all duration-300 ${
      isCollapsed ? 'w-16' : 'w-80'
    }`}>
      {/* Header */}
      <div className="p-4 border-b border-border bg-secondary-50">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div>
              <h2 className="font-medium text-text-primary">Candidats</h2>
              <p className="text-sm text-text-secondary">{filteredCandidates.length} candidats</p>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleCollapse}
            iconName={isCollapsed ? "ChevronRight" : "ChevronLeft"}
          />
        </div>
      </div>

      {!isCollapsed && (
        <>
          {/* Filters */}
          <div className="p-4 border-b border-border space-y-3">
            <Input
              type="search"
              placeholder="Rechercher un candidat..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
            
            <div className="flex space-x-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="flex-1 p-2 text-sm border border-border rounded-md bg-surface text-text-primary focus:border-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                <option value="all">Tous les statuts</option>
                <option value="completed">Terminés</option>
                <option value="in-progress">En cours</option>
                <option value="not-started">Non commencés</option>
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="flex-1 p-2 text-sm border border-border rounded-md bg-surface text-text-primary focus:border-primary focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                <option value="name">Nom</option>
                <option value="score">Score</option>
                <option value="submission">Soumission</option>
              </select>
            </div>
          </div>

          {/* Candidate List */}
          <div className="flex-1 overflow-y-auto">
            {filteredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                onClick={() => onCandidateSelect(candidate)}
                className={`p-4 border-b border-border cursor-pointer transition-colors duration-200 hover:bg-secondary-50 ${
                  selectedCandidate?.id === candidate.id ? 'bg-primary-50 border-r-2 border-primary' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium text-text-primary text-sm">{candidate.name}</h3>
                      {candidate.flagged && (
                        <Icon name="Flag" size={12} className="text-warning" />
                      )}
                    </div>
                    <p className="text-xs text-text-secondary">{candidate.id}</p>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(candidate.status)}`}>
                    <Icon name={getStatusIcon(candidate.status)} size={12} className="inline mr-1" />
                    {getStatusLabel(candidate.status)}
                  </div>
                </div>

                <div className="space-y-2">
                  {/* Progress Bar */}
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 h-1.5 bg-secondary-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${candidate.progress}%` }}
                      />
                    </div>
                    <span className="text-xs text-text-secondary">{candidate.progress}%</span>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <span>{candidate.questionsAnswered}/{candidate.totalQuestions} questions</span>
                    {candidate.status === 'completed' && (
                      <span className="font-medium text-primary">{candidate.score} pts</span>
                    )}
                  </div>

                  {candidate.submissionTime && (
                    <p className="text-xs text-text-muted">
                      Soumis le {new Date(candidate.submissionTime).toLocaleDateString('fr-FR')} à {new Date(candidate.submissionTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-t border-border bg-secondary-50">
            <div className="space-y-2">
              <Button variant="ghost" size="sm" fullWidth iconName="Download">
                Exporter la liste
              </Button>
              <Button variant="ghost" size="sm" fullWidth iconName="RefreshCw">
                Actualiser
              </Button>
            </div>
          </div>
        </>
      )}

      {/* Collapsed State */}
      {isCollapsed && (
        <div className="p-2 space-y-2">
          {filteredCandidates.slice(0, 8).map((candidate) => (
            <button
              key={candidate.id}
              onClick={() => onCandidateSelect(candidate)}
              className={`w-full p-2 rounded-md transition-colors duration-200 hover:bg-secondary-50 ${
                selectedCandidate?.id === candidate.id ? 'bg-primary-50' : ''
              }`}
              title={`${candidate.name} - ${getStatusLabel(candidate.status)}`}
            >
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mx-auto">
                <span className="text-xs font-medium text-primary-foreground">
                  {candidate.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CandidateListSidebar;