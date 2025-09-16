import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SchedulingStep = ({ formData, updateFormData }) => {
  const [showRecurringOptions, setShowRecurringOptions] = useState(false);

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const handleDateTimeChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const addRecurringCycle = () => {
    const cycles = formData.recurringCycles || [];
    const newCycle = {
      id: Date.now(),
      name: `Cycle ${cycles.length + 1}`,
      startDate: '',
      endDate: '',
      registrationStart: '',
      registrationEnd: ''
    };
    updateFormData({ recurringCycles: [...cycles, newCycle] });
  };

  const updateRecurringCycle = (cycleId, updates) => {
    const cycles = formData.recurringCycles || [];
    const updatedCycles = cycles.map(cycle =>
      cycle.id === cycleId ? { ...cycle, ...updates } : cycle
    );
    updateFormData({ recurringCycles: updatedCycles });
  };

  const removeRecurringCycle = (cycleId) => {
    const cycles = formData.recurringCycles || [];
    const updatedCycles = cycles.filter(cycle => cycle.id !== cycleId);
    updateFormData({ recurringCycles: updatedCycles });
  };

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return '';
    const date = new Date(dateTimeString);
    return date.toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-surface rounded-lg shadow-sm border border-border p-6">
        <div className="mb-6">
          <h2 className="text-xl font-heading font-semibold text-text-primary mb-2">
            Planification
          </h2>
          <p className="text-text-secondary">
            Configurez les dates et horaires de votre compétition
          </p>
        </div>

        <div className="space-y-8">
          {/* Registration Period */}
          <div>
            <h3 className="text-lg font-heading font-medium text-text-primary mb-4 flex items-center">
              <Icon name="UserPlus" size={20} className="mr-2 text-primary" />
              Période d'Inscription
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Début des Inscriptions
                </label>
                <Input
                  type="datetime-local"
                  value={formData.registrationStart || ''}
                  onChange={(e) => handleDateTimeChange('registrationStart', e.target.value)}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Fin des Inscriptions
                </label>
                <Input
                  type="datetime-local"
                  value={formData.registrationEnd || ''}
                  onChange={(e) => handleDateTimeChange('registrationEnd', e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Competition Period */}
          <div>
            <h3 className="text-lg font-heading font-medium text-text-primary mb-4 flex items-center">
              <Icon name="Calendar" size={20} className="mr-2 text-primary" />
              Période de Compétition
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Début de la Compétition
                </label>
                <Input
                  type="datetime-local"
                  value={formData.competitionStart || ''}
                  onChange={(e) => handleDateTimeChange('competitionStart', e.target.value)}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Fin de la Compétition
                </label>
                <Input
                  type="datetime-local"
                  value={formData.competitionEnd || ''}
                  onChange={(e) => handleDateTimeChange('competitionEnd', e.target.value)}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Results Publication */}
          <div>
            <h3 className="text-lg font-heading font-medium text-text-primary mb-4 flex items-center">
              <Icon name="Award" size={20} className="mr-2 text-primary" />
              Publication des Résultats
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Date de Publication
                </label>
                <Input
                  type="datetime-local"
                  value={formData.resultsPublication || ''}
                  onChange={(e) => handleDateTimeChange('resultsPublication', e.target.value)}
                  className="w-full"
                />
              </div>
              <div className="flex items-center space-x-2 pt-6">
                <input
                  type="checkbox"
                  id="autoPublish"
                  checked={formData.autoPublishResults || false}
                  onChange={(e) => handleInputChange('autoPublishResults', e.target.checked)}
                  className="rounded border-border"
                />
                <label htmlFor="autoPublish" className="text-sm text-text-primary">
                  Publication automatique
                </label>
              </div>
            </div>
          </div>

          {/* Time Zone */}
          <div>
            <h3 className="text-lg font-heading font-medium text-text-primary mb-4 flex items-center">
              <Icon name="Globe" size={20} className="mr-2 text-primary" />
              Fuseau Horaire
            </h3>
            <div className="max-w-md">
              <select
                value={formData.timezone || 'Europe/Paris'}
                onChange={(e) => handleInputChange('timezone', e.target.value)}
                className="w-full p-3 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="Europe/Paris">Europe/Paris (UTC+1)</option>
                <option value="Europe/London">Europe/London (UTC+0)</option>
                <option value="America/New_York">America/New_York (UTC-5)</option>
                <option value="America/Los_Angeles">America/Los_Angeles (UTC-8)</option>
                <option value="Asia/Tokyo">Asia/Tokyo (UTC+9)</option>
              </select>
            </div>
          </div>

          {/* Recurring Competitions */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-heading font-medium text-text-primary flex items-center">
                <Icon name="Repeat" size={20} className="mr-2 text-primary" />
                Compétitions Récurrentes
              </h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowRecurringOptions(!showRecurringOptions)}
                iconName={showRecurringOptions ? "ChevronUp" : "ChevronDown"}
                iconPosition="right"
              >
                {showRecurringOptions ? 'Masquer' : 'Configurer'}
              </Button>
            </div>

            {showRecurringOptions && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isRecurring"
                    checked={formData.isRecurring || false}
                    onChange={(e) => handleInputChange('isRecurring', e.target.checked)}
                    className="rounded border-border"
                  />
                  <label htmlFor="isRecurring" className="text-sm text-text-primary">
                    Activer les cycles récurrents
                  </label>
                </div>

                {formData.isRecurring && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-text-primary">Cycles Configurés</h4>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={addRecurringCycle}
                        iconName="Plus"
                        iconSize={16}
                      >
                        Ajouter un Cycle
                      </Button>
                    </div>

                    {(formData.recurringCycles || []).map((cycle) => (
                      <div key={cycle.id} className="p-4 border border-border rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <Input
                            type="text"
                            value={cycle.name}
                            onChange={(e) => updateRecurringCycle(cycle.id, { name: e.target.value })}
                            placeholder="Nom du cycle"
                            className="max-w-xs"
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeRecurringCycle(cycle.id)}
                            iconName="Trash2"
                            iconSize={16}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-medium text-text-secondary mb-1">
                              Début du Cycle
                            </label>
                            <Input
                              type="datetime-local"
                              value={cycle.startDate}
                              onChange={(e) => updateRecurringCycle(cycle.id, { startDate: e.target.value })}
                              className="w-full"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-text-secondary mb-1">
                              Fin du Cycle
                            </label>
                            <Input
                              type="datetime-local"
                              value={cycle.endDate}
                              onChange={(e) => updateRecurringCycle(cycle.id, { endDate: e.target.value })}
                              className="w-full"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Schedule Summary */}
          <div className="bg-secondary-50 rounded-lg p-4">
            <h4 className="font-medium text-text-primary mb-3 flex items-center">
              <Icon name="Clock" size={16} className="mr-2" />
              Résumé de la Planification
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Inscriptions:</span>
                <span className="text-text-primary">
                  {formData.registrationStart && formData.registrationEnd
                    ? `${formatDateTime(formData.registrationStart)} - ${formatDateTime(formData.registrationEnd)}`
                    : 'Non configuré'
                  }
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Compétition:</span>
                <span className="text-text-primary">
                  {formData.competitionStart && formData.competitionEnd
                    ? `${formatDateTime(formData.competitionStart)} - ${formatDateTime(formData.competitionEnd)}`
                    : 'Non configuré'
                  }
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Résultats:</span>
                <span className="text-text-primary">
                  {formData.resultsPublication
                    ? formatDateTime(formData.resultsPublication)
                    : 'Non configuré'
                  }
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchedulingStep;