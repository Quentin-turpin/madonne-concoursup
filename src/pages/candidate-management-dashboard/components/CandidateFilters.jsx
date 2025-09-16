import React from 'react';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';

const CandidateFilters = ({ filters, onFiltersChange, onReset }) => {
  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const specialtyOptions = [
    { value: '', label: 'All Specialties' },
    { value: 'police', label: 'Police' },
    { value: 'ems', label: 'EMS' },
    { value: 'fire', label: 'Fire Department' },
    { value: 'lawyer', label: 'Lawyer' },
    { value: 'judge', label: 'Judge' },
    { value: 'civilian', label: 'Civilian' },
    { value: 'criminal', label: 'Criminal' }
  ];

  const registrationPeriodOptions = [
    { value: '', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'this_week', label: 'This Week' },
    { value: 'this_month', label: 'This Month' },
    { value: 'this_quarter', label: 'This Quarter' },
    { value: 'this_year', label: 'This Year' }
  ];

  const verificationStatusOptions = [
    { value: '', label: 'All Status' },
    { value: 'verified', label: 'Verified' },
    { value: 'pending_verification', label: 'Pending Verification' },
    { value: 'unverified', label: 'Unverified' }
  ];

  const competitionHistoryOptions = [
    { value: '', label: 'All Candidates' },
    { value: 'has_competitions', label: 'Has Participated' },
    { value: 'no_competitions', label: 'Never Participated' },
    { value: 'multiple_competitions', label: 'Multiple Competitions' },
    { value: 'recent_participation', label: 'Recent Participation' }
  ];

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return (
    <div className="bg-secondary-50 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-text-primary flex items-center">
          <Icon name="Filter" size={16} className="mr-2" />
          Advanced Filters
        </h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            iconName="X"
            iconSize={14}
            className="text-text-secondary hover:text-text-primary"
          >
            Clear All
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Specialty Filter */}
        <div>
          <label className="block text-xs font-medium text-text-secondary mb-2">
            Specialty
          </label>
          <select
            value={filters.specialty}
            onChange={(e) => handleFilterChange('specialty', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {specialtyOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Registration Period Filter */}
        <div>
          <label className="block text-xs font-medium text-text-secondary mb-2">
            Registration Period
          </label>
          <select
            value={filters.registrationPeriod}
            onChange={(e) => handleFilterChange('registrationPeriod', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {registrationPeriodOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Verification Status Filter */}
        <div>
          <label className="block text-xs font-medium text-text-secondary mb-2">
            Verification Status
          </label>
          <select
            value={filters.verificationStatus}
            onChange={(e) => handleFilterChange('verificationStatus', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {verificationStatusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Competition History Filter */}
        <div>
          <label className="block text-xs font-medium text-text-secondary mb-2">
            Competition History
          </label>
          <select
            value={filters.competitionHistory}
            onChange={(e) => handleFilterChange('competitionHistory', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {competitionHistoryOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex flex-wrap gap-2">
            {Object.entries(filters).map(([key, value]) => {
              if (!value) return null;
              
              const getFilterLabel = () => {
                switch (key) {
                  case 'specialty':
                    return specialtyOptions.find(opt => opt.value === value)?.label;
                  case 'registrationPeriod':
                    return registrationPeriodOptions.find(opt => opt.value === value)?.label;
                  case 'verificationStatus':
                    return verificationStatusOptions.find(opt => opt.value === value)?.label;
                  case 'competitionHistory':
                    return competitionHistoryOptions.find(opt => opt.value === value)?.label;
                  default:
                    return value;
                }
              };

              return (
                <div
                  key={key}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-50 text-primary"
                >
                  <span>{getFilterLabel()}</span>
                  <button
                    onClick={() => handleFilterChange(key, '')}
                    className="ml-1 hover:text-primary-700"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default CandidateFilters;