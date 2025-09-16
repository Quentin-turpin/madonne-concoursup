import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsCards = ({ metrics = [] }) => {
  const getChangeColor = (changeType) => {
    switch (changeType) {
      case 'positive':
        return 'text-success';
      case 'negative':
        return 'text-error';
      default:
        return 'text-text-secondary';
    }
  };

  const getChangeIcon = (changeType) => {
    switch (changeType) {
      case 'positive':
        return 'TrendingUp';
      case 'negative':
        return 'TrendingDown';
      default:
        return 'Minus';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <div
          key={index}
          className="bg-surface rounded-lg p-6 border border-border shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                <Icon name={metric.icon} size={20} color="var(--primary)" />
              </div>
              <div>
                <h3 className="text-text-primary font-medium">{metric.title}</h3>
                <p className="text-text-muted text-sm">{metric.description}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-2xl font-bold text-text-primary">{metric.value}</div>
            <div className={`flex items-center space-x-1 text-sm ${getChangeColor(metric.changeType)}`}>
              <Icon name={getChangeIcon(metric.changeType)} size={14} />
              <span>{metric.change}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsCards;