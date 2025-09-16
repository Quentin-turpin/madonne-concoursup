import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CompetitionHeader from './components/CompetitionHeader';
import ModuleProgressBar from './components/ModuleProgressBar';
import QCMModule from './components/QCMModule';
import OpenQuestionModule from './components/OpenQuestionModule';
import FileUploadModule from './components/FileUploadModule';
import NavigationControls from './components/NavigationControls';
import ModuleOverviewSidebar from './components/ModuleOverviewSidebar';

const CandidateCompetitionInterface = () => {
  const navigate = useNavigate();
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [completedModules, setCompletedModules] = useState([]);
  const [responses, setResponses] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(7200); // 2 hours
  const [autoSaveStatus, setAutoSaveStatus] = useState('saved');
  const [isConnected, setIsConnected] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Mock competition data
  const competitionData = {
    id: "comp-001",
    title: "Concours RP - Gendarmerie Nationale",
    candidateName: "Marie Dubois",
    candidateId: "CAND-2024-001",
    modules: [
      {
        id: "mod-001",
        title: "Connaissances générales",
        type: "qcm",
        description: "Évaluez vos connaissances sur les procédures de base et la réglementation.",
        estimatedTime: "30 min",
        questions: [
          {
            id: "q1",
            text: "Quelle est la procédure standard lors d\'un contrôle routier ?",
            description: "Sélectionnez la réponse la plus appropriée selon le protocole officiel.",
            options: [
              {
                id: "opt1",
                text: "Demander immédiatement les papiers du véhicule",
                description: "Approche directe sans préambule"
              },
              {
                id: "opt2",
                text: "Se présenter, expliquer le motif du contrôle, puis demander les documents",
                description: "Approche protocolaire recommandée"
              },
              {
                id: "opt3",
                text: "Vérifier d'abord l'état du véhicule",
                description: "Inspection visuelle préalable"
              }
            ]
          },
          {
            id: "q2",
            text: "En cas de refus d'obtempérer, quelle est la première action à entreprendre ?",
            options: [
              {
                id: "opt1",
                text: "Utiliser la force immédiatement"
              },
              {
                id: "opt2",
                text: "Appeler des renforts"
              },
              {
                id: "opt3",
                text: "Tenter la désescalade verbale"
              }
            ]
          }
        ]
      },
      {
        id: "mod-002",
        title: "Analyse de situation",
        type: "open",
        description: "Analysez les scénarios présentés et proposez des solutions adaptées.",
        estimatedTime: "45 min",
        questions: [
          {
            id: "q1",
            text: "Vous êtes en patrouille et vous recevez un appel concernant une dispute familiale. Décrivez votre approche.",
            description: "Détaillez les étapes de votre intervention, les précautions à prendre et les ressources que vous pourriez mobiliser.",
            minWords: 100,
            maxWords: 300
          },
          {
            id: "q2",
            text: "Un accident de la route implique plusieurs véhicules sur une route départementale. Organisez votre intervention.",
            description: "Expliquez la priorisation des actions, la gestion du trafic et la coordination avec les autres services.",
            minWords: 150,
            maxWords: 400
          }
        ]
      },
      {
        id: "mod-003",
        title: "Documents et preuves",
        type: "file",
        description: "Téléchargez les documents demandés pour compléter votre dossier de candidature.",
        estimatedTime: "15 min",
        questions: [
          {
            id: "q1",
            text: "Téléchargez votre CV actualisé",
            description: "Format PDF uniquement, maximum 2MB",
            allowedTypes: ["pdf"],
            maxFileSize: 2,
            maxFiles: 1
          },
          {
            id: "q2",
            text: "Joignez vos diplômes et certifications",
            description: "Formats acceptés: PDF, JPG, PNG. Maximum 5MB par fichier.",
            allowedTypes: ["pdf", "jpg", "jpeg", "png"],
            maxFileSize: 5,
            maxFiles: 5
          }
        ]
      }
    ]
  };

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Auto-save functionality
  useEffect(() => {
    if (hasUnsavedChanges) {
      setAutoSaveStatus('saving');
      const saveTimer = setTimeout(() => {
        // Simulate save to server
        localStorage.setItem('competition-responses', JSON.stringify(responses));
        setAutoSaveStatus('saved');
        setHasUnsavedChanges(false);
      }, 1000);

      return () => clearTimeout(saveTimer);
    }
  }, [responses, hasUnsavedChanges]);

  // Load saved responses on mount
  useEffect(() => {
    const savedResponses = localStorage.getItem('competition-responses');
    if (savedResponses) {
      setResponses(JSON.parse(savedResponses));
    }
  }, []);

  // Connection status simulation
  useEffect(() => {
    const connectionCheck = setInterval(() => {
      // Simulate occasional connection issues
      setIsConnected(Math.random() > 0.1);
    }, 30000);

    return () => clearInterval(connectionCheck);
  }, []);

  const handleResponseChange = (moduleId, moduleResponses) => {
    setResponses(prev => ({
      ...prev,
      [moduleId]: moduleResponses
    }));
    setHasUnsavedChanges(true);
  };

  const handleSave = (moduleId, moduleResponses) => {
    setResponses(prev => ({
      ...prev,
      [moduleId]: moduleResponses
    }));
    setHasUnsavedChanges(true);
  };

  const handleModuleSelect = (moduleIndex) => {
    if (hasUnsavedChanges) {
      if (!window.confirm('Vous avez des modifications non sauvegardées. Continuer ?')) {
        return;
      }
    }
    setCurrentModuleIndex(moduleIndex);
    setSidebarOpen(false);
  };

  const handleNext = () => {
    if (currentModuleIndex < competitionData.modules.length - 1) {
      // Mark current module as completed if it has responses
      const currentModule = competitionData.modules[currentModuleIndex];
      if (responses[currentModule.id] && Object.keys(responses[currentModule.id]).length > 0) {
        setCompletedModules(prev => [...new Set([...prev, currentModuleIndex])]);
      }
      setCurrentModuleIndex(currentModuleIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentModuleIndex > 0) {
      setCurrentModuleIndex(currentModuleIndex - 1);
    }
  };

  const handleSubmit = () => {
    // Mark all modules as completed
    setCompletedModules(competitionData.modules.map((_, index) => index));
    
    // Save final responses
    localStorage.setItem('competition-responses', JSON.stringify(responses));
    localStorage.setItem('competition-submitted', 'true');
    
    // Redirect to success page or results
    alert('Votre évaluation a été soumise avec succès !');
    navigate('/competition-details-registration');
  };

  const handleAutoSubmit = () => {
    alert('Temps écoulé ! Votre évaluation a été soumise automatiquement.');
    handleSubmit();
  };

  const canGoNext = () => {
    const currentModule = competitionData.modules[currentModuleIndex];
    const moduleResponses = responses[currentModule.id];
    
    // Allow navigation even without complete responses for better UX
    return currentModuleIndex < competitionData.modules.length - 1;
  };

  const canGoPrevious = () => {
    return currentModuleIndex > 0;
  };

  const renderCurrentModule = () => {
    const currentModule = competitionData.modules[currentModuleIndex];
    
    switch (currentModule.type) {
      case 'qcm':
        return (
          <QCMModule
            module={currentModule}
            responses={responses}
            onResponseChange={handleResponseChange}
            onSave={handleSave}
            autoSaveStatus={autoSaveStatus}
          />
        );
      case 'open':
        return (
          <OpenQuestionModule
            module={currentModule}
            responses={responses}
            onResponseChange={handleResponseChange}
            onSave={handleSave}
            autoSaveStatus={autoSaveStatus}
          />
        );
      case 'file':
        return (
          <FileUploadModule
            module={currentModule}
            responses={responses}
            onResponseChange={handleResponseChange}
            onSave={handleSave}
            autoSaveStatus={autoSaveStatus}
          />
        );
      default:
        return <div>Type de module non supporté</div>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <CompetitionHeader
        competitionTitle={competitionData.title}
        candidateName={competitionData.candidateName}
        timeRemaining={timeRemaining}
        isConnected={isConnected}
      />

      {/* Progress Bar */}
      <ModuleProgressBar
        modules={competitionData.modules}
        currentModuleIndex={currentModuleIndex}
        completedModules={completedModules}
        onModuleSelect={handleModuleSelect}
      />

      {/* Main Content */}
      <main className="pb-20">
        {renderCurrentModule()}
      </main>

      {/* Navigation Controls */}
      <NavigationControls
        currentModuleIndex={currentModuleIndex}
        totalModules={competitionData.modules.length}
        canGoNext={canGoNext()}
        canGoPrevious={canGoPrevious()}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onSubmit={handleSubmit}
        isLastModule={currentModuleIndex === competitionData.modules.length - 1}
        hasUnsavedChanges={hasUnsavedChanges}
      />

      {/* Module Overview Sidebar */}
      <ModuleOverviewSidebar
        modules={competitionData.modules}
        currentModuleIndex={currentModuleIndex}
        completedModules={completedModules}
        responses={responses}
        onModuleSelect={handleModuleSelect}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
    </div>
  );
};

export default CandidateCompetitionInterface;