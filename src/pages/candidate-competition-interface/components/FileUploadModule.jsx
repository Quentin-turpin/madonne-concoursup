import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FileUploadModule = ({ 
  module, 
  responses, 
  onResponseChange, 
  onSave,
  autoSaveStatus 
}) => {
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [uploadProgress, setUploadProgress] = useState({});
  const [dragActive, setDragActive] = useState({});
  const fileInputRefs = useRef({});

  useEffect(() => {
    // Load existing responses
    if (responses[module.id]) {
      setUploadedFiles(responses[module.id]);
    }
  }, [module.id, responses]);

  const handleFileSelect = (questionId, files) => {
    const fileArray = Array.from(files);
    const question = module.questions.find(q => q.id === questionId);
    
    // Validate file count
    if (question.maxFiles && fileArray.length > question.maxFiles) {
      alert(`Maximum ${question.maxFiles} fichiers autorisés`);
      return;
    }

    // Validate file types
    if (question.allowedTypes && question.allowedTypes.length > 0) {
      const invalidFiles = fileArray.filter(file => {
        const fileExtension = file.name.split('.').pop().toLowerCase();
        return !question.allowedTypes.includes(fileExtension);
      });
      
      if (invalidFiles.length > 0) {
        alert(`Types de fichiers non autorisés: ${invalidFiles.map(f => f.name).join(', ')}`);
        return;
      }
    }

    // Validate file sizes
    if (question.maxFileSize) {
      const oversizedFiles = fileArray.filter(file => file.size > question.maxFileSize * 1024 * 1024);
      if (oversizedFiles.length > 0) {
        alert(`Fichiers trop volumineux (max ${question.maxFileSize}MB): ${oversizedFiles.map(f => f.name).join(', ')}`);
        return;
      }
    }

    // Simulate file upload
    fileArray.forEach((file, index) => {
      const fileId = `${questionId}-${Date.now()}-${index}`;
      
      setUploadProgress(prev => ({
        ...prev,
        [fileId]: 0
      }));

      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          const currentProgress = prev[fileId] || 0;
          if (currentProgress >= 100) {
            clearInterval(interval);
            return prev;
          }
          return {
            ...prev,
            [fileId]: Math.min(currentProgress + 10, 100)
          };
        });
      }, 200);

      // Add file to uploaded files after "upload" completes
      setTimeout(() => {
        const newFiles = {
          ...uploadedFiles,
          [questionId]: [
            ...(uploadedFiles[questionId] || []),
            {
              id: fileId,
              name: file.name,
              size: file.size,
              type: file.type,
              uploadedAt: new Date().toISOString()
            }
          ]
        };
        setUploadedFiles(newFiles);
        onResponseChange(module.id, newFiles);
        
        setUploadProgress(prev => {
          const { [fileId]: removed, ...rest } = prev;
          return rest;
        });
      }, 2000);
    });
  };

  const handleFileRemove = (questionId, fileId) => {
    const newFiles = {
      ...uploadedFiles,
      [questionId]: (uploadedFiles[questionId] || []).filter(file => file.id !== fileId)
    };
    setUploadedFiles(newFiles);
    onResponseChange(module.id, newFiles);
  };

  const handleDrag = (e, questionId) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(prev => ({ ...prev, [questionId]: true }));
    } else if (e.type === "dragleave") {
      setDragActive(prev => ({ ...prev, [questionId]: false }));
    }
  };

  const handleDrop = (e, questionId) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(prev => ({ ...prev, [questionId]: false }));
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(questionId, e.dataTransfer.files);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getAnsweredCount = () => {
    return Object.values(uploadedFiles).filter(files => files && files.length > 0).length;
  };

  const getTotalQuestions = () => {
    return module.questions?.length || 0;
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Module Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-heading font-semibold text-text-primary">
            {module.title}
          </h2>
          <div className="flex items-center space-x-4">
            {/* Auto-save Status */}
            <div className="flex items-center space-x-2">
              <Icon 
                name={autoSaveStatus === 'saving' ? 'Loader2' : 'Check'} 
                size={16} 
                className={`${
                  autoSaveStatus === 'saving' ? 'animate-spin text-warning' : 'text-success'
                }`} 
              />
              <span className="text-sm text-text-secondary">
                {autoSaveStatus === 'saving' ? 'Sauvegarde...' : 'Sauvegardé'}
              </span>
            </div>
            
            {/* Progress */}
            <div className="text-sm text-text-secondary">
              {getAnsweredCount()} / {getTotalQuestions()} fichiers
            </div>
          </div>
        </div>

        {module.description && (
          <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-4 mb-6">
            <p className="text-text-secondary">{module.description}</p>
          </div>
        )}

        {/* Progress Bar */}
        <div className="w-full h-2 bg-secondary-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300 ease-out"
            style={{ width: `${(getAnsweredCount() / getTotalQuestions()) * 100}%` }}
          />
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-8">
        {module.questions?.map((question, questionIndex) => (
          <div key={question.id} className="bg-surface border border-border rounded-lg p-6 shadow-sm">
            <div className="mb-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-50 text-primary rounded-full flex items-center justify-center text-sm font-medium">
                  {questionIndex + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-text-primary mb-2">
                    {question.text}
                  </h3>
                  {question.description && (
                    <p className="text-text-secondary text-sm mb-4">
                      {question.description}
                    </p>
                  )}
                  
                  {/* File Requirements */}
                  <div className="flex flex-wrap gap-4 text-xs text-text-muted mb-4">
                    {question.allowedTypes && (
                      <span>Types: {question.allowedTypes.join(', ')}</span>
                    )}
                    {question.maxFileSize && (
                      <span>Taille max: {question.maxFileSize}MB</span>
                    )}
                    {question.maxFiles && (
                      <span>Max fichiers: {question.maxFiles}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* File Upload Area */}
            <div className="ml-11">
              <div
                className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
                  dragActive[question.id]
                    ? 'border-primary bg-primary-50' :'border-secondary-300 hover:border-secondary-400'
                }`}
                onDragEnter={(e) => handleDrag(e, question.id)}
                onDragLeave={(e) => handleDrag(e, question.id)}
                onDragOver={(e) => handleDrag(e, question.id)}
                onDrop={(e) => handleDrop(e, question.id)}
              >
                <input
                  ref={el => fileInputRefs.current[question.id] = el}
                  type="file"
                  multiple={question.maxFiles !== 1}
                  accept={question.allowedTypes ? question.allowedTypes.map(type => `.${type}`).join(',') : undefined}
                  onChange={(e) => handleFileSelect(question.id, e.target.files)}
                  className="sr-only"
                />
                
                <div className="space-y-4">
                  <Icon name="Upload" size={48} className="text-text-muted mx-auto" />
                  <div>
                    <p className="text-text-primary font-medium mb-2">
                      Glissez-déposez vos fichiers ici
                    </p>
                    <p className="text-text-secondary text-sm mb-4">
                      ou cliquez pour sélectionner
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => fileInputRefs.current[question.id]?.click()}
                      iconName="FolderOpen"
                      iconPosition="left"
                    >
                      Choisir des fichiers
                    </Button>
                  </div>
                </div>
              </div>

              {/* Uploaded Files */}
              {uploadedFiles[question.id] && uploadedFiles[question.id].length > 0 && (
                <div className="mt-4 space-y-2">
                  <h4 className="text-sm font-medium text-text-primary">
                    Fichiers téléchargés ({uploadedFiles[question.id].length})
                  </h4>
                  {uploadedFiles[question.id].map((file) => (
                    <div key={file.id} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Icon name="File" size={16} className="text-text-secondary" />
                        <div>
                          <p className="text-sm font-medium text-text-primary">{file.name}</p>
                          <p className="text-xs text-text-muted">{formatFileSize(file.size)}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleFileRemove(question.id, file.id)}
                        iconName="Trash2"
                        iconSize={16}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Upload Progress */}
              {Object.entries(uploadProgress).map(([fileId, progress]) => (
                <div key={fileId} className="mt-4 p-3 bg-secondary-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-text-primary">Téléchargement en cours...</span>
                    <span className="text-sm text-text-secondary">{progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-secondary-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-300 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <div className="mt-8 flex justify-center">
        <Button
          variant="primary"
          onClick={() => onSave(module.id, uploadedFiles)}
          iconName="Save"
          iconPosition="left"
        >
          Sauvegarder les fichiers
        </Button>
      </div>
    </div>
  );
};

export default FileUploadModule;