import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const RegistrationModal = ({ isOpen, onClose, competition }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    rpName: '',
    discordUsername: '',
    email: '',
    specialty: '',
    experience: '',
    motivation: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const specialties = [
    'Police Nationale',
    'Gendarmerie',
    'Pompiers',
    'SAMU',
    'Gouvernement',
    'Justice',
    'Entreprise',
    'Civil',
    'Autre'
  ];

  const steps = [
    {
      title: 'Informations personnelles',
      description: 'Vos informations de base'
    },
    {
      title: 'Spécialité et expérience',
      description: 'Votre domaine d\'expertise'
    },
    {
      title: 'Motivation',
      description: 'Pourquoi participer ?'
    },
    {
      title: 'Confirmation',
      description: 'Vérifiez vos informations'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    switch (step) {
      case 1:
        if (!formData.rpName.trim()) newErrors.rpName = 'Le nom RP est requis';
        if (!formData.discordUsername.trim()) newErrors.discordUsername = 'Le nom Discord est requis';
        if (!formData.email.trim()) newErrors.email = 'L\'email est requis';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email invalide';
        break;
      case 2:
        if (!formData.specialty) newErrors.specialty = 'Veuillez sélectionner une spécialité';
        if (!formData.experience.trim()) newErrors.experience = 'L\'expérience est requise';
        break;
      case 3:
        if (!formData.motivation.trim()) newErrors.motivation = 'La motivation est requise';
        else if (formData.motivation.length < 50) newErrors.motivation = 'Minimum 50 caractères requis';
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Success - show confirmation and close modal
      alert('Inscription réussie ! Vous recevrez un email de confirmation avec vos identifiants.');
      onClose();
      resetForm();
    } catch (error) {
      alert('Erreur lors de l\'inscription. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setCurrentStep(1);
    setFormData({
      rpName: '',
      discordUsername: '',
      email: '',
      specialty: '',
      experience: '',
      motivation: ''
    });
    setErrors({});
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-1000 flex items-center justify-center p-4">
      <div className="bg-surface rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-heading font-semibold text-text-primary">
              Inscription au Concours
            </h2>
            <p className="text-sm text-text-secondary mt-1">
              {competition.title}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
          />
        </div>

        {/* Progress Indicator */}
        <div className="px-6 py-4 border-b border-border">
          <div className="flex items-center justify-between mb-2">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    index + 1 <= currentStep
                      ? 'bg-primary text-white' :'bg-secondary-100 text-text-muted'
                  }`}
                >
                  {index + 1 < currentStep ? (
                    <Icon name="Check" size={16} />
                  ) : (
                    index + 1
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 ${
                      index + 1 < currentStep ? 'bg-primary' : 'bg-secondary-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <div className="font-medium text-text-primary">
              {steps[currentStep - 1].title}
            </div>
            <div className="text-sm text-text-secondary">
              {steps[currentStep - 1].description}
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6">
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Nom RP *
                </label>
                <Input
                  type="text"
                  name="rpName"
                  placeholder="Votre nom de personnage RP"
                  value={formData.rpName}
                  onChange={handleInputChange}
                  className={errors.rpName ? 'border-error' : ''}
                />
                {errors.rpName && (
                  <p className="text-error text-sm mt-1">{errors.rpName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Nom d'utilisateur Discord *
                </label>
                <Input
                  type="text"
                  name="discordUsername"
                  placeholder="username#1234"
                  value={formData.discordUsername}
                  onChange={handleInputChange}
                  className={errors.discordUsername ? 'border-error' : ''}
                />
                {errors.discordUsername && (
                  <p className="text-error text-sm mt-1">{errors.discordUsername}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Adresse email *
                </label>
                <Input
                  type="email"
                  name="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={errors.email ? 'border-error' : ''}
                />
                {errors.email && (
                  <p className="text-error text-sm mt-1">{errors.email}</p>
                )}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Spécialité RP *
                </label>
                <select
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary ${
                    errors.specialty ? 'border-error' : 'border-border'
                  }`}
                >
                  <option value="">Sélectionnez votre spécialité</option>
                  {specialties.map((specialty) => (
                    <option key={specialty} value={specialty}>
                      {specialty}
                    </option>
                  ))}
                </select>
                {errors.specialty && (
                  <p className="text-error text-sm mt-1">{errors.specialty}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Expérience RP *
                </label>
                <textarea
                  name="experience"
                  placeholder="Décrivez brièvement votre expérience en RP (serveurs, durée, rôles joués...)"
                  value={formData.experience}
                  onChange={handleInputChange}
                  rows={4}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none ${
                    errors.experience ? 'border-error' : 'border-border'
                  }`}
                />
                {errors.experience && (
                  <p className="text-error text-sm mt-1">{errors.experience}</p>
                )}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Motivation *
                </label>
                <textarea
                  name="motivation"
                  placeholder="Expliquez pourquoi vous souhaitez participer à ce concours et ce que vous espérez en retirer (minimum 50 caractères)"
                  value={formData.motivation}
                  onChange={handleInputChange}
                  rows={6}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none ${
                    errors.motivation ? 'border-error' : 'border-border'
                  }`}
                />
                <div className="flex justify-between items-center mt-1">
                  {errors.motivation && (
                    <p className="text-error text-sm">{errors.motivation}</p>
                  )}
                  <p className="text-text-muted text-sm ml-auto">
                    {formData.motivation.length}/50 caractères minimum
                  </p>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="bg-secondary-50 rounded-lg p-4">
                <h3 className="font-medium text-text-primary mb-3">
                  Récapitulatif de votre inscription
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Nom RP:</span>
                    <span className="font-medium text-text-primary">{formData.rpName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Discord:</span>
                    <span className="font-medium text-text-primary">{formData.discordUsername}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Email:</span>
                    <span className="font-medium text-text-primary">{formData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Spécialité:</span>
                    <span className="font-medium text-text-primary">{formData.specialty}</span>
                  </div>
                </div>
              </div>

              <div className="bg-primary-50 border border-primary-100 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <Icon name="Info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-primary font-medium mb-1">
                      Informations importantes
                    </p>
                    <ul className="text-primary space-y-1">
                      <li>• Vous recevrez un email avec vos identifiants de connexion</li>
                      <li>• Le concours commence le {new Date(competition.startDate).toLocaleDateString('fr-FR')}</li>
                      <li>• Assurez-vous d'être disponible pendant toute la durée</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="flex space-x-3">
            {currentStep > 1 && (
              <Button
                variant="ghost"
                onClick={handlePrevious}
                iconName="ChevronLeft"
                iconPosition="left"
              >
                Précédent
              </Button>
            )}
          </div>
          
          <div className="flex space-x-3">
            <Button
              variant="ghost"
              onClick={onClose}
            >
              Annuler
            </Button>
            
            {currentStep < 4 ? (
              <Button
                variant="primary"
                onClick={handleNext}
                iconName="ChevronRight"
                iconPosition="right"
              >
                Suivant
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={handleSubmit}
                loading={isSubmitting}
                iconName="Check"
                iconPosition="left"
              >
                {isSubmitting ? 'Inscription...' : 'Confirmer l\'inscription'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;