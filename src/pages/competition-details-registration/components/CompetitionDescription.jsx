import React from 'react';
import Icon from '../../../components/AppIcon';

const CompetitionDescription = ({ competition }) => {
  const assessmentModules = [
    {
      id: 1,
      title: "QCM - Connaissances Générales",
      type: "QCM",
      duration: "30 minutes",
      points: 20,
      description: "Questions à choix multiples sur les connaissances de base du RP",
      icon: "CheckSquare"
    },
    {
      id: 2,
      title: "Analyse de Scénario",
      type: "Rédaction",
      duration: "45 minutes",
      points: 30,
      description: "Analyse d\'une situation RP complexe avec proposition de solutions",
      icon: "FileText"
    },
    {
      id: 3,
      title: "Jeu de Rôle Pratique",
      type: "Audio/Vidéo",
      duration: "20 minutes",
      points: 25,
      description: "Mise en situation pratique avec enregistrement audio ou vidéo",
      icon: "Video"
    },
    {
      id: 4,
      title: "Analyse d\'Image",
      type: "Analyse",
      duration: "15 minutes",
      points: 15,
      description: "Interprétation et analyse d\'une situation à partir d\'une image",
      icon: "Image"
    }
  ];

  const getModuleTypeColor = (type) => {
    switch (type) {
      case 'QCM':
        return 'bg-primary-50 text-primary border-primary-100';
      case 'Rédaction':
        return 'bg-success-50 text-success border-success-100';
      case 'Audio/Vidéo':
        return 'bg-warning-50 text-warning border-warning-100';
      case 'Analyse':
        return 'bg-accent-50 text-accent border-accent-100';
      default:
        return 'bg-secondary-50 text-secondary border-secondary-100';
    }
  };

  return (
    <div className="space-y-8">
      {/* Description */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <h2 className="text-xl font-heading font-semibold text-text-primary mb-4">
          Description du Concours
        </h2>
        <div 
          className="prose prose-sm max-w-none text-text-secondary"
          dangerouslySetInnerHTML={{ __html: competition.description }}
        />
      </div>

      {/* Assessment Modules */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <h2 className="text-xl font-heading font-semibold text-text-primary mb-4">
          Modules d'Évaluation
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {assessmentModules.map((module) => (
            <div
              key={module.id}
              className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                    <Icon name={module.icon} size={20} className="text-primary" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-text-primary text-sm">
                      {module.title}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getModuleTypeColor(module.type)}`}>
                      {module.type}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm mb-3">
                    {module.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-text-muted">
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={12} />
                      <span>{module.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Star" size={12} />
                      <span>{module.points} points</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Eligibility & Criteria */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-surface rounded-lg border border-border p-6">
          <h2 className="text-lg font-heading font-semibold text-text-primary mb-4">
            Critères d'Éligibilité
          </h2>
          <ul className="space-y-2 text-text-secondary">
            <li className="flex items-center space-x-2">
              <Icon name="Check" size={16} className="text-success flex-shrink-0" />
              <span className="text-sm">Âge minimum : 18 ans</span>
            </li>
            <li className="flex items-center space-x-2">
              <Icon name="Check" size={16} className="text-success flex-shrink-0" />
              <span className="text-sm">Expérience RP : 6 mois minimum</span>
            </li>
            <li className="flex items-center space-x-2">
              <Icon name="Check" size={16} className="text-success flex-shrink-0" />
              <span className="text-sm">Compte Discord actif</span>
            </li>
            <li className="flex items-center space-x-2">
              <Icon name="Check" size={16} className="text-success flex-shrink-0" />
              <span className="text-sm">Disponibilité pendant la période d'évaluation</span>
            </li>
          </ul>
        </div>

        <div className="bg-surface rounded-lg border border-border p-6">
          <h2 className="text-lg font-heading font-semibold text-text-primary mb-4">
            Critères d'Évaluation
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Connaissances théoriques</span>
              <span className="text-sm font-medium text-text-primary">25%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Capacité d'analyse</span>
              <span className="text-sm font-medium text-text-primary">30%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Performance pratique</span>
              <span className="text-sm font-medium text-text-primary">35%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Créativité</span>
              <span className="text-sm font-medium text-text-primary">10%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitionDescription;