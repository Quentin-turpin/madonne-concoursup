import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

import Button from '../../../components/ui/Button';

const StatisticsChart = () => {
  const [chartType, setChartType] = useState('participation');
  const [timeRange, setTimeRange] = useState('7d');

  const participationData = [
    { name: 'Lun', inscriptions: 12, completions: 8 },
    { name: 'Mar', inscriptions: 19, completions: 15 },
    { name: 'Mer', inscriptions: 15, completions: 12 },
    { name: 'Jeu', inscriptions: 25, completions: 20 },
    { name: 'Ven', inscriptions: 22, completions: 18 },
    { name: 'Sam', inscriptions: 18, completions: 14 },
    { name: 'Dim', inscriptions: 16, completions: 13 }
  ];

  const successRateData = [
    { name: 'Jan', taux: 78 },
    { name: 'Fév', taux: 82 },
    { name: 'Mar', taux: 75 },
    { name: 'Avr', taux: 88 },
    { name: 'Mai', taux: 85 },
    { name: 'Jun', taux: 90 }
  ];

  const modulePerformanceData = [
    { name: 'QCM', value: 35, color: '#2563EB' },
    { name: 'Questions Ouvertes', value: 25, color: '#F59E0B' },
    { name: 'Analyse RP', value: 20, color: '#059669' },
    { name: 'Évaluation Audio', value: 20, color: '#DC2626' }
  ];

  const chartConfigs = {
    participation: {
      title: 'Tendances de Participation',
      component: (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={participationData}>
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
            <Bar dataKey="inscriptions" fill="#2563EB" name="Inscriptions" />
            <Bar dataKey="completions" fill="#059669" name="Complétions" />
          </BarChart>
        </ResponsiveContainer>
      )
    },
    success: {
      title: 'Taux de Réussite',
      component: (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={successRateData}>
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
            <Line 
              type="monotone" 
              dataKey="taux" 
              stroke="#2563EB" 
              strokeWidth={3}
              dot={{ fill: '#2563EB', strokeWidth: 2, r: 4 }}
              name="Taux (%)"
            />
          </LineChart>
        </ResponsiveContainer>
      )
    },
    modules: {
      title: 'Performance par Module',
      component: (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={modulePerformanceData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label={({ name, value }) => `${name}: ${value}%`}
            >
              {modulePerformanceData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      )
    }
  };

  const timeRanges = [
    { id: '7d', label: '7 jours' },
    { id: '30d', label: '30 jours' },
    { id: '90d', label: '3 mois' },
    { id: '1y', label: '1 an' }
  ];

  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">
          {chartConfigs[chartType].title}
        </h3>
        
        <div className="flex items-center space-x-3">
          {/* Time Range Selector */}
          <div className="flex items-center space-x-1 bg-secondary-50 rounded-lg p-1">
            {timeRanges.map((range) => (
              <button
                key={range.id}
                onClick={() => setTimeRange(range.id)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 ${
                  timeRange === range.id
                    ? 'bg-surface text-text-primary shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>

          {/* Chart Type Selector */}
          <div className="flex items-center space-x-1">
            <Button
              variant={chartType === 'participation' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setChartType('participation')}
              iconName="BarChart3"
              iconSize={16}
            />
            <Button
              variant={chartType === 'success' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setChartType('success')}
              iconName="TrendingUp"
              iconSize={16}
            />
            <Button
              variant={chartType === 'modules' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setChartType('modules')}
              iconName="PieChart"
              iconSize={16}
            />
          </div>
        </div>
      </div>

      <div className="mb-4">
        {chartConfigs[chartType].component}
      </div>

      {/* Chart Legend/Summary */}
      <div className="border-t border-border pt-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {chartType === 'participation' && (
            <>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">127</div>
                <div className="text-sm text-text-secondary">Total Inscriptions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">100</div>
                <div className="text-sm text-text-secondary">Complétions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">27</div>
                <div className="text-sm text-text-secondary">En Cours</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-text-primary">78.7%</div>
                <div className="text-sm text-text-secondary">Taux Moyen</div>
              </div>
            </>
          )}
          
          {chartType === 'success' && (
            <>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">83.2%</div>
                <div className="text-sm text-text-secondary">Taux Moyen</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">+5.2%</div>
                <div className="text-sm text-text-secondary">vs Mois Dernier</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">90%</div>
                <div className="text-sm text-text-secondary">Meilleur Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-error">75%</div>
                <div className="text-sm text-text-secondary">Score Minimum</div>
              </div>
            </>
          )}
          
          {chartType === 'modules' && (
            <>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">35%</div>
                <div className="text-sm text-text-secondary">QCM</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">25%</div>
                <div className="text-sm text-text-secondary">Questions Ouvertes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">20%</div>
                <div className="text-sm text-text-secondary">Analyse RP</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-error">20%</div>
                <div className="text-sm text-text-secondary">Évaluation Audio</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatisticsChart;