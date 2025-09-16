import React from 'react';
import Button from '../../../components/ui/Button';
import { useNavigate } from 'react-router-dom';

const QuickActionsPanel = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      title: 'Créer un Concours',
      description: 'Lancer un nouveau concours RP',
      icon: 'Plus',
      color: 'primary',
      action: () => navigate('/competition-creation-wizard')
    },
    {
      title: 'Import Candidats',
      description: 'Importer des candidats en lot',
      icon: 'Upload',
      color: 'secondary',
      action: () => console.log('Import candidates')
    },
    {
      title: 'Générer Rapports',
      description: 'Créer des rapports détaillés',
      icon: 'FileText',
      color: 'accent',
      action: () => console.log('Generate reports')
    },
    {
      title: 'Gérer Utilisateurs',
      description: 'Administration des comptes',
      icon: 'Users',
      color: 'secondary',
      action: () => console.log('Manage users')
    }
  ];

  const recentTemplates = [
    {
      name: 'Concours Police RP',
      lastUsed: '2024-01-15',
      uses: 12
    },
    {
      name: 'Évaluation Médecin',
      lastUsed: '2024-01-10',
      uses: 8
    },
    {
      name: 'Test Avocat',
      lastUsed: '2024-01-08',
      uses: 15
    }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Actions Rapides</h3>
        <div className="space-y-3">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant={action.color}
              fullWidth
              onClick={action.action}
              iconName={action.icon}
              iconPosition="left"
              className="justify-start"
            >
              <div className="text-left">
                <div className="font-medium">{action.title}</div>
                <div className="text-xs opacity-75">{action.description}</div>
              </div>
            </Button>
          ))}
        </div>
      </div>

      {/* Recent Templates */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Modèles Récents</h3>
        <div className="space-y-3">
          {recentTemplates.map((template, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-md hover:bg-secondary-50 cursor-pointer transition-colors duration-200"
            >
              <div>
                <p className="text-sm font-medium text-text-primary">{template.name}</p>
                <p className="text-xs text-text-muted">
                  Utilisé {template.uses} fois
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-text-secondary">
                  {new Date(template.lastUsed).toLocaleDateString('fr-FR')}
                </p>
              </div>
            </div>
          ))}
        </div>
        <Button variant="ghost" size="sm" fullWidth className="mt-4">
          Voir tous les modèles
        </Button>
      </div>

      {/* System Status */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">État du Système</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Serveur</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm text-success">En ligne</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Base de données</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm text-success">Opérationnelle</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Stockage</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-warning rounded-full"></div>
              <span className="text-sm text-warning">75% utilisé</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActionsPanel;