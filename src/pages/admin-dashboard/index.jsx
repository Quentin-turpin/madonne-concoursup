import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleContextHeader from '../../components/ui/RoleContextHeader';
import AdminNavigationSidebar from '../../components/ui/AdminNavigationSidebar';
import MetricsCard from './components/MetricsCard';
import CompetitionTabs from './components/CompetitionTabs';
import ActivityFeed from './components/ActivityFeed';
import QuickActionsPanel from './components/QuickActionsPanel';
import StatisticsChart from './components/StatisticsChart';

import Button from '../../components/ui/Button';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Mock data for dashboard
  const mockCompetitions = [
    {
      id: 1,
      title: "Concours Police Nationale RP",
      description: "Évaluation complète pour les candidats au poste d'officier de police dans l'environnement RP. Comprend des modules QCM, analyse de situations et évaluation pratique.",
      status: "active",
      participantCount: 45,
      deadline: "2024-02-15",
      completionPercentage: 78,
      createdAt: "2024-01-10",
      modules: [
        { title: "QCM Réglementation", type: "qcm" },
        { title: "Analyse de Situation", type: "open" },
        { title: "Évaluation Pratique", type: "rp" }
      ]
    },
    {
      id: 2,
      title: "Test Médecin Urgentiste",
      description: "Concours spécialisé pour les médecins urgentistes en RP. Focus sur la prise de décision rapide et les protocoles d\'urgence.",
      status: "draft",
      participantCount: 0,
      deadline: "2024-02-20",
      completionPercentage: 0,
      createdAt: "2024-01-12",
      modules: [
        { title: "Protocoles Médicaux", type: "qcm" },
        { title: "Cas Cliniques", type: "open" }
      ]
    },
    {
      id: 3,
      title: "Évaluation Avocat Pénaliste",
      description: "Concours pour les avocats spécialisés en droit pénal. Évaluation des connaissances juridiques et de la plaidoirie.",
      status: "completed",
      participantCount: 32,
      deadline: "2024-01-30",
      completionPercentage: 100,
      createdAt: "2024-01-05",
      modules: [
        { title: "Droit Pénal", type: "qcm" },
        { title: "Plaidoirie", type: "rp" },
        { title: "Analyse Jurisprudence", type: "open" }
      ]
    },
    {
      id: 4,
      title: "Concours Pompier Volontaire",
      description: "Sélection pour les pompiers volontaires. Tests physiques et connaissances techniques.",
      status: "archived",
      participantCount: 28,
      deadline: "2024-01-15",
      completionPercentage: 100,
      createdAt: "2023-12-20",
      modules: [
        { title: "Sécurité Incendie", type: "qcm" },
        { title: "Intervention d\'Urgence", type: "rp" }
      ]
    }
  ];

  const mockActivities = [
    {
      id: 1,
      type: "registration",
      user: "Marie Dubois",
      action: "s\'est inscrite au concours",
      target: "Police Nationale RP",
      timestamp: new Date(Date.now() - 300000),
      status: "success"
    },
    {
      id: 2,
      type: "submission",
      user: "Pierre Martin",
      action: "a soumis le module",
      target: "QCM Réglementation",
      timestamp: new Date(Date.now() - 600000),
      status: "pending"
    },
    {
      id: 3,
      type: "completion",
      user: "Sophie Laurent",
      action: "a terminé le concours",
      target: "Évaluation Avocat Pénaliste",
      timestamp: new Date(Date.now() - 900000),
      status: "success"
    },
    {
      id: 4,
      type: "correction",
      user: "Jury A. Moreau",
      action: "a corrigé les réponses de",
      target: "Jean Dupont",
      timestamp: new Date(Date.now() - 1200000),
      status: "success"
    },
    {
      id: 5,
      type: "competition_created",
      user: "Admin",
      action: "a créé le concours",
      target: "Test Médecin Urgentiste",
      timestamp: new Date(Date.now() - 1800000),
      status: "success"
    }
  ];

  const mockMetrics = [
    {
      title: "Concours Actifs",
      value: "12",
      change: "+2 ce mois",
      changeType: "positive",
      icon: "Trophy",
      color: "primary"
    },
    {
      title: "Total Candidats",
      value: "1,247",
      change: "+18% vs mois dernier",
      changeType: "positive",
      icon: "Users",
      color: "success"
    },
    {
      title: "Corrections en Attente",
      value: "23",
      change: "-5 depuis hier",
      changeType: "positive",
      icon: "FileCheck",
      color: "warning"
    },
    {
      title: "Taux de Réussite Moyen",
      value: "78.5%",
      change: "+2.3% ce trimestre",
      changeType: "positive",
      icon: "TrendingUp",
      color: "success"
    }
  ];

  useEffect(() => {
    // Simulate data loading
    const loadDashboardData = async () => {
      setIsLoading(true);
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setDashboardData({
        competitions: mockCompetitions,
        activities: mockActivities,
        metrics: mockMetrics
      });
      setIsLoading(false);
    };

    loadDashboardData();
  }, []);

  const handleEditCompetition = (competitionId) => {
    navigate(`/competition-creation-wizard?edit=${competitionId}`);
  };

  const handleViewResults = (competitionId) => {
    console.log('View results for competition:', competitionId);
    // Navigate to results page when implemented
  };

  const handleDuplicateCompetition = (competitionId) => {
    navigate(`/competition-creation-wizard?duplicate=${competitionId}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <RoleContextHeader />
        <AdminNavigationSidebar />
        <div className="lg:ml-64 pt-16">
          <div className="flex items-center justify-center h-96">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <span className="text-text-secondary">Chargement du tableau de bord...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <RoleContextHeader />
      <AdminNavigationSidebar />
      
      <div className="lg:ml-64 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-text-primary">Tableau de Bord</h1>
                <p className="text-text-secondary mt-2">
                  Vue d'ensemble de vos concours et activités
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="ghost" size="sm" iconName="RefreshCw" iconSize={16}>
                  Actualiser
                </Button>
                <Button 
                  variant="primary" 
                  onClick={() => navigate('/competition-creation-wizard')}
                  iconName="Plus" 
                  iconPosition="left"
                >
                  Nouveau Concours
                </Button>
              </div>
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {dashboardData.metrics.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric.title}
                value={metric.value}
                change={metric.change}
                changeType={metric.changeType}
                icon={metric.icon}
                color={metric.color}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Primary Content - Competitions */}
            <div className="lg:col-span-8 space-y-8">
              <CompetitionTabs
                competitions={dashboardData.competitions}
                onEdit={handleEditCompetition}
                onViewResults={handleViewResults}
                onDuplicate={handleDuplicateCompetition}
              />
              
              <StatisticsChart />
            </div>

            {/* Sidebar Content */}
            <div className="lg:col-span-4 space-y-8">
              <QuickActionsPanel />
              <ActivityFeed activities={dashboardData.activities} />
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex items-center justify-between text-sm text-text-muted">
              <p>© {new Date().getFullYear()} ConcoursRP Manager. Tous droits réservés.</p>
              <div className="flex items-center space-x-4">
                <button className="hover:text-text-primary transition-colors duration-200">
                  Documentation
                </button>
                <button className="hover:text-text-primary transition-colors duration-200">
                  Support
                </button>
                <button className="hover:text-text-primary transition-colors duration-200">
                  Paramètres
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;