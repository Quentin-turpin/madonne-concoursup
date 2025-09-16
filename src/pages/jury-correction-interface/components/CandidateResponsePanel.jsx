import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CandidateResponsePanel = ({ 
  selectedCandidate, 
  currentQuestion, 
  onNavigateQuestion,
  totalQuestions 
}) => {
  const [showMetadata, setShowMetadata] = useState(false);

  if (!selectedCandidate || !currentQuestion) {
    return (
      <div className="h-full flex items-center justify-center bg-secondary-50">
        <div className="text-center">
          <Icon name="FileText" size={48} className="text-text-muted mx-auto mb-4" />
          <p className="text-text-secondary">Sélectionnez un candidat pour voir sa réponse</p>
        </div>
      </div>
    );
  }

  const mockResponse = {
    text: `En tant que Lieutenant de Police dans cette situation d'urgence, ma priorité absolue serait d'assurer la sécurité des civils tout en maintenant l'ordre public.\n\nPremièrement, j'évaluerais rapidement la situation en contactant le centre de commandement pour obtenir des informations supplémentaires sur la nature exacte de la menace. Je coordonnerais avec les équipes d'intervention spécialisées si nécessaire.\n\nDeuxièmement, j'établirais un périmètre de sécurité autour de la zone concernée, en évacuant les civils de manière ordonnée et en bloquant l'accès aux véhicules non autorisés. La communication avec la population serait essentielle pour éviter la panique.\n\nTroisièmement, je mettrais en place un poste de commandement temporaire pour coordonner les différentes unités d'intervention : police, pompiers, services médicaux d'urgence. La collaboration inter-services est cruciale dans ce type de situation.\n\nEnfin, je m'assurerais que toutes les actions entreprises respectent les protocoles établis et que chaque décision soit documentée pour le rapport post-incident. La protection des droits des citoyens reste une priorité même en situation d'urgence.`,
    files: [
      {
        name: "plan_intervention.pdf",
        size: "2.3 MB",
        type: "application/pdf",
        uploadTime: "2024-01-15 14:32:15"
      },
      {
        name: "schema_organisation.jpg",
        size: "1.8 MB", 
        type: "image/jpeg",
        uploadTime: "2024-01-15 14:35:22"
      }
    ],
    metadata: {
      startTime: "2024-01-15 14:15:00",
      submitTime: "2024-01-15 14:42:30",
      duration: "27 minutes 30 secondes",
      wordCount: 247,
      saveCount: 12,
      lastSave: "2024-01-15 14:41:45"
    }
  };

  return (
    <div className="h-full flex flex-col bg-surface">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-secondary-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-primary-foreground">
              {selectedCandidate.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <h3 className="font-medium text-text-primary">{selectedCandidate.name}</h3>
            <p className="text-sm text-text-secondary">ID: {selectedCandidate.id}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowMetadata(!showMetadata)}
            iconName={showMetadata ? "EyeOff" : "Eye"}
          >
            Métadonnées
          </Button>
          <div className="text-sm text-text-secondary">
            Question {currentQuestion.number} / {totalQuestions}
          </div>
        </div>
      </div>

      {/* Question Context */}
      <div className="p-4 border-b border-border bg-primary-50">
        <div className="flex items-start space-x-3">
          <Icon name="HelpCircle" size={20} className="text-primary mt-1 flex-shrink-0" />
          <div className="flex-1">
            <h4 className="font-medium text-text-primary mb-2">{currentQuestion.title}</h4>
            <p className="text-sm text-text-secondary leading-relaxed">
              {currentQuestion.description}
            </p>
            {currentQuestion.context && (
              <div className="mt-3 p-3 bg-surface rounded-md border border-border">
                <p className="text-sm text-text-primary">{currentQuestion.context}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Response Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          {/* Text Response */}
          <div className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="MessageSquare" size={16} className="text-text-secondary" />
              <span className="text-sm font-medium text-text-primary">Réponse textuelle</span>
            </div>
            <div className="bg-secondary-50 rounded-lg p-4 border border-border">
              <p className="text-text-primary leading-relaxed whitespace-pre-line">
                {mockResponse.text}
              </p>
            </div>
          </div>

          {/* Attached Files */}
          {mockResponse.files.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Paperclip" size={16} className="text-text-secondary" />
                <span className="text-sm font-medium text-text-primary">Fichiers joints</span>
              </div>
              <div className="space-y-2">
                {mockResponse.files.map((file, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-surface border border-border rounded-lg hover:bg-secondary-50 transition-colors duration-200">
                    <Icon 
                      name={file.type.includes('pdf') ? 'FileText' : file.type.includes('image') ? 'Image' : 'File'} 
                      size={20} 
                      className="text-text-secondary" 
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text-primary">{file.name}</p>
                      <p className="text-xs text-text-secondary">{file.size} • {file.uploadTime}</p>
                    </div>
                    <Button variant="ghost" size="sm" iconName="Download">
                      Télécharger
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Metadata Panel */}
          {showMetadata && (
            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Info" size={16} className="text-text-secondary" />
                <span className="text-sm font-medium text-text-primary">Métadonnées de la réponse</span>
              </div>
              <div className="bg-surface border border-border rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-text-secondary">Début :</span>
                    <span className="ml-2 text-text-primary">{mockResponse.metadata.startTime}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Soumission :</span>
                    <span className="ml-2 text-text-primary">{mockResponse.metadata.submitTime}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Durée :</span>
                    <span className="ml-2 text-text-primary">{mockResponse.metadata.duration}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Mots :</span>
                    <span className="ml-2 text-text-primary">{mockResponse.metadata.wordCount}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Sauvegardes :</span>
                    <span className="ml-2 text-text-primary">{mockResponse.metadata.saveCount}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Dernière sauvegarde :</span>
                    <span className="ml-2 text-text-primary">{mockResponse.metadata.lastSave}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="p-4 border-t border-border bg-secondary-50">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => onNavigateQuestion('prev')}
            disabled={currentQuestion.number === 1}
            iconName="ChevronLeft"
          >
            Question précédente
          </Button>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-sm text-text-secondary">
              Question {currentQuestion.number} sur {totalQuestions}
            </span>
          </div>
          <Button
            variant="ghost"
            onClick={() => onNavigateQuestion('next')}
            disabled={currentQuestion.number === totalQuestions}
            iconName="ChevronRight"
            iconPosition="right"
          >
            Question suivante
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CandidateResponsePanel;