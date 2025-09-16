import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginBenefits = () => {
  const benefits = [
    {
      icon: 'Trophy',
      title: 'Gestion Complète des Concours',
      description: 'Créez, configurez et gérez vos concours RP avec des outils intuitifs et puissants.'
    },
    {
      icon: 'Users',
      title: 'Administration des Candidats',
      description: 'Gérez les inscriptions, générez les convocations et suivez les participations en temps réel.'
    },
    {
      icon: 'BarChart3',
      title: 'Analyses et Statistiques',
      description: 'Accédez à des tableaux de bord détaillés avec statistiques et rapports exportables.'
    },
    {
      icon: 'Shield',
      title: 'Sécurité Renforcée',
      description: 'Plateforme sécurisée avec authentification robuste et protection des données.'
    }
  ];

  const recentUpdates = [
    {
      date: '15 Nov 2024',
      title: 'Nouveau module d\'évaluation audio/vidéo',
      type: 'feature'
    },
    {
      date: '10 Nov 2024',
      title: 'Amélioration de l\'interface de correction',
      type: 'improvement'
    },
    {
      date: '05 Nov 2024',
      title: 'Export PDF des résultats optimisé',
      type: 'feature'
    }
  ];

  const getUpdateIcon = (type) => {
    switch (type) {
      case 'feature':
        return 'Plus';
      case 'improvement':
        return 'Zap';
      default:
        return 'Info';
    }
  };

  const getUpdateColor = (type) => {
    switch (type) {
      case 'feature':
        return 'text-success';
      case 'improvement':
        return 'text-primary';
      default:
        return 'text-text-secondary';
    }
  };

  return (
    <div className="w-full max-w-lg">
      <div className="space-y-8">
        {/* Platform Benefits */}
        <div>
          <h3 className="text-xl font-heading font-semibold text-text-primary mb-6">
            Pourquoi ConcoursRP Manager ?
          </h3>
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={benefit.icon} size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-text-primary mb-1">
                    {benefit.title}
                  </h4>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Updates */}
        <div>
          <h3 className="text-lg font-heading font-semibold text-text-primary mb-4">
            Dernières Mises à Jour
          </h3>
          <div className="bg-surface border border-border rounded-lg p-4">
            <div className="space-y-4">
              {recentUpdates.map((update, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`w-6 h-6 rounded-full bg-secondary-50 flex items-center justify-center flex-shrink-0 ${getUpdateColor(update.type)}`}>
                    <Icon name={getUpdateIcon(update.type)} size={12} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary">
                      {update.title}
                    </p>
                    <p className="text-xs text-text-secondary mt-1">
                      {update.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Security Information */}
        <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="Lock" size={16} color="white" />
            </div>
            <div>
              <h4 className="font-medium text-text-primary mb-2">
                Connexion Sécurisée
              </h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                Vos données sont protégées par un chiffrement SSL/TLS et nos serveurs respectent les normes RGPD européennes.
              </p>
              <div className="flex items-center space-x-4 mt-3">
                <div className="flex items-center space-x-1">
                  <Icon name="Shield" size={14} className="text-success" />
                  <span className="text-xs text-success font-medium">SSL Sécurisé</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="CheckCircle" size={14} className="text-success" />
                  <span className="text-xs text-success font-medium">RGPD Conforme</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Support Information */}
        <div className="text-center">
          <p className="text-sm text-text-secondary mb-2">
            Besoin d'aide ?
          </p>
          <div className="flex items-center justify-center space-x-4">
            <a
              href="mailto:support@concoursrp.fr"
              className="flex items-center space-x-1 text-sm text-primary hover:text-primary-700 transition-colors duration-200"
            >
              <Icon name="Mail" size={14} />
              <span>Support</span>
            </a>
            <span className="text-text-muted">•</span>
            <a
              href="#"
              className="flex items-center space-x-1 text-sm text-primary hover:text-primary-700 transition-colors duration-200"
            >
              <Icon name="FileText" size={14} />
              <span>Documentation</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginBenefits;