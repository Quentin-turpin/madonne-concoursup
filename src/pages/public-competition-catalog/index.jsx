import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleContextHeader from '../../components/ui/RoleContextHeader';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import HeroSection from './components/HeroSection';
import CompetitionCard from './components/CompetitionCard';
import FilterSidebar from './components/FilterSidebar';
import SearchBar from './components/SearchBar';
import PreviewModal from './components/PreviewModal';

const PublicCompetitionCatalog = () => {
  const [competitions, setCompetitions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    category: 'all',
    difficulty: 'all',
    duration: 'all',
    status: 'all'
  });
  const [sortBy, setSortBy] = useState('popularity');
  const [selectedCompetition, setSelectedCompetition] = useState(null);
  const [savedCompetitions, setSavedCompetitions] = useState([]);
  const navigate = useNavigate();

  // Mock competition data
  const mockCompetitions = [
    {
      id: 1,
      title: "Concours Police Nationale RP",
      description: "Évaluation complète pour les candidats au poste d'officier de police dans l'environnement RP. Comprend des modules QCM, analyse de situations et évaluation pratique.",
      category: "police",
      difficulty: "intermediate",
      duration: "3 heures",
      participantCount: 1247,
      registrationDeadline: "2024-02-15",
      status: "open",
      organizerLogo: "/assets/images/police-logo.png",
      organizer: "Préfecture de Paris",
      features: ["QCM", "Analyse de situation", "Évaluation pratique"],
      requirements: ["Bac+2 minimum", "Casier judiciaire vierge"],
      testimonials: [
        { name: "Marie D.", comment: "Excellent concours, très bien organisé" },
        { name: "Pierre M.", comment: "Préparation complète et réaliste" }
      ],
      tags: ["populaire", "nouveau"],
      rating: 4.8,
      featured: true
    },
    {
      id: 2,
      title: "Test Médecin Urgentiste",
      description: "Concours spécialisé pour les médecins urgentistes en RP. Focus sur la prise de décision rapide et les protocoles d\'urgence.",
      category: "medical",
      difficulty: "advanced",
      duration: "4 heures",
      participantCount: 456,
      registrationDeadline: "2024-02-20",
      status: "open",
      organizerLogo: "/assets/images/medical-logo.png",
      organizer: "Hôpital Central",
      features: ["Cas cliniques", "Protocoles", "Simulation"],
      requirements: ["Diplôme médecine", "Spécialisation urgences"],
      testimonials: [
        { name: "Dr. Sophie L.", comment: "Très réaliste et formateur" }
      ],
      tags: ["spécialisé"],
      rating: 4.6,
      featured: true
    },
    {
      id: 3,
      title: "Évaluation Avocat Pénaliste",
      description: "Concours pour les avocats spécialisés en droit pénal. Évaluation des connaissances juridiques et de la plaidoirie.",
      category: "legal",
      difficulty: "advanced",
      duration: "5 heures",
      participantCount: 234,
      registrationDeadline: "2024-01-30",
      status: "closed",
      organizerLogo: "/assets/images/legal-logo.png",
      organizer: "Barreau de Paris",
      features: ["Droit pénal", "Plaidoirie", "Jurisprudence"],
      requirements: ["CAPA", "Spécialisation pénal"],
      testimonials: [],
      tags: ["prestige"],
      rating: 4.9,
      featured: false
    },
    {
      id: 4,
      title: "Concours Pompier Volontaire",
      description: "Sélection pour les pompiers volontaires. Tests physiques et connaissances techniques.",
      category: "firefighter",
      difficulty: "intermediate",
      duration: "2 heures",
      participantCount: 789,
      registrationDeadline: "2024-03-10",
      status: "open",
      organizerLogo: "/assets/images/firefighter-logo.png",
      organizer: "SDIS 75",
      features: ["Tests physiques", "Connaissances techniques", "Premiers secours"],
      requirements: ["Aptitude physique", "Certificat médical"],
      testimonials: [
        { name: "Jean P.", comment: "Préparation excellente pour le terrain" }
      ],
      tags: ["physique"],
      rating: 4.7,
      featured: false
    },
    {
      id: 5,
      title: "Agent Administrative RP",
      description: "Concours pour les postes administratifs dans l'environnement RP. Évaluation des compétences bureautiques et réglementaires.",
      category: "administrative",
      difficulty: "beginner",
      duration: "2.5 heures",
      participantCount: 567,
      registrationDeadline: "2024-02-25",
      status: "open",
      organizerLogo: "/assets/images/admin-logo.png",
      organizer: "Mairie de Paris",
      features: ["Bureautique", "Réglementation", "Communication"],
      requirements: ["Bac", "Maîtrise bureautique"],
      testimonials: [],
      tags: ["débutant"],
      rating: 4.3,
      featured: false
    }
  ];

  useEffect(() => {
    const loadCompetitions = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCompetitions(mockCompetitions);
      setIsLoading(false);
    };

    loadCompetitions();
  }, []);

  const filteredCompetitions = competitions.filter(competition => {
    const matchesSearch = competition.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         competition.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedFilters.category === 'all' || competition.category === selectedFilters.category;
    const matchesDifficulty = selectedFilters.difficulty === 'all' || competition.difficulty === selectedFilters.difficulty;
    const matchesStatus = selectedFilters.status === 'all' || competition.status === selectedFilters.status;
    
    return matchesSearch && matchesCategory && matchesDifficulty && matchesStatus;
  });

  const sortedCompetitions = [...filteredCompetitions].sort((a, b) => {
    switch (sortBy) {
      case 'popularity':
        return b.participantCount - a.participantCount;
      case 'deadline':
        return new Date(a.registrationDeadline) - new Date(b.registrationDeadline);
      case 'alphabetical':
        return a.title.localeCompare(b.title);
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const handleSaveCompetition = (competitionId) => {
    setSavedCompetitions(prev => 
      prev.includes(competitionId) 
        ? prev.filter(id => id !== competitionId)
        : [...prev, competitionId]
    );
  };

  const handlePreview = (competition) => {
    setSelectedCompetition(competition);
  };

  const featuredCompetitions = competitions.filter(comp => comp.featured);

  return (
    <div className="min-h-screen bg-background">
      <RoleContextHeader />
      
      <div className="pt-16">
        {/* Hero Section */}
        <HeroSection 
          featuredCompetitions={featuredCompetitions}
          onSearch={setSearchTerm}
          onPreview={handlePreview}
        />

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <div className="lg:w-1/4">
              <FilterSidebar
                filters={selectedFilters}
                onFilterChange={setSelectedFilters}
                competitionCount={filteredCompetitions.length}
              />
            </div>

            {/* Results */}
            <div className="lg:w-3/4">
              {/* Search and Sort */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <SearchBar
                    searchTerm={searchTerm}
                    onSearch={setSearchTerm}
                    placeholder="Rechercher un concours..."
                  />
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-text-secondary">Trier par:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 border border-border rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  >
                    <option value="popularity">Popularité</option>
                    <option value="deadline">Date limite</option>
                    <option value="alphabetical">Alphabétique</option>
                    <option value="rating">Note</option>
                  </select>
                </div>
              </div>

              {/* Results Count */}
              <div className="mb-6">
                <p className="text-text-secondary">
                  {filteredCompetitions.length} concours trouvé{filteredCompetitions.length > 1 ? 's' : ''}
                </p>
              </div>

              {/* Competition Grid */}
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="bg-surface rounded-lg p-6 border border-border animate-pulse">
                      <div className="h-4 bg-secondary-200 rounded w-3/4 mb-4"></div>
                      <div className="h-3 bg-secondary-200 rounded w-full mb-2"></div>
                      <div className="h-3 bg-secondary-200 rounded w-2/3 mb-4"></div>
                      <div className="h-8 bg-secondary-200 rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : filteredCompetitions.length === 0 ? (
                <div className="text-center py-12">
                  <Icon name="Search" size={48} color="var(--text-muted)" />
                  <h3 className="text-lg font-medium text-text-primary mt-4">Aucun concours trouvé</h3>
                  <p className="text-text-secondary mt-2">
                    Essayez d'ajuster vos critères de recherche ou filtres.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {sortedCompetitions.map((competition) => (
                    <CompetitionCard
                      key={competition.id}
                      competition={competition}
                      onPreview={handlePreview}
                      onSave={handleSaveCompetition}
                      isSaved={savedCompetitions.includes(competition.id)}
                    />
                  ))}
                </div>
              )}

              {/* Load More */}
              {!isLoading && filteredCompetitions.length > 0 && (
                <div className="text-center mt-8">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => console.log('Load more competitions')}
                  >
                    Charger plus de concours
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {selectedCompetition && (
        <PreviewModal
          competition={selectedCompetition}
          onClose={() => setSelectedCompetition(null)}
          onRegister={(id) => {
            navigate(`/competition-details-registration?id=${id}`);
          }}
        />
      )}
    </div>
  );
};

export default PublicCompetitionCatalog;