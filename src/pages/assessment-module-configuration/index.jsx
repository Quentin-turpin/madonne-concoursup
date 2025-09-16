import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleContextHeader from 'components/ui/RoleContextHeader';
import AdminNavigationSidebar from 'components/ui/AdminNavigationSidebar';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import ModuleTypeSelector from './components/ModuleTypeSelector';
import QCMConfiguration from './components/QCMConfiguration';
import OpenEndedConfiguration from './components/OpenEndedConfiguration';
import PreviewPanel from './components/PreviewPanel';
import TemplateLibrary from './components/TemplateLibrary';
import ScoringConfiguration from './components/ScoringConfiguration';
import assessmentService from 'utils/assessmentService';

const AssessmentModuleConfiguration = () => {
  const [selectedModule, setSelectedModule] = useState(null);
  const [moduleType, setModuleType] = useState('qcm');
  const [configuration, setConfiguration] = useState({
    qcm: {
      questions: [],
      timeLimit: 60,
      randomizeQuestions: false,
      randomizeOptions: false,
      allowReview: true,
      showResults: false,
      passingScore: 70,
      difficultyWeights: {
        easy: 1,
        medium: 2,
        hard: 3
      }
    },
    openEnded: {
      questions: [],
      timeLimit: 120,
      wordLimit: 500,
      allowFileUpload: false,
      rubric: {
        criteria: [],
        totalPoints: 100
      },
      evaluationGuidelines: []
    },
    scoring: {
      weightedCategories: [],
      bonusPoints: false,
      normalization: 'none',
      passingThreshold: 70
    }
  });
  const [activePanel, setActivePanel] = useState('configuration');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [saveStatus, setSaveStatus] = useState('');
  const [templates, setTemplates] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      const result = await assessmentService.getTemplates();
      if (result?.success) {
        setTemplates(result.data || []);
      }
    } catch (error) {
      console.log('Error loading templates:', error);
    }
  };

  const handleConfigurationChange = (key, value) => {
    setConfiguration(prev => ({
      ...prev,
      [moduleType]: {
        ...prev[moduleType],
        [key]: value
      }
    }));
  };

  const handleScoringChange = (key, value) => {
    setConfiguration(prev => ({
      ...prev,
      scoring: {
        ...prev.scoring,
        [key]: value
      }
    }));
  };

  const handleSaveConfiguration = async () => {
    try {
      setLoading(true);
      setSaveStatus('saving');
      setError(null);

      const configData = {
        moduleType,
        configuration: configuration[moduleType],
        scoring: configuration.scoring
      };

      const result = await assessmentService.saveConfiguration(configData);

      if (result?.success) {
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus(''), 3000);
      } else {
        setError(result?.error || 'Failed to save configuration');
        setSaveStatus('error');
      }
    } catch (error) {
      setError('Failed to save configuration');
      setSaveStatus('error');
      console.log('Error saving configuration:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTestConfiguration = async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await assessmentService.testConfiguration({
        moduleType,
        configuration: configuration[moduleType]
      });

      if (result?.success) {
        setActivePanel('preview');
      } else {
        setError(result?.error || 'Failed to test configuration');
      }
    } catch (error) {
      setError('Failed to test configuration');
      console.log('Error testing configuration:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTemplateApply = (template) => {
    setModuleType(template.moduleType);
    setConfiguration(prev => ({
      ...prev,
      [template.moduleType]: {
        ...prev[template.moduleType],
        ...template.configuration
      }
    }));
    setActivePanel('configuration');
  };

  const handleExportConfiguration = async () => {
    try {
      const result = await assessmentService.exportConfiguration({
        moduleType,
        configuration: configuration[moduleType],
        scoring: configuration.scoring
      });

      if (result?.success) {
        const blob = new Blob([result.data], { type: 'application/json' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `assessment_config_${moduleType}_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        setError(result?.error || 'Failed to export configuration');
      }
    } catch (error) {
      setError('Failed to export configuration');
      console.log('Error exporting configuration:', error);
    }
  };

  const getSaveStatusIcon = () => {
    switch (saveStatus) {
      case 'saving':
        return 'Loader';
      case 'saved':
        return 'CheckCircle';
      case 'error':
        return 'AlertCircle';
      default:
        return 'Save';
    }
  };

  const getSaveStatusColor = () => {
    switch (saveStatus) {
      case 'saving':
        return 'text-warning';
      case 'saved':
        return 'text-success';
      case 'error':
        return 'text-error';
      default:
        return 'text-text-primary';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleContextHeader />
      <AdminNavigationSidebar />
      
      <div className="lg:ml-64 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-heading font-bold text-text-primary">
                  Assessment Module Configuration
                </h1>
                <p className="text-lg text-text-secondary mt-2">
                  Create and customize detailed evaluation frameworks for competition modules
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={handleExportConfiguration}
                  iconName="Download"
                  iconSize={16}
                >
                  Export Config
                </Button>
                <Button
                  variant="outline"
                  onClick={handleTestConfiguration}
                  disabled={loading}
                  iconName="Play"
                  iconSize={16}
                >
                  Test Configuration
                </Button>
                <Button
                  onClick={handleSaveConfiguration}
                  disabled={loading}
                  iconName={getSaveStatusIcon()}
                  iconSize={16}
                  className={getSaveStatusColor()}
                >
                  {saveStatus === 'saving' ? 'Saving...' : 
                   saveStatus === 'saved' ? 'Saved!' : 
                   saveStatus === 'error' ? 'Error' : 'Save Configuration'}
                </Button>
              </div>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="bg-error-50 border border-error-200 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-2">
                <Icon name="AlertCircle" size={16} className="text-error" />
                <p className="text-sm text-error">{error}</p>
                <button 
                  onClick={() => setError(null)}
                  className="ml-auto text-error hover:text-error-700"
                >
                  <Icon name="X" size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="grid grid-cols-12 gap-6">
            {/* Module Type Selector */}
            <div className="col-span-12 lg:col-span-3">
              <ModuleTypeSelector
                selectedType={moduleType}
                onTypeChange={setModuleType}
              />
            </div>

            {/* Configuration Panel */}
            <div className="col-span-12 lg:col-span-6">
              <div className="bg-surface rounded-lg border border-border">
                {/* Panel Tabs */}
                <div className="border-b border-border">
                  <nav className="flex space-x-8 px-6">
                    {[
                      { id: 'configuration', label: 'Configuration', icon: 'Settings' },
                      { id: 'scoring', label: 'Scoring', icon: 'Award' },
                      { id: 'templates', label: 'Templates', icon: 'BookOpen' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActivePanel(tab.id)}
                        className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors duration-200 ${
                          activePanel === tab.id
                            ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
                        }`}
                      >
                        <Icon name={tab.icon} size={16} />
                        <span>{tab.label}</span>
                      </button>
                    ))}
                  </nav>
                </div>

                {/* Panel Content */}
                <div className="p-6">
                  {activePanel === 'configuration' && (
                    <div>
                      {moduleType === 'qcm' && (
                        <QCMConfiguration
                          configuration={configuration.qcm}
                          onChange={handleConfigurationChange}
                        />
                      )}
                      {moduleType === 'openEnded' && (
                        <OpenEndedConfiguration
                          configuration={configuration.openEnded}
                          onChange={handleConfigurationChange}
                        />
                      )}
                    </div>
                  )}

                  {activePanel === 'scoring' && (
                    <ScoringConfiguration
                      configuration={configuration.scoring}
                      onChange={handleScoringChange}
                    />
                  )}

                  {activePanel === 'templates' && (
                    <TemplateLibrary
                      templates={templates}
                      onApplyTemplate={handleTemplateApply}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Preview Panel */}
            <div className="col-span-12 lg:col-span-3">
              <PreviewPanel
                moduleType={moduleType}
                configuration={configuration[moduleType]}
                scoring={configuration.scoring}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentModuleConfiguration;