import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ModuleAnalysis = ({ data }) => {
  const [selectedAnalysis, setSelectedAnalysis] = useState('success_rates');

  const mockModuleData = [
    { 
      name: 'QCM Réglementation', 
      successRate: 78.5, 
      avgTime: 45, 
      difficulty: 'Medium',
      questions: 25,
      attempts: 456
    },
    { 
      name: 'Analyse de Situation', 
      successRate: 65.2, 
      avgTime: 120, 
      difficulty: 'Hard',
      questions: 3,
      attempts: 378
    },
    { 
      name: 'Évaluation Pratique', 
      successRate: 82.1, 
      avgTime: 90, 
      difficulty: 'Medium',
      questions: 8,
      attempts: 234
    },
    { 
      name: 'Protocoles Médicaux', 
      successRate: 71.8, 
      avgTime: 60, 
      difficulty: 'Hard',
      questions: 30,
      attempts: 189
    },
    { 
      name: 'Cas Cliniques', 
      successRate: 59.3, 
      avgTime: 150, 
      difficulty: 'Very Hard',
      questions: 5,
      attempts: 167
    }
  ];

  const mockTimeData = [
    { day: 'Mon', avgTime: 45 },
    { day: 'Tue', avgTime: 52 },
    { day: 'Wed', avgTime: 48 },
    { day: 'Thu', avgTime: 61 },
    { day: 'Fri', avgTime: 38 },
    { day: 'Sat', avgTime: 72 },
    { day: 'Sun', avgTime: 65 }
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-success-100 text-success-700';
      case 'Medium': return 'bg-warning-100 text-warning-700';
      case 'Hard': return 'bg-error-100 text-error-700';
      case 'Very Hard': return 'bg-error-200 text-error-800';
      default: return 'bg-secondary-100 text-secondary-700';
    }
  };

  return (
    <div className="space-y-8">
      {/* Analysis Selection */}
      <div className="flex space-x-4">
        <Button
          variant={selectedAnalysis === 'success_rates' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setSelectedAnalysis('success_rates')}
        >
          Success Rates
        </Button>
        <Button
          variant={selectedAnalysis === 'completion_times' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setSelectedAnalysis('completion_times')}
        >
          Completion Times
        </Button>
      </div>

      {/* Success Rates Analysis */}
      {selectedAnalysis === 'success_rates' && (
        <div className="bg-surface rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Module Success Rates
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={mockModuleData}>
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
              <Bar dataKey="successRate" fill="#2563EB" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Completion Times Analysis */}
      {selectedAnalysis === 'completion_times' && (
        <div className="bg-surface rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Average Completion Time by Day
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={mockTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="day" stroke="#64748B" />
              <YAxis stroke="#64748B" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px'
                }}
              />
              <Line type="monotone" dataKey="avgTime" stroke="#2563EB" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Module Details Table */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Module Performance Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-text-secondary font-medium">Module</th>
                <th className="text-left py-3 px-4 text-text-secondary font-medium">Success Rate</th>
                <th className="text-left py-3 px-4 text-text-secondary font-medium">Avg. Time</th>
                <th className="text-left py-3 px-4 text-text-secondary font-medium">Difficulty</th>
                <th className="text-left py-3 px-4 text-text-secondary font-medium">Questions</th>
                <th className="text-left py-3 px-4 text-text-secondary font-medium">Attempts</th>
              </tr>
            </thead>
            <tbody>
              {mockModuleData.map((module, index) => (
                <tr key={index} className="border-b border-border hover:bg-secondary-50">
                  <td className="py-3 px-4 text-text-primary font-medium">{module.name}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-text-primary">{module.successRate}%</span>
                      <div className="w-20 bg-secondary-100 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${module.successRate}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-text-primary">{module.avgTime}min</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(module.difficulty)}`}>
                      {module.difficulty}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-text-primary">{module.questions}</td>
                  <td className="py-3 px-4 text-text-primary">{module.attempts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Question Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Most Challenging Questions</h3>
          <div className="space-y-3">
            {[
              { question: 'Q15: Code pénal article 432-1', difficulty: 89, module: 'QCM Réglementation' },
              { question: 'Q8: Urgence cardiologique', difficulty: 78, module: 'Cas Cliniques' },
              { question: 'Q23: Procédure pénale', difficulty: 76, module: 'Analyse de Situation' },
              { question: 'Q12: Intervention terrain', difficulty: 72, module: 'Évaluation Pratique' }
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-text-primary">{item.question}</h4>
                  <p className="text-sm text-text-secondary">{item.module}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-error font-medium">{item.difficulty}%</span>
                  <Icon name="AlertTriangle" size={16} color="var(--error)" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Module Recommendations</h3>
          <div className="space-y-4">
            <div className="p-4 bg-warning-50 border border-warning-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="AlertCircle" size={16} color="var(--warning)" />
                <h4 className="font-medium text-warning-700">Cas Cliniques</h4>
              </div>
              <p className="text-sm text-warning-600">Success rate below 60%. Consider adding more practice examples.</p>
            </div>
            
            <div className="p-4 bg-success-50 border border-success-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="CheckCircle" size={16} color="var(--success)" />
                <h4 className="font-medium text-success-700">Évaluation Pratique</h4>
              </div>
              <p className="text-sm text-success-600">Excellent performance. This module is well-balanced.</p>
            </div>
            
            <div className="p-4 bg-primary-50 border border-primary-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Info" size={16} color="var(--primary)" />
                <h4 className="font-medium text-primary-700">QCM Réglementation</h4>
              </div>
              <p className="text-sm text-primary-600">Consider reducing question 15 difficulty or adding hints.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleAnalysis;