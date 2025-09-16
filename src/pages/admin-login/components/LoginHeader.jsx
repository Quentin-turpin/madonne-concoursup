import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LoginHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="w-full bg-surface border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Trophy" size={24} color="white" />
              </div>
              <div>
                <h1 className="text-xl font-heading font-bold text-text-primary">
                  ConcoursRP Manager
                </h1>
                <p className="text-xs text-text-secondary">
                  Plateforme de gestion des concours RP
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => navigate('/competition-details-registration')}
              className="flex items-center space-x-2 text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              <Icon name="Info" size={16} />
              <span>Concours Publics</span>
            </button>
            
            <div className="h-4 w-px bg-border"></div>
            
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <Icon name="Globe" size={14} className="text-text-secondary" />
                <span className="text-xs text-text-secondary">FR</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Shield" size={14} className="text-success" />
                <span className="text-xs text-success">Sécurisé</span>
              </div>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/competition-details-registration')}
              iconName="ArrowLeft"
              iconSize={16}
            >
              Retour
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default LoginHeader;