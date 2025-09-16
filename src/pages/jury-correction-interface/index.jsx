import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleContextHeader from '../../components/ui/RoleContextHeader';
import AuthenticationGate from '../../components/ui/AuthenticationGate';
import CorrectionProgressHeader from './components/CorrectionProgressHeader';
import CandidateListSidebar from './components/CandidateListSidebar';
import QuestionNavigationTabs from './components/QuestionNavigationTabs';
import CandidateResponsePanel from './components/CandidateResponsePanel';
import ScoringRubricPanel from './components/ScoringRubricPanel';

const JuryCorrectionInterface = () => {
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [evaluationStatus, setEvaluationStatus] = useState({});
  const [correctionStats, setCorrectionStats] = useState({
    totalCandidates: 5,
    correctedCandidates: 2
  });
  const navigate = useNavigate();

  const mockQuestions = [
    {
      id: 'q1',
      number: 1,
      title: 'Analyse de situation d\'urgence',
      type: 'open',
      maxPoints: 20,
      timeLimit: 30,
      description: 'Vous êtes Lieutenant de Police et devez gérer une situation d\'urgence dans un quartier résidentiel. Un incident majeur vient de se produire et vous devez coordonner l\'intervention. Décrivez votre approche méthodologique, les priorités à établir, et les mesures à prendre pour assurer la sécurité des citoyens tout en maintenant l\'ordre public.',
      context: 'Contexte : Il est 14h30, vous recevez un appel d\'urgence concernant un incident grave dans le quartier des Lilas. Les premiers éléments indiquent une situation complexe nécessitant une intervention coordonnée de plusieurs services.'
    },
    {
      id: 'q2', 
      number: 2,
      title: 'Procédures réglementaires',
      type: 'open',
      maxPoints: 15,
      timeLimit: 20,
      description: 'Décrivez les procédures à suivre lors d\'un contrôle d\'identité en respectant le cadre légal et les droits des citoyens.'
    },
    {
      id: 'q3',
      number: 3,
      title: 'Gestion d\'équipe',
      type: 'open', 
      maxPoints: 25,
      timeLimit: 45,
      description: 'Comment organiseriez-vous une équipe de patrouille pour optimiser l\'efficacité et la sécurité ?'
    },
    {
      id: 'q4',
      number: 4,
      title: 'Éthique professionnelle',
      type: 'open',
      maxPoints: 20,
      timeLimit: 25,
      description: 'Analysez ce dilemme éthique et proposez une solution respectant les valeurs de la police.'
    },
    {
      id: 'q5',
      number: 5,
      title: 'Communication et rapport',
      type: 'open',
      maxPoints: 20,
      timeLimit: 30,
      description: 'Rédigez un rapport de synthèse sur l\'incident suivant en respectant les standards professionnels.'
    }
  ];

  useEffect(() => {
    // Initialize with first question if none selected
    if (!currentQuestion && mockQuestions.length > 0) {
      setCurrentQuestion(mockQuestions[0]);
    }
  }, []);

  useEffect(() => {
    // Simulate evaluation status
    setEvaluationStatus({
      'q1': 'completed',
      'q2': 'in-progress', 
      'q3': 'pending',
      'q4': 'flagged',
      'q5': 'pending'
    });
  }, []);

  const handleCandidateSelect = (candidate) => {
    setSelectedCandidate(candidate);
  };

  const handleQuestionSelect = (question) => {
    setCurrentQuestion(question);
  };

  const handleQuestionNavigation = (direction) => {
    if (!currentQuestion) return;
    
    const currentIndex = mockQuestions.findIndex(q => q.id === currentQuestion.id);
    let newIndex;
    
    if (direction === 'next' && currentIndex < mockQuestions.length - 1) {
      newIndex = currentIndex + 1;
    } else if (direction === 'prev' && currentIndex > 0) {
      newIndex = currentIndex - 1;
    } else {
      return;
    }
    
    setCurrentQuestion(mockQuestions[newIndex]);
  };

  const handleScoreUpdate = (scores) => {
    console.log('Score updated:', scores);
  };

  const handleSaveEvaluation = () => {
    console.log('Evaluation saved for candidate:', selectedCandidate?.id, 'question:', currentQuestion?.id);
    // Update evaluation status
    if (currentQuestion) {
      setEvaluationStatus(prev => ({
        ...prev,
        [currentQuestion.id]: 'completed'
      }));
    }
  };

  const handleExportResults = () => {
    console.log('Exporting results...');
  };

  const handleBulkActions = () => {
    console.log('Bulk actions...');
  };

  return (
    <AuthenticationGate requiredRole="jury">
      <div className="min-h-screen bg-background">
        <RoleContextHeader />
        
        <div className="pt-16 h-screen flex flex-col">
          {/* Progress Header */}
          <CorrectionProgressHeader
            totalCandidates={correctionStats.totalCandidates}
            correctedCandidates={correctionStats.correctedCandidates}
            currentCandidate={selectedCandidate}
            onExportResults={handleExportResults}
            onBulkActions={handleBulkActions}
          />

          {/* Question Navigation */}
          <QuestionNavigationTabs
            questions={mockQuestions}
            currentQuestion={currentQuestion}
            onQuestionSelect={handleQuestionSelect}
            evaluationStatus={evaluationStatus}
          />

          {/* Main Content Area */}
          <div className="flex-1 flex overflow-hidden">
            {/* Candidate List Sidebar */}
            <CandidateListSidebar
              selectedCandidate={selectedCandidate}
              onCandidateSelect={handleCandidateSelect}
              isCollapsed={sidebarCollapsed}
              onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
            />

            {/* Response Panel */}
            <div className="flex-1 flex">
              <div className="w-5/12 border-r border-border">
                <CandidateResponsePanel
                  selectedCandidate={selectedCandidate}
                  currentQuestion={currentQuestion}
                  onNavigateQuestion={handleQuestionNavigation}
                  totalQuestions={mockQuestions.length}
                />
              </div>

              {/* Scoring Panel */}
              <div className="w-7/12">
                <ScoringRubricPanel
                  currentQuestion={currentQuestion}
                  selectedCandidate={selectedCandidate}
                  onScoreUpdate={handleScoreUpdate}
                  onSaveEvaluation={handleSaveEvaluation}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthenticationGate>
  );
};

export default JuryCorrectionInterface;