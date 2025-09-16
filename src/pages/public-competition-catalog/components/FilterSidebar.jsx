import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterSidebar = ({ filters, onFilterChange, competitionCount }) => {
  const filterOptions = {
    category: [
      { value: 'all', label: 'Toutes les catégories' },
      { value: 'police', label: 'Police' },
      { value: 'medical', label: 'Médical' },
      { value: 'legal', label: 'Juridique' },
      { value: 'firefighter', label: 'Pompiers' },
      { value: 'administrative', label: 'Administratif' }
    ],
    difficulty: [
      { value: 'all', label: 'Tous niveaux' },
      { value: 'beginner', label: 'Débutant' },
      { value: 'intermediate', label: 'Intermédiaire' },
      { value: 'advanced', label: 'Avancé' }
    ],
    duration: [
      { value: 'all', label: 'Toutes durées' },
      { value: 'short', label: 'Courte (< 2h)' },
      { value: 'medium', label: 'Moyenne (2-4h)' },
      { value: 'long', label: 'Longue (> 4h)' }
    ],
    status: [
      { value: 'all', label: 'Tous statuts' },
      { value: 'open', label: 'Inscriptions ouvertes' },
      { value: 'closed', label: 'Inscriptions fermées' },
      { value: 'coming_soon', label: 'Bientôt disponible' }
    ]
  };

  const handleFilterChange = (filterType, value) => {
    onFilterChange(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearAllFilters = () => {
    onFilterChange({
      category: 'all',
      difficulty: 'all',
      duration: 'all',
      status: 'all'
    });
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== 'all');

  return (
    <div className="bg-surface rounded-lg border border-border p-6 sticky top-24">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Filtres</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            iconName="X"
            iconSize={14}
          >
            Effacer
          </Button>
        )}
      </div>

      <div className="space-y-6">
        {/* Category Filter */}
        <div>
          <h4 className="text-sm font-medium text-text-secondary mb-3 flex items-center">
            <Icon name="Grid" size={16} className="mr-2" />
            Catégorie
          </h4>
          <div className="space-y-2">
            {filterOptions.category.map((option) => (
              <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value={option.value}
                  checked={filters.category === option.value}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="text-primary focus:ring-primary"
                />
                <span className="text-sm text-text-primary">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Difficulty Filter */}
        <div>
          <h4 className="text-sm font-medium text-text-secondary mb-3 flex items-center">
            <Icon name="BarChart" size={16} className="mr-2" />
            Niveau de difficulté
          </h4>
          <div className="space-y-2">
            {filterOptions.difficulty.map((option) => (
              <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="difficulty"
                  value={option.value}
                  checked={filters.difficulty === option.value}
                  onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                  className="text-primary focus:ring-primary"
                />
                <span className="text-sm text-text-primary">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Duration Filter */}
        <div>
          <h4 className="text-sm font-medium text-text-secondary mb-3 flex items-center">
            <Icon name="Clock" size={16} className="mr-2" />
            Durée
          </h4>
          <div className="space-y-2">
            {filterOptions.duration.map((option) => (
              <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="duration"
                  value={option.value}
                  checked={filters.duration === option.value}
                  onChange={(e) => handleFilterChange('duration', e.target.value)}
                  className="text-primary focus:ring-primary"
                />
                <span className="text-sm text-text-primary">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <h4 className="text-sm font-medium text-text-secondary mb-3 flex items-center">
            <Icon name="CheckCircle" size={16} className="mr-2" />
            Statut
          </h4>
          <div className="space-y-2">
            {filterOptions.status.map((option) => (
              <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value={option.value}
                  checked={filters.status === option.value}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                  className="text-primary focus:ring-primary"
                />
                <span className="text-sm text-text-primary">{option.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 pt-4 border-t border-border">
        <p className="text-sm text-text-secondary">
          {competitionCount} résultat{competitionCount > 1 ? 's' : ''} trouvé{competitionCount > 1 ? 's' : ''}
        </p>
      </div>

      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mt-4">
        <Button
          variant="outline"
          size="sm"
          fullWidth
          onClick={() => {
            // Toggle mobile filter visibility
            const sidebar = document.querySelector('.filter-sidebar');
            sidebar?.classList.toggle('hidden');
          }}
        >
          Appliquer les filtres
        </Button>
      </div>
    </div>
  );
};

export default FilterSidebar;