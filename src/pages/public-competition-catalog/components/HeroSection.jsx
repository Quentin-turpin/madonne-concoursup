import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HeroSection = ({ featuredCompetitions, onSearch, onPreview }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredCompetitions.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredCompetitions.length) % featuredCompetitions.length);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'bg-success-100 text-success-700';
      case 'intermediate': return 'bg-warning-100 text-warning-700';
      case 'advanced': return 'bg-error-100 text-error-700';
      default: return 'bg-secondary-100 text-secondary-700';
    }
  };

  const getDifficultyLabel = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'Débutant';
      case 'intermediate': return 'Intermédiaire';
      case 'advanced': return 'Avancé';
      default: return difficulty;
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary-50 to-accent-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-text-primary mb-4">
            Découvrez les Concours RP
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Explorez notre catalogue de concours pour trouver l'opportunité qui correspond à votre profil professionnel.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Rechercher un concours par nom, catégorie..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 pr-16 text-lg border border-border rounded-lg bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
            <Icon 
              name="Search" 
              size={20} 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-muted"
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              className="absolute right-2 top-1/2 transform -translate-y-1/2"
            >
              Rechercher
            </Button>
          </form>

          {/* Quick Search Suggestions */}
          <div className="flex flex-wrap gap-2 mt-4 justify-center">
            {['Police', 'Médical', 'Juridique', 'Pompiers', 'Administratif'].map((term) => (
              <button
                key={term}
                onClick={() => onSearch(term.toLowerCase())}
                className="px-3 py-1 bg-surface text-text-secondary rounded-full border border-border hover:bg-primary hover:text-primary-foreground transition-colors text-sm"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Competitions Carousel */}
        {featuredCompetitions.length > 0 && (
          <div className="relative">
            <h2 className="text-2xl font-bold text-text-primary mb-6 text-center">
              Concours à la Une
            </h2>
            
            <div className="relative overflow-hidden rounded-lg">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {featuredCompetitions.map((competition) => (
                  <div key={competition.id} className="w-full flex-shrink-0">
                    <div className="bg-surface rounded-lg p-8 border border-border shadow-sm">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="md:w-2/3">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                              <Icon name="Trophy" size={24} color="var(--primary)" />
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-text-primary">{competition.title}</h3>
                              <p className="text-text-secondary">{competition.organizer}</p>
                            </div>
                          </div>
                          
                          <p className="text-text-secondary mb-4 line-clamp-3">
                            {competition.description}
                          </p>
                          
                          <div className="flex flex-wrap gap-2 mb-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(competition.difficulty)}`}>
                              {getDifficultyLabel(competition.difficulty)}
                            </span>
                            <span className="px-2 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs font-medium">
                              {competition.duration}
                            </span>
                            <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                              {competition.participantCount} participants
                            </span>
                          </div>
                        </div>
                        
                        <div className="md:w-1/3 flex flex-col justify-center">
                          <div className="text-center mb-4">
                            <p className="text-text-secondary text-sm mb-1">Date limite</p>
                            <p className="text-text-primary font-semibold">
                              {new Date(competition.registrationDeadline).toLocaleDateString('fr-FR')}
                            </p>
                          </div>
                          
                          <div className="space-y-2">
                            <Button
                              variant="primary"
                              size="md"
                              fullWidth
                              onClick={() => onPreview(competition)}
                            >
                              Voir les détails
                            </Button>
                            <Button
                              variant="outline"
                              size="md"
                              fullWidth
                              onClick={() => onPreview(competition)}
                            >
                              Aperçu rapide
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Carousel Controls */}
              {featuredCompetitions.length > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-surface rounded-full shadow-md flex items-center justify-center hover:bg-secondary-50 transition-colors"
                  >
                    <Icon name="ChevronLeft" size={20} />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-surface rounded-full shadow-md flex items-center justify-center hover:bg-secondary-50 transition-colors"
                  >
                    <Icon name="ChevronRight" size={20} />
                  </button>
                </>
              )}
            </div>
            
            {/* Dots Indicator */}
            {featuredCompetitions.length > 1 && (
              <div className="flex justify-center space-x-2 mt-4">
                {featuredCompetitions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentSlide ? 'bg-primary' : 'bg-secondary-200'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroSection;