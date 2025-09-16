import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const ActivityFeed = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'registration':
        return 'UserPlus';
      case 'submission':
        return 'FileText';
      case 'completion':
        return 'CheckCircle';
      case 'correction':
        return 'Edit';
      case 'competition_created':
        return 'Plus';
      case 'competition_published':
        return 'Eye';
      default:
        return 'Bell';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'registration':
        return 'text-primary';
      case 'submission':
        return 'text-warning';
      case 'completion':
        return 'text-success';
      case 'correction':
        return 'text-accent';
      case 'competition_created':
        return 'text-primary';
      case 'competition_published':
        return 'text-success';
      default:
        return 'text-text-muted';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));

    if (diffInMinutes < 1) return 'À l\'instant';
    if (diffInMinutes < 60) return `Il y a ${diffInMinutes} min`;
    if (diffInMinutes < 1440) return `Il y a ${Math.floor(diffInMinutes / 60)} h`;
    return `Il y a ${Math.floor(diffInMinutes / 1440)} j`;
  };

  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Activité Récente</h3>
        <Button variant="ghost" size="sm" iconName="MoreHorizontal" iconSize={16} />
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className={`w-8 h-8 rounded-full bg-secondary-50 flex items-center justify-center flex-shrink-0 ${getActivityColor(activity.type)}`}>
              <Icon name={getActivityIcon(activity.type)} size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-text-primary">
                <span className="font-medium">{activity.user}</span>
                {' '}
                <span className="text-text-secondary">{activity.action}</span>
                {activity.target && (
                  <span className="font-medium text-text-primary"> {activity.target}</span>
                )}
              </p>
              <p className="text-xs text-text-muted mt-1">
                {formatTimeAgo(activity.timestamp)}
              </p>
            </div>
            {activity.status && (
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                activity.status === 'success' ? 'bg-success-50 text-success' :
                activity.status === 'pending'? 'bg-warning-50 text-warning' : 'bg-error-50 text-error'
              }`}>
                {activity.status}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <Button variant="ghost" size="sm" fullWidth iconName="ArrowRight" iconPosition="right">
          Voir toutes les activités
        </Button>
      </div>
    </div>
  );
};

export default ActivityFeed;