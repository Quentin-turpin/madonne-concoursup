import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import RoleContextHeader from '../../components/ui/RoleContextHeader';
import CandidateProgressIndicator from '../../components/ui/CandidateProgressIndicator';
import CompetitionHeader from './components/CompetitionHeader';
import CompetitionDescription from './components/CompetitionDescription';
import RegistrationCard from './components/RegistrationCard';
import TestimonialsSection from './components/TestimonialsSection';

const CompetitionDetailsRegistration = () => {
  const [competition, setCompetition] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate API call to fetch competition details
    const fetchCompetitionDetails = async () => {
      setLoading(true);
      
      // Mock competition data
      const mockCompetition = {
        id: 1,
        title: "Concours RP Élite 2024",
        agency: "Académie Française du RP",
        description: `<div>
          <p><strong>Bienvenue au Concours RP Élite 2024</strong></p>
          <p>Ce concours prestigieux vise à identifier et récompenser les meilleurs talents du jeu de rôle français. Organisé par l'Académie Française du RP, cet événement annuel rassemble les passionnés les plus dévoués de notre communauté.</p>
          
          <h3>Objectifs du concours :</h3>
          <ul>
            <li>Évaluer les compétences techniques et créatives des participants</li>
            <li>Promouvoir l'excellence dans le domaine du RP</li>
            <li>Créer des opportunités de networking entre professionnels</li>
            <li>Récompenser l'innovation et la créativité</li>
          </ul>
          
          <h3>Ce qui vous attend :</h3>
          <p>Une série d'épreuves variées testant vos connaissances théoriques, votre capacité d'adaptation, votre créativité et vos compétences pratiques. Chaque module a été conçu par des experts reconnus du domaine.</p>
          
          <p><em>Rejoignez-nous pour cette aventure exceptionnelle et démontrez votre expertise !</em></p>
        </div>`,
        logo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop",
        startDate: "2024-03-15T09:00:00Z",
        endDate: "2024-03-17T18:00:00Z",
        registrationDeadline: "2024-03-10T23:59:59Z",
        participantCount: 87,
        maxParticipants: 120,
        duration: "3 jours",
        reward: "Certificat + 500€",
        type: "public",
        status: "open"
      };

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCompetition(mockCompetition);
      setLoading(false);
    };

    fetchCompetitionDetails();
  }, []);

  const handleNavigateToAdmin = () => {
    navigate('/admin-login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <RoleContextHeader />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-center">
              <div className="flex items-center space-x-3">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <span className="text-text-secondary">Chargement des détails du concours...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!competition) {
    return (
      <div className="min-h-screen bg-background">
        <RoleContextHeader />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-error-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="AlertTriangle" size={24} className="text-error" />
              </div>
              <h2 className="text-2xl font-heading font-semibold text-text-primary mb-2">
                Concours non trouvé
              </h2>
              <p className="text-text-secondary mb-6">
                Le concours que vous recherchez n'existe pas ou n'est plus disponible.
              </p>
              <Button
                variant="primary"
                onClick={() => navigate('/')}
                iconName="Home"
                iconPosition="left"
              >
                Retour à l'accueil
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <RoleContextHeader />
      <CandidateProgressIndicator />
      
      <div className="pt-16">
        {/* Competition Header */}
        <CompetitionHeader competition={competition} />

        {/* Breadcrumb */}
        <div className="bg-surface border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav className="flex items-center space-x-2 text-sm">
              <button
                onClick={() => navigate('/')}
                className="text-text-secondary hover:text-text-primary transition-colors duration-200"
              >
                Accueil
              </button>
              <Icon name="ChevronRight" size={16} className="text-text-muted" />
              <button
                onClick={() => navigate('/competitions')}
                className="text-text-secondary hover:text-text-primary transition-colors duration-200"
              >
                Concours
              </button>
              <Icon name="ChevronRight" size={16} className="text-text-muted" />
              <span className="text-text-primary font-medium">
                {competition.title}
              </span>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <CompetitionDescription competition={competition} />
              
              {/* Mobile Registration Card */}
              <div className="lg:hidden">
                <RegistrationCard competition={competition} />
              </div>
              
              <TestimonialsSection />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Desktop Registration Card */}
              <div className="hidden lg:block">
                <RegistrationCard competition={competition} />
              </div>

              {/* Quick Links */}
              <div className="mt-8 bg-surface rounded-lg border border-border p-6">
                <h3 className="text-lg font-heading font-semibold text-text-primary mb-4">
                  Liens Utiles
                </h3>
                <div className="space-y-3">
                  <Button
                    variant="ghost"
                    fullWidth
                    onClick={handleNavigateToAdmin}
                    iconName="Settings"
                    iconPosition="left"
                    className="justify-start"
                  >
                    Espace Administrateur
                  </Button>
                  <Button
                    variant="ghost"
                    fullWidth
                    onClick={() => navigate('/candidate-competition-interface')}
                    iconName="Play"
                    iconPosition="left"
                    className="justify-start"
                  >
                    Interface Candidat
                  </Button>
                  <Button
                    variant="ghost"
                    fullWidth
                    onClick={() => navigate('/jury-correction-interface')}
                    iconName="FileCheck"
                    iconPosition="left"
                    className="justify-start"
                  >
                    Interface Jury
                  </Button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-6 bg-surface rounded-lg border border-border p-6">
                <h3 className="text-lg font-heading font-semibold text-text-primary mb-4">
                  Besoin d'aide ?
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <Icon name="Mail" size={16} className="text-text-muted" />
                    <span className="text-text-secondary">contact@concours-rp.fr</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="MessageCircle" size={16} className="text-text-muted" />
                    <span className="text-text-secondary">Discord: ConcoursRP#1234</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={16} className="text-text-muted" />
                    <span className="text-text-secondary">Support: 9h-18h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-surface border-t border-border mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-text-secondary">
              <p className="text-sm">
                © {new Date().getFullYear()} ConcoursRP Manager. Tous droits réservés.
              </p>
              <p className="text-xs mt-2">
                Plateforme de gestion de concours RP - Version 1.0
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default CompetitionDetailsRegistration;