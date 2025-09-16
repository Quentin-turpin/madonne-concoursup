import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HistoricalResults = ({ results, onCompetitionSelect }) => {
  const [sortBy, setSortBy] = useState('date');
  const [filterType, setFilterType] = useState('all');

  // Mock historical data for the chart
  const performanceData = [
    { date: '2024-01', score: 72, competition: 'Concours RP #1' },
    { date: '2024-02', score: 78, competition: 'Concours RP #2' },
    { date: '2024-03', score: 85, competition: 'Concours RP #3' },
    { date: '2024-04', score: 89, competition: 'Concours RP #4' },
  ];

  // Mock achievements data
  const achievements = [
    {
      id: 'first-completion',
      title: 'Premier concours terminé',
      description: 'Félicitations pour votre première participation complète',
      icon: 'Trophy',
      date: '2024-01-15',
      color: 'text-success'
    },
    {
      id: 'score-improvement',
      title: 'Progression remarquable',
      description: 'Amélioration de +10 points par rapport au concours précédent',
      icon: 'TrendingUp',
      date: '2024-02-20',
      color: 'text-primary'
    },
    {
      id: 'excellent-score',
      title: 'Score excellent',
      description: 'Score supérieur à 85% obtenu',
      icon: 'Star',
      date: '2024-03-10',
      color: 'text-warning'
    },
    {
      id: 'consistency',
      title: 'Régularité',
      description: 'Participation à 3 concours consécutifs',
      icon: 'Calendar',
      date: '2024-04-05',
      color: 'text-accent'
    }
  ];

  const sortedResults = [...(results || [])].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.created_at) - new Date(a.created_at);
      case 'score':
        return (b.final_score || 0) - (a.final_score || 0);
      case 'title':
        return (a.competition?.title || '').localeCompare(b.competition?.title || '');
      default:
        return 0;
    }
  });

  const filteredResults = sortedResults.filter(result => {
    if (filterType === 'all') return true;
    if (filterType === 'passed') return (result.final_score || 0) >= 70;
    if (filterType === 'failed') return (result.final_score || 0) < 70;
    return true;
  });

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-primary';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  const getScoreBackground = (score) => {
    if (score >= 90) return 'bg-success-50';
    if (score >= 80) return 'bg-primary-50';
    if (score >= 70) return 'bg-warning-50';
    return 'bg-error-50';
  };

  const calculateStats = () => {
    const scores = filteredResults.map(r => r.final_score || 0);
    const average = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
    const highest = Math.max(...scores, 0);
    const lowest = Math.min(...scores, 100);
    const passedCount = scores.filter(s => s >= 70).length;
    
    return {
      average: Math.round(average),
      highest,
      lowest,
      passedCount,
      totalCount: scores.length,
      passRate: scores.length > 0 ? Math.round((passedCount / scores.length) * 100) : 0
    };
  };

  const stats = calculateStats();

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface rounded-lg border border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Score moyen</p>
              <p className="text-2xl font-bold text-text-primary">{stats.average}%</p>
            </div>
            <Icon name="BarChart" size={20} className="text-primary" />
          </div>
        </div>
        
        <div className="bg-surface rounded-lg border border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Meilleur score</p>
              <p className="text-2xl font-bold text-success">{stats.highest}%</p>
            </div>
            <Icon name="Trophy" size={20} className="text-success" />
          </div>
        </div>
        
        <div className="bg-surface rounded-lg border border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Taux de réussite</p>
              <p className="text-2xl font-bold text-primary">{stats.passRate}%</p>
            </div>
            <Icon name="CheckCircle" size={20} className="text-primary" />
          </div>
        </div>
        
        <div className="bg-surface rounded-lg border border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Concours terminés</p>
              <p className="text-2xl font-bold text-text-primary">{stats.totalCount}</p>
            </div>
            <Icon name="Calendar" size={20} className="text-accent" />
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <h4 className="font-semibold text-text-primary mb-4">Évolution des performances</h4>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="date" stroke="#64748B" />
            <YAxis stroke="#64748B" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFFFFF', 
                border: '1px solid #E2E8F0',
                borderRadius: '8px'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="score" 
              stroke="#2563EB" 
              strokeWidth={3}
              dot={{ fill: '#2563EB', strokeWidth: 2, r: 6 }}
              name="Score (%)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-text-primary">
          Historique des concours
        </h3>
        
        <div className="flex items-center space-x-3">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">Tous les concours</option>
            <option value="passed">Réussis uniquement</option>
            <option value="failed">Échoués uniquement</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="date">Trier par date</option>
            <option value="score">Trier par score</option>
            <option value="title">Trier par titre</option>
          </select>
        </div>
      </div>

      {/* Results List */}
      <div className="space-y-4">
        {filteredResults.map((result, index) => (
          <div key={result.id} className="bg-surface rounded-lg border border-border p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-sm text-text-muted">
                  #{index + 1}
                </div>
                <div>
                  <h4 className="font-medium text-text-primary">
                    {result.competition?.title || 'Concours sans titre'}
                  </h4>
                  <p className="text-sm text-text-secondary">
                    {result.created_at 
                      ? new Date(result.created_at).toLocaleDateString()
                      : 'Date inconnue'
                    }
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className={`text-lg font-bold ${getScoreColor(result.final_score || 0)}`}>
                    {result.final_score || 0}%
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    getScoreBackground(result.final_score || 0)
                  } ${getScoreColor(result.final_score || 0)}`}>
                    {(result.final_score || 0) >= 70 ? 'Réussi' : 'Échoué'}
                  </div>
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onCompetitionSelect(result)}
                  iconName="Eye"
                  iconSize={16}
                >
                  Voir détails
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <h4 className="font-semibold text-text-primary mb-4">Badges et accomplissements</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((achievement) => (
            <div key={achievement.id} className="flex items-center space-x-3 p-3 rounded-lg bg-secondary-50">
              <Icon name={achievement.icon} size={20} className={achievement.color} />
              <div>
                <h5 className="font-medium text-text-primary">{achievement.title}</h5>
                <p className="text-sm text-text-secondary">{achievement.description}</p>
                <p className="text-xs text-text-muted mt-1">
                  {new Date(achievement.date).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HistoricalResults;