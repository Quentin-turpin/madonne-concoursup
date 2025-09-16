import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginFooter = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'Politique de Confidentialité', href: '#' },
    { label: 'Conditions d\'Utilisation', href: '#' },
    { label: 'Support Technique', href: 'mailto:support@concoursrp.fr' },
    { label: 'À Propos', href: '#' }
  ];

  const securityBadges = [
    { icon: 'Shield', label: 'SSL Sécurisé', color: 'text-success' },
    { icon: 'Lock', label: 'RGPD Conforme', color: 'text-primary' },
    { icon: 'CheckCircle', label: 'Certifié ISO', color: 'text-accent' }
  ];

  return (
    <footer className="w-full bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Trophy" size={16} color="white" />
              </div>
              <span className="font-heading font-semibold text-text-primary">
                ConcoursRP Manager
              </span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Plateforme professionnelle de gestion des concours RP avec des outils avancés d'évaluation et d'administration.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="mailto:contact@concoursrp.fr"
                className="flex items-center space-x-1 text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
              >
                <Icon name="Mail" size={14} />
                <span>contact@concoursrp.fr</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-medium text-text-primary">Liens Utiles</h3>
            <ul className="space-y-2">
              {footerLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Security & Compliance */}
          <div className="space-y-4">
            <h3 className="font-medium text-text-primary">Sécurité & Conformité</h3>
            <div className="space-y-3">
              {securityBadges.map((badge, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Icon name={badge.icon} size={16} className={badge.color} />
                  <span className="text-sm text-text-secondary">{badge.label}</span>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <p className="text-xs text-text-muted">
                Hébergé en France • Données chiffrées • Conforme RGPD
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <p className="text-sm text-text-secondary">
                © {currentYear} ConcoursRP Manager. Tous droits réservés.
              </p>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-xs text-text-secondary">Tous les systèmes opérationnels</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="MapPin" size={12} className="text-text-muted" />
                <span className="text-xs text-text-muted">France</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default LoginFooter;