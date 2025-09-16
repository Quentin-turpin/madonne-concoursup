import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line } from 'recharts';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PerformanceChart = ({ competition }) => {
  const [chartType, setChartType] = useState('modules');

  // Mock performance data
  const moduleData = [
    { name: 'QCM', score: 90, average: 75, maxScore: 100 },
    { name: 'Questions ouvertes', score: 82, average: 70, maxScore: 100 },
    { name: 'Documents', score: 95, average: 85, maxScore: 100 }
  ];

  const radarData = [
    { subject: 'Connaissances', score: 90, fullMark: 100 },
    { subject: 'Analyse', score: 82, fullMark: 100 },
    { subject: 'Communication', score: 88, fullMark: 100 },
    { subject: 'Procédures', score: 85, fullMark: 100 },
    { subject: 'Temps', score: 75, fullMark: 100 }
  ];

  const distributionData = [
    { range: '0-20', count: 2, isUser: false },
    { range: '21-40', count: 5, isUser: false },
    { range: '41-60', count: 8, isUser: false },
    { range: '61-80', count: 15, isUser: false },
    { range: '81-100', count: 15, isUser: true }
  ];

  const progressData = [
    { module: 'Module 1', time: 0, score: 0 },
    { module: 'Module 1', time: 25, score: 90 },
    { module: 'Module 2', time: 65, score: 82 },
    { module: 'Module 3', time: 75, score: 95 }
  ];

  const charts = {
    modules: {
      title: 'Performance par module',
      icon: 'BarChart3',
      component: (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={moduleData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="name" stroke="#64748B" />
            <YAxis stroke="#64748B" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFFFFF', 
                border: '1px solid #E2E8F0',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="score" fill="#2563EB" name="Votre score" />
            <Bar dataKey="average" fill="#94A3B8" name="Moyenne générale" />
          </BarChart>
        </ResponsiveContainer>
      )
    },
    radar: {
      title: 'Profil de compétences',
      icon: 'Target',
      component: (
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#E2E8F0" />
            <PolarAngleAxis dataKey="subject" />
            <PolarRadiusAxis angle={90} domain={[0, 100]} />
            <Radar
              name="Score"
              dataKey="score"
              stroke="#2563EB"
              fill="#2563EB"
              fillOpacity={0.3}
              strokeWidth={2}
            />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      )
    },
    distribution: {
      title: 'Distribution des scores',
      icon: 'PieChart',
      component: (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={distributionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="range" stroke="#64748B" />
            <YAxis stroke="#64748B" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFFFFF', 
                border: '1px solid #E2E8F0',
                borderRadius: '8px'
              }}
            />
            <Bar 
              dataKey="count" 
              fill={(entry) => entry.isUser ? "#2563EB" : "#94A3B8"} 
              name="Nombre de candidats"
            />
          </BarChart>
        </ResponsiveContainer>
      )
    },
    progress: {
      title: 'Progression temporelle',
      icon: 'TrendingUp',
      component: (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={progressData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="time" stroke="#64748B" />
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
      )
    }
  };

  const insights = {
    modules: [
      { icon: 'TrendingUp', text: 'Performance supérieure à la moyenne sur tous les modules', color: 'text-success' },
      { icon: 'Target', text: 'Excellent sur les documents pratiques (95%)', color: 'text-primary' },
      { icon: 'Clock', text: 'Gestion du temps efficace', color: 'text-success' }
    ],
    radar: [
      { icon: 'Star', text: 'Connaissances théoriques excellentes', color: 'text-success' },
      { icon: 'MessageSquare', text: 'Communication claire et structurée', color: 'text-primary' },
      { icon: 'AlertTriangle', text: 'Amélioration possible sur la gestion du temps', color: 'text-warning' }
    ],
    distribution: [
      { icon: 'Trophy', text: 'Classé dans le top 33% des candidats', color: 'text-success' },
      { icon: 'Users', text: '30 candidats ont obtenu un score similaire', color: 'text-primary' },
      { icon: 'TrendingUp', text: 'Performance bien au-dessus de la moyenne', color: 'text-success' }
    ],
    progress: [
      { icon: 'Zap', text: 'Démarrage rapide et efficace', color: 'text-success' },
      { icon: 'BarChart', text: 'Progression constante tout au long du test', color: 'text-primary' },
      { icon: 'CheckCircle', text: 'Finition en beauté avec le meilleur score', color: 'text-success' }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Chart Type Selector */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">
          Analyse de performance
        </h3>
        <div className="flex items-center space-x-1 bg-secondary-50 rounded-lg p-1">
          {Object.entries(charts).map(([key, chart]) => (
            <Button
              key={key}
              variant={chartType === key ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setChartType(key)}
              iconName={chart.icon}
              iconSize={16}
            />
          ))}
        </div>
      </div>

      {/* Chart Display */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-text-primary">
            {charts[chartType].title}
          </h4>
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconSize={16}
          >
            Exporter
          </Button>
        </div>

        {charts[chartType].component}

        {/* Chart Insights */}
        <div className="mt-6 pt-4 border-t border-border">
          <h5 className="font-medium text-text-primary mb-3">Insights clés</h5>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {insights[chartType].map((insight, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Icon name={insight.icon} size={16} className={insight.color} />
                <span className="text-sm text-text-secondary">{insight.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Recommendations */}
      <div className="bg-accent-50 rounded-lg p-4">
        <h4 className="font-semibold text-text-primary mb-3 flex items-center">
          <Icon name="Lightbulb" size={16} className="mr-2" />
          Recommandations d'amélioration
        </h4>
        <div className="space-y-2">
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p className="text-sm text-text-secondary">
              Continuez à développer vos compétences en analyse de situation pour atteindre l'excellence
            </p>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p className="text-sm text-text-secondary">
              Pratiquez la gestion du temps pour optimiser vos performances sur les questions complexes
            </p>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p className="text-sm text-text-secondary">
              Explorez des cas pratiques similaires pour renforcer votre expertise
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceChart;