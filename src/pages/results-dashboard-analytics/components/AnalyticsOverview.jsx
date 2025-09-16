import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

const AnalyticsOverview = ({ data }) => {
  const colors = ['#2563EB', '#059669', '#D97706', '#DC2626', '#7C3AED'];

  return (
    <div className="space-y-8">
      {/* Participant Trends */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Participant Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data?.chartData?.participantTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="month" stroke="#64748B" />
            <YAxis stroke="#64748B" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="participants" 
              stroke="#2563EB" 
              strokeWidth={2}
              name="Participants"
            />
            <Line 
              type="monotone" 
              dataKey="completions" 
              stroke="#059669" 
              strokeWidth={2}
              name="Completions"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Score Distribution */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Score Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data?.chartData?.scoreDistribution}>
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
            <Bar dataKey="count" fill="#2563EB" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Performance Heatmap Placeholder */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Question Difficulty Analysis</h3>
        <div className="grid grid-cols-5 gap-2">
          {Array.from({ length: 50 }, (_, i) => (
            <div
              key={i}
              className={`w-8 h-8 rounded ${
                i % 4 === 0 ? 'bg-error-100' : 
                i % 4 === 1 ? 'bg-warning-100' : 
                i % 4 === 2 ? 'bg-primary-100' : 'bg-success-100'
              }`}
              title={`Question ${i + 1}: ${Math.floor(Math.random() * 100)}% difficulty`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between mt-4 text-sm text-text-muted">
          <span>Easy</span>
          <span>Difficult</span>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsOverview;