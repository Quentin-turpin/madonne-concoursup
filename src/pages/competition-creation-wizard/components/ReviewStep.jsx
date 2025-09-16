import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ReviewStep = ({ formData, onSubmit, isSubmitting }) => {
  const [expandedSections, setExpandedSections] = useState({
    basic: true,
    modules: false,
    scheduling: false,
    branding: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return 'Non configuré';
    const date = new Date(dateTimeString);
    return date.toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getThemeName = (themeId) => {
    const themes = {
      'police': 'Police',
      'medical': 'Médical',
      'justice': 'Justice',
      'pompiers': 'Pompiers',
      'militaire': 'Militaire',
      'civil': 'Civil'
    };
    return themes[themeId] || themeId;
  };

  const getModuleTypeName = (type) => {
    const types = {
      'qcm': 'QCM',
      'open': 'Question Ouverte',
      'scenario': 'Scénario RP',
      'file': 'Upload de Fichier',
      'audio': 'Évaluation Audio'
    };
    return types[type] || type;
  };

  const calculateTotalPoints = () => {
    return (formData.modules || []).reduce((total, module) => total + (module.points || 0), 0);
  };

  const calculateTotalTime = () => {
    return (formData.modules || []).reduce((total, module) => total + (module.timeLimit || 0), 0);
  };

  const validateForm = () => {
    const errors = [];
    
    if (!formData.title) errors.push('Titre de la compétition requis');
    if (!formData.description) errors.push('Description requise');
    if (!formData.theme) errors.push('Thème requis');
    if (!formData.visibility) errors.push('Visibilité requise');
    if (!formData.modules || formData.modules.length === 0) errors.push('Au moins un module requis');
    if (!formData.registrationStart) errors.push('Date de début d\'inscription requise');
    if (!formData.registrationEnd) errors.push('Date de fin d\'inscription requise');
    if (!formData.competitionStart) errors.push('Date de début de compétition requise');
    if (!formData.competitionEnd) errors.push('Date de fin de compétition requise');
    
    return errors;
  };

  const validationErrors = validateForm();
  const isValid = validationErrors.length === 0;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-surface rounded-lg shadow-sm border border-border p-6">
        <div className="mb-6">
          <h2 className="text-xl font-heading font-semibold text-text-primary mb-2">
            Révision et Validation
          </h2>
          <p className="text-text-secondary">
            Vérifiez tous les paramètres avant de créer votre compétition
          </p>
        </div>

        {/* Validation Errors */}
        {!isValid && (
          <div className="mb-6 p-4 bg-error-50 border border-error-100 rounded-lg">
            <div className="flex items-center mb-2">
              <Icon name="AlertTriangle" size={20} className="text-error mr-2" />
              <h3 className="font-medium text-error">Erreurs de Validation</h3>
            </div>
            <ul className="text-sm text-error space-y-1">
              {validationErrors.map((error, index) => (
                <li key={index} className="flex items-center">
                  <Icon name="X" size={14} className="mr-2" />
                  {error}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-4">
          {/* Basic Information */}
          <div className="border border-border rounded-lg">
            <button
              onClick={() => toggleSection('basic')}
              className="w-full flex items-center justify-between p-4 hover:bg-secondary-50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-3">
                <Icon name="Info" size={20} className="text-primary" />
                <h3 className="font-medium text-text-primary">Informations de Base</h3>
              </div>
              <Icon
                name={expandedSections.basic ? "ChevronUp" : "ChevronDown"}
                size={20}
                className="text-text-muted"
              />
            </button>
            
            {expandedSections.basic && (
              <div className="p-4 border-t border-border bg-secondary-50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Titre</label>
                    <p className="text-text-primary">{formData.title || 'Non défini'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Code</label>
                    <p className="text-text-primary font-mono">{formData.code || 'Non défini'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Thème</label>
                    <p className="text-text-primary">{getThemeName(formData.theme)}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Visibilité</label>
                    <p className="text-text-primary capitalize">{formData.visibility || 'Non définie'}</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium text-text-secondary">Description</label>
                    <p className="text-text-primary text-sm">
                      {formData.description ? 
                        formData.description.replace(/<[^>]*>/g, '').substring(0, 200) + '...' :
                        'Non définie'
                      }
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Assessment Modules */}
          <div className="border border-border rounded-lg">
            <button
              onClick={() => toggleSection('modules')}
              className="w-full flex items-center justify-between p-4 hover:bg-secondary-50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-3">
                <Icon name="Package" size={20} className="text-primary" />
                <h3 className="font-medium text-text-primary">
                  Modules d'Évaluation ({(formData.modules || []).length})
                </h3>
              </div>
              <Icon
                name={expandedSections.modules ? "ChevronUp" : "ChevronDown"}
                size={20}
                className="text-text-muted"
              />
            </button>
            
            {expandedSections.modules && (
              <div className="p-4 border-t border-border bg-secondary-50">
                {(formData.modules || []).length === 0 ? (
                  <p className="text-text-muted text-center py-4">Aucun module configuré</p>
                ) : (
                  <div className="space-y-3">
                    {formData.modules.map((module, index) => (
                      <div key={module.id} className="bg-surface rounded-lg p-3 border border-border">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <span className="text-sm font-medium text-text-secondary">
                              #{index + 1}
                            </span>
                            <div>
                              <h4 className="font-medium text-text-primary">{module.title}</h4>
                              <p className="text-sm text-text-secondary">
                                {getModuleTypeName(module.type)} • {module.points} pts • {module.timeLimit} min
                              </p>
                            </div>
                          </div>
                          {module.required && (
                            <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                              Obligatoire
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                    <div className="flex justify-between text-sm font-medium text-text-primary pt-2 border-t border-border">
                      <span>Total: {calculateTotalPoints()} points</span>
                      <span>Durée: {calculateTotalTime()} minutes</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Scheduling */}
          <div className="border border-border rounded-lg">
            <button
              onClick={() => toggleSection('scheduling')}
              className="w-full flex items-center justify-between p-4 hover:bg-secondary-50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-3">
                <Icon name="Calendar" size={20} className="text-primary" />
                <h3 className="font-medium text-text-primary">Planification</h3>
              </div>
              <Icon
                name={expandedSections.scheduling ? "ChevronUp" : "ChevronDown"}
                size={20}
                className="text-text-muted"
              />
            </button>
            
            {expandedSections.scheduling && (
              <div className="p-4 border-t border-border bg-secondary-50">
                <div className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Début Inscriptions</label>
                      <p className="text-text-primary text-sm">{formatDateTime(formData.registrationStart)}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Fin Inscriptions</label>
                      <p className="text-text-primary text-sm">{formatDateTime(formData.registrationEnd)}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Début Compétition</label>
                      <p className="text-text-primary text-sm">{formatDateTime(formData.competitionStart)}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Fin Compétition</label>
                      <p className="text-text-primary text-sm">{formatDateTime(formData.competitionEnd)}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Publication Résultats</label>
                    <p className="text-text-primary text-sm">{formatDateTime(formData.resultsPublication)}</p>
                  </div>
                  {formData.isRecurring && (
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Cycles Récurrents</label>
                      <p className="text-text-primary text-sm">
                        {(formData.recurringCycles || []).length} cycle{(formData.recurringCycles || []).length !== 1 ? 's' : ''} configuré{(formData.recurringCycles || []).length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Branding */}
          <div className="border border-border rounded-lg">
            <button
              onClick={() => toggleSection('branding')}
              className="w-full flex items-center justify-between p-4 hover:bg-secondary-50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-3">
                <Icon name="Palette" size={20} className="text-primary" />
                <h3 className="font-medium text-text-primary">Image de Marque</h3>
              </div>
              <Icon
                name={expandedSections.branding ? "ChevronUp" : "ChevronDown"}
                size={20}
                className="text-text-muted"
              />
            </button>
            
            {expandedSections.branding && (
              <div className="p-4 border-t border-border bg-secondary-50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Logo</label>
                    {formData.logo ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 border border-border rounded">
                          <Image
                            src={formData.logo}
                            alt="Logo"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <span className="text-text-primary text-sm">Logo téléchargé</span>
                      </div>
                    ) : (
                      <p className="text-text-primary text-sm">Aucun logo</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Palette de Couleurs</label>
                    <div className="flex items-center space-x-2">
                      {formData.colors && (
                        <>
                          <div
                            className="w-4 h-4 rounded-full border border-border"
                            style={{ backgroundColor: formData.colors.primary }}
                          />
                          <div
                            className="w-4 h-4 rounded-full border border-border"
                            style={{ backgroundColor: formData.colors.secondary }}
                          />
                          <div
                            className="w-4 h-4 rounded-full border border-border"
                            style={{ backgroundColor: formData.colors.accent }}
                          />
                        </>
                      )}
                      <span className="text-text-primary text-sm capitalize">
                        {formData.colorScheme || 'Défaut'}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Organisation</label>
                    <p className="text-text-primary text-sm">{formData.organization || 'Non définie'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Slogan</label>
                    <p className="text-text-primary text-sm">{formData.slogan || 'Non défini'}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
          <div className="text-sm text-text-secondary">
            {isValid ? (
              <span className="flex items-center text-success">
                <Icon name="CheckCircle" size={16} className="mr-2" />
                Configuration valide
              </span>
            ) : (
              <span className="flex items-center text-error">
                <Icon name="AlertTriangle" size={16} className="mr-2" />
                {validationErrors.length} erreur{validationErrors.length !== 1 ? 's' : ''} à corriger
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={() => window.print()}
              iconName="Printer"
              iconSize={16}
            >
              Imprimer le Résumé
            </Button>
            <Button
              variant="primary"
              onClick={onSubmit}
              disabled={!isValid || isSubmitting}
              loading={isSubmitting}
              iconName="Check"
              iconPosition="right"
            >
              {isSubmitting ? 'Création en cours...' : 'Créer la Compétition'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewStep;