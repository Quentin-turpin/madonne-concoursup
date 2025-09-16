import React, { useState } from 'react';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';

const BulkActionsPanel = ({ selectedCount, onAction, onClose }) => {
  const [confirmAction, setConfirmAction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAction = async (action) => {
    setLoading(true);
    await onAction(action);
    setLoading(false);
    setConfirmAction(null);
  };

  const actions = [
    {
      id: 'set_candidate',
      label: 'Set as Candidates',
      icon: 'CheckCircle',
      color: 'text-success',
      description: 'Set selected users as candidates'
    },
    {
      id: 'set_jury',
      label: 'Set as Jury Members',
      icon: 'UserCheck',
      color: 'text-primary',
      description: 'Set selected users as jury members'
    },
    {
      id: 'set_admin',
      label: 'Set as Admins',
      icon: 'Shield',
      color: 'text-text-secondary',
      description: 'Set selected users as administrators'
    },
    {
      id: 'message',
      label: 'Send Message',
      icon: 'MessageCircle',
      color: 'text-info',
      description: 'Send bulk message to selected users'
    }
  ];

  return (
    <div className="bg-surface border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Settings" size={20} className="text-primary" />
          <h3 className="text-lg font-medium text-text-primary">
            Bulk Actions
          </h3>
          <span className="px-2 py-1 text-xs bg-primary-50 text-primary rounded-full">
            {selectedCount} selected
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          iconName="X"
          iconSize={16}
        />
      </div>

      {!confirmAction ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action) => (
            <div
              key={action.id}
              className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-center space-x-3 mb-2">
                <Icon name={action.icon} size={20} className={action.color} />
                <h4 className="font-medium text-text-primary">{action.label}</h4>
              </div>
              <p className="text-sm text-text-secondary mb-3">{action.description}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setConfirmAction(action)}
                disabled={loading}
                fullWidth
              >
                {action.label}
              </Button>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-warning-50 border border-warning-200 rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="AlertTriangle" size={24} className="text-warning" />
            <h4 className="text-lg font-medium text-text-primary">
              Confirm Action
            </h4>
          </div>
          <p className="text-text-secondary mb-4">
            Are you sure you want to <strong>{confirmAction.label.toLowerCase()}</strong> for {selectedCount} candidates?
            This action cannot be undone.
          </p>
          <div className="flex items-center space-x-3">
            <Button
              variant="danger"
              onClick={() => handleAction(confirmAction.id)}
              disabled={loading}
              iconName={confirmAction.icon}
              iconSize={16}
            >
              {loading ? 'Processing...' : `Confirm ${confirmAction.label}`}
            </Button>
            <Button
              variant="outline"
              onClick={() => setConfirmAction(null)}
              disabled={loading}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BulkActionsPanel;