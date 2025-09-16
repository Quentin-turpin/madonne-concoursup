import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CompetitionCard = ({ competition, onEdit, onViewResults, onDuplicate }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success-50 text-success border-success-100';
      case 'draft':
        return 'bg-warning-50 text-warning border-warning-100';
      case 'completed':
        return 'bg-primary-50 text-primary border-primary-100';
      case 'archived':
        return 'bg-secondary-50 text-secondary border-secondary-100';
      default:
        return 'bg-secondary-50 text-secondary border-secondary-100';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-lg font-semibold text-text-primary">{competition.title}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(competition.status)}`}>
              {competition.status}
            </span>
          </div>
          <p className="text-sm text-text-secondary line-clamp-2">{competition.description}</p>
        </div>
        <div className="flex items-center space-x-1 ml-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(competition.id)}
            iconName="Edit"
            iconSize={16}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewResults(competition.id)}
            iconName="BarChart3"
            iconSize={16}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDuplicate(competition.id)}
            iconName="Copy"
            iconSize={16}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Users" size={16} className="text-text-muted" />
          <span className="text-sm text-text-secondary">
            {competition.participantCount} participants
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={16} className="text-text-muted" />
          <span className="text-sm text-text-secondary">
            {formatDate(competition.deadline)}
          </span>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-text-secondary">Progression</span>
          <span className="text-sm font-medium text-text-primary">
            {competition.completionPercentage}%
          </span>
        </div>
        <div className="w-full bg-secondary-100 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${competition.completionPercentage}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={16} className="text-text-muted" />
          <span className="text-xs text-text-secondary">
            Créé le {formatDate(competition.createdAt)}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {competition.modules.map((module, index) => (
            <div
              key={index}
              className="w-2 h-2 rounded-full bg-primary"
              title={module.title}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitionCard;