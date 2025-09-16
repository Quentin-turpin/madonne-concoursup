import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AssessmentModulesStep = ({ formData, updateFormData }) => {
  const [selectedModule, setSelectedModule] = useState(null);
  const [showModuleConfig, setShowModuleConfig] = useState(false);

  const moduleTypes = [
    {
      id: 'qcm',
      name: 'QCM',
      description: 'Questions à choix multiples avec correction automatique',
      icon: 'CheckSquare',
      color: 'text-blue-600'
    },
    {
      id: 'open',
      name: 'Question Ouverte',
      description: 'Réponse libre avec correction manuelle',
      icon: 'Edit3',
      color: 'text-green-600'
    },
    {
      id: 'scenario',
      name: 'Scénario RP',
      description: 'Analyse de situation de jeu de rôle',
      icon: 'Users',
      color: 'text-purple-600'
    },
    {
      id: 'file',
      name: 'Upload de Fichier',
      description: 'Téléchargement de documents ou médias',
      icon: 'Upload',
      color: 'text-orange-600'
    },
    {
      id: 'audio',
      name: 'Évaluation Audio',
      description: 'Enregistrement vocal ou analyse audio',
      icon: 'Mic',
      color: 'text-red-600'
    }
  ];

  const modules = formData.modules || [];

  const addModule = (moduleType) => {
    const newModule = {
      id: Date.now(),
      type: moduleType.id,
      name: moduleType.name,
      title: `Module ${moduleType.name}`,
      description: '',
      timeLimit: 30,
      points: 20,
      required: true,
      config: {}
    };

    const updatedModules = [...modules, newModule];
    updateFormData({ modules: updatedModules });
    setSelectedModule(newModule);
    setShowModuleConfig(true);
  };

  const updateModule = (moduleId, updates) => {
    const updatedModules = modules.map(module =>
      module.id === moduleId ? { ...module, ...updates } : module
    );
    updateFormData({ modules: updatedModules });
    
    if (selectedModule && selectedModule.id === moduleId) {
      setSelectedModule({ ...selectedModule, ...updates });
    }
  };

  const removeModule = (moduleId) => {
    const updatedModules = modules.filter(module => module.id !== moduleId);
    updateFormData({ modules: updatedModules });
    
    if (selectedModule && selectedModule.id === moduleId) {
      setSelectedModule(null);
      setShowModuleConfig(false);
    }
  };

  const moveModule = (moduleId, direction) => {
    const currentIndex = modules.findIndex(m => m.id === moduleId);
    if (
      (direction === 'up' && currentIndex > 0) ||
      (direction === 'down' && currentIndex < modules.length - 1)
    ) {
      const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
      const updatedModules = [...modules];
      [updatedModules[currentIndex], updatedModules[newIndex]] = 
      [updatedModules[newIndex], updatedModules[currentIndex]];
      updateFormData({ modules: updatedModules });
    }
  };

  const renderModuleConfig = () => {
    if (!selectedModule) return null;

    return (
      <div className="bg-surface rounded-lg shadow-sm border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-heading font-semibold text-text-primary">
            Configuration du Module
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowModuleConfig(false)}
            iconName="X"
            iconSize={16}
          />
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Titre du Module
              </label>
              <Input
                type="text"
                value={selectedModule.title}
                onChange={(e) => updateModule(selectedModule.id, { title: e.target.value })}
                placeholder="Titre du module"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Points Attribués
              </label>
              <Input
                type="number"
                value={selectedModule.points}
                onChange={(e) => updateModule(selectedModule.id, { points: parseInt(e.target.value) })}
                min="1"
                max="100"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description/Instructions
            </label>
            <textarea
              value={selectedModule.description}
              onChange={(e) => updateModule(selectedModule.id, { description: e.target.value })}
              placeholder="Instructions pour les candidats..."
              className="w-full h-24 p-3 border border-border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Temps Limite (minutes)
              </label>
              <Input
                type="number"
                value={selectedModule.timeLimit}
                onChange={(e) => updateModule(selectedModule.id, { timeLimit: parseInt(e.target.value) })}
                min="1"
                max="180"
              />
            </div>
            <div className="flex items-center space-x-2 pt-6">
              <input
                type="checkbox"
                id="required"
                checked={selectedModule.required}
                onChange={(e) => updateModule(selectedModule.id, { required: e.target.checked })}
                className="rounded border-border"
              />
              <label htmlFor="required" className="text-sm text-text-primary">
                Module obligatoire
              </label>
            </div>
          </div>

          {/* Module-specific configuration */}
          {selectedModule.type === 'qcm' && (
            <div className="border-t border-border pt-4">
              <h4 className="font-medium text-text-primary mb-3">Configuration QCM</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Nombre de Questions
                  </label>
                  <Input
                    type="number"
                    value={selectedModule.config.questionCount || 10}
                    onChange={(e) => updateModule(selectedModule.id, {
                      config: { ...selectedModule.config, questionCount: parseInt(e.target.value) }
                    })}
                    min="1"
                    max="50"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="randomOrder"
                    checked={selectedModule.config.randomOrder || false}
                    onChange={(e) => updateModule(selectedModule.id, {
                      config: { ...selectedModule.config, randomOrder: e.target.checked }
                    })}
                    className="rounded border-border"
                  />
                  <label htmlFor="randomOrder" className="text-sm text-text-primary">
                    Ordre aléatoire des questions
                  </label>
                </div>
              </div>
            </div>
          )}

          {selectedModule.type === 'file' && (
            <div className="border-t border-border pt-4">
              <h4 className="font-medium text-text-primary mb-3">Configuration Upload</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Types de Fichiers Acceptés
                  </label>
                  <Input
                    type="text"
                    value={selectedModule.config.acceptedTypes || '.pdf,.doc,.docx,.jpg,.png'}
                    onChange={(e) => updateModule(selectedModule.id, {
                      config: { ...selectedModule.config, acceptedTypes: e.target.value }
                    })}
                    placeholder=".pdf,.doc,.docx,.jpg,.png"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Taille Maximum (MB)
                  </label>
                  <Input
                    type="number"
                    value={selectedModule.config.maxSize || 10}
                    onChange={(e) => updateModule(selectedModule.id, {
                      config: { ...selectedModule.config, maxSize: parseInt(e.target.value) }
                    })}
                    min="1"
                    max="100"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Module Types */}
        <div className="bg-surface rounded-lg shadow-sm border border-border p-6">
          <div className="mb-6">
            <h2 className="text-xl font-heading font-semibold text-text-primary mb-2">
              Types de Modules
            </h2>
            <p className="text-text-secondary">
              Sélectionnez les types d'évaluation pour votre compétition
            </p>
          </div>

          <div className="space-y-3">
            {moduleTypes.map((moduleType) => (
              <button
                key={moduleType.id}
                onClick={() => addModule(moduleType)}
                className="w-full p-4 rounded-lg border border-border hover:border-primary hover:bg-primary-50 transition-all duration-200 text-left"
              >
                <div className="flex items-center space-x-3">
                  <Icon
                    name={moduleType.icon}
                    size={20}
                    className={moduleType.color}
                  />
                  <div className="flex-1">
                    <div className="font-medium text-text-primary">
                      {moduleType.name}
                    </div>
                    <div className="text-sm text-text-secondary">
                      {moduleType.description}
                    </div>
                  </div>
                  <Icon name="Plus" size={16} className="text-text-muted" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Added Modules */}
        <div className="bg-surface rounded-lg shadow-sm border border-border p-6">
          <div className="mb-6">
            <h2 className="text-xl font-heading font-semibold text-text-primary mb-2">
              Modules Configurés
            </h2>
            <p className="text-text-secondary">
              {modules.length} module{modules.length !== 1 ? 's' : ''} ajouté{modules.length !== 1 ? 's' : ''}
            </p>
          </div>

          {modules.length === 0 ? (
            <div className="text-center py-8">
              <Icon name="Package" size={48} className="text-text-muted mx-auto mb-3" />
              <p className="text-text-muted">
                Aucun module configuré
              </p>
              <p className="text-sm text-text-secondary">
                Ajoutez des modules depuis la liste de gauche
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {modules.map((module, index) => (
                <div
                  key={module.id}
                  className="p-4 rounded-lg border border-border hover:border-secondary-300 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="flex flex-col space-y-1">
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => moveModule(module.id, 'up')}
                          disabled={index === 0}
                          iconName="ChevronUp"
                          iconSize={12}
                        />
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => moveModule(module.id, 'down')}
                          disabled={index === modules.length - 1}
                          iconName="ChevronDown"
                          iconSize={12}
                        />
                      </div>
                      <div>
                        <div className="font-medium text-text-primary">
                          {module.title}
                        </div>
                        <div className="text-sm text-text-secondary">
                          {module.points} points • {module.timeLimit} min
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedModule(module);
                          setShowModuleConfig(true);
                        }}
                        iconName="Settings"
                        iconSize={16}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeModule(module.id)}
                        iconName="Trash2"
                        iconSize={16}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Module Configuration Modal */}
      {showModuleConfig && selectedModule && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {renderModuleConfig()}
          </div>
        </div>
      )}
    </div>
  );
};

export default AssessmentModulesStep;