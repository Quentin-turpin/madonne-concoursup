import React, { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, FunnelChart, Funnel, Cell } from 'recharts';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ParticipantPerformance = ({ data }) => {
  const [selectedMetric, setSelectedMetric] = useState('correlation');

  const mockCorrelationData = [
    { preparationTime: 45, score: 78, name: 'Participant A' },
    { preparationTime: 32, score: 65, name: 'Participant B' },
    { preparationTime: 67, score: 89, name: 'Participant C' },
    { preparationTime: 23, score: 45, name: 'Participant D' },
    { preparationTime: 56, score: 82, name: 'Participant E' },
    { preparationTime: 78, score: 94, name: 'Participant F' },
    { preparationTime: 34, score: 67, name: 'Participant G' },
    { preparationTime: 45, score: 71, name: 'Participant H' }
  ];

  const mockFunnelData = [
    { name: 'Registered', value: 1000, fill: '#2563EB' },
    { name: 'Started', value: 850, fill: '#059669' },
    { name: 'Submitted', value: 720, fill: '#D97706' },
    { name: 'Passed', value: 580, fill: '#DC2626' }
  ];

  const mockTopPerformers = [
    { rank: 1, name: 'Marie Dubois', score: 94.5, competition: 'Police Nationale RP', badge: 'gold' },
    { rank: 2, name: 'Pierre Martin', score: 92.8, competition: 'Médecin Urgentiste', badge: 'silver' },
    { rank: 3, name: 'Sophie Laurent', score: 91.2, competition: 'Avocat Pénaliste', badge: 'bronze' },
    { rank: 4, name: 'Jean Dupont', score: 89.7, competition: 'Pompier Volontaire', badge: null },
    { rank: 5, name: 'Claire Moreau', score: 88.3, competition: 'Police Nationale RP', badge: null }
  ];

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'gold': return 'bg-yellow-100 text-yellow-800';
      case 'silver': return 'bg-gray-100 text-gray-800';
      case 'bronze': return 'bg-orange-100 text-orange-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="space-y-8">
      {/* Metric Selection */}
      <div className="flex space-x-4">
        <Button
          variant={selectedMetric === 'correlation' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setSelectedMetric('correlation')}
        >
          Performance Correlation
        </Button>
        <Button
          variant={selectedMetric === 'funnel' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setSelectedMetric('funnel')}
        >
          Completion Funnel
        </Button>
      </div>

      {/* Performance Correlation */}
      {selectedMetric === 'correlation' && (
        <div className="bg-surface rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Performance vs Preparation Time Correlation
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart data={mockCorrelationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis 
                dataKey="preparationTime" 
                type="number" 
                name="Preparation Time (hours)"
                stroke="#64748B"
              />
              <YAxis 
                dataKey="score" 
                type="number" 
                name="Score (%)"
                stroke="#64748B"
              />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ 
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px'
                }}
              />
              <Scatter name="Participants" dataKey="score" fill="#2563EB" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Completion Funnel */}
      {selectedMetric === 'funnel' && (
        <div className="bg-surface rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Participant Completion Funnel
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <FunnelChart>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px'
                }}
              />
              <Funnel
                dataKey="value"
                data={mockFunnelData}
                isAnimationActive
              >
                {mockFunnelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Funnel>
            </FunnelChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Top Performers */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Top Performers</h3>
        <div className="space-y-4">
          {mockTopPerformers.map((performer) => (
            <div
              key={performer.rank}
              className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-secondary-50 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-8 h-8 bg-primary-50 rounded-full">
                  <span className="text-sm font-bold text-primary">#{performer.rank}</span>
                </div>
                <div>
                  <h4 className="font-medium text-text-primary">{performer.name}</h4>
                  <p className="text-sm text-text-secondary">{performer.competition}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <div className="text-lg font-semibold text-text-primary">{performer.score}%</div>
                </div>
                {performer.badge && (
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(performer.badge)}`}>
                    <Icon name="Award" size={12} className="inline mr-1" />
                    {performer.badge}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Demographics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Performance by Experience</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">0-2 years</span>
              <span className="font-medium text-text-primary">72.3%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">3-5 years</span>
              <span className="font-medium text-text-primary">78.9%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">6-10 years</span>
              <span className="font-medium text-text-primary">84.2%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">10+ years</span>
              <span className="font-medium text-text-primary">87.1%</span>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Completion Rate by Department</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Police</span>
              <span className="font-medium text-text-primary">91.2%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Médical</span>
              <span className="font-medium text-text-primary">87.8%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Juridique</span>
              <span className="font-medium text-text-primary">89.5%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Pompiers</span>
              <span className="font-medium text-text-primary">93.1%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParticipantPerformance;