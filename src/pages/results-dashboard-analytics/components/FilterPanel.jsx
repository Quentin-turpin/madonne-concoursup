import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterPanel = ({ filters, onFilterChange }) => {
  const handleFilterChange = (key, value) => {
    onFilterChange({ [key]: value });
  };

  const clearFilters = () => {
    onFilterChange({
      dateRange: 'last_30_days',
      competitionType: 'all',
      department: 'all',
      status: 'all'
    });
  };

  return (
    <div className="bg-surface rounded-lg p-6 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Filters</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          iconName="RotateCcw"
          iconSize={14}
        >
          Clear All
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Date Range */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Date Range
          </label>
          <select
            value={filters.dateRange}
            onChange={(e) => handleFilterChange('dateRange', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          >
            <option value="last_7_days">Last 7 days</option>
            <option value="last_30_days">Last 30 days</option>
            <option value="last_3_months">Last 3 months</option>
            <option value="last_6_months">Last 6 months</option>
            <option value="last_year">Last year</option>
            <option value="custom">Custom range</option>
          </select>
        </div>

        {/* Competition Type */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Competition Type
          </label>
          <select
            value={filters.competitionType}
            onChange={(e) => handleFilterChange('competitionType', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          >
            <option value="all">All Types</option>
            <option value="police">Police</option>
            <option value="medical">Medical</option>
            <option value="legal">Legal</option>
            <option value="firefighter">Firefighter</option>
            <option value="administrative">Administrative</option>
          </select>
        </div>

        {/* Department */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Department
          </label>
          <select
            value={filters.department}
            onChange={(e) => handleFilterChange('department', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          >
            <option value="all">All Departments</option>
            <option value="paris">Paris</option>
            <option value="lyon">Lyon</option>
            <option value="marseille">Marseille</option>
            <option value="toulouse">Toulouse</option>
            <option value="nice">Nice</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Status
          </label>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Active Filters Display */}
      <div className="mt-4 flex items-center space-x-2">
        <span className="text-sm text-text-secondary">Active filters:</span>
        <div className="flex flex-wrap gap-2">
          {Object.entries(filters).map(([key, value]) => {
            if (value === 'all' || value === 'last_30_days') return null;
            return (
              <div
                key={key}
                className="inline-flex items-center px-2 py-1 bg-primary-50 text-primary-700 rounded-full text-sm"
              >
                <span className="capitalize">{key.replace('_', ' ')}: {value.replace('_', ' ')}</span>
                <button
                  onClick={() => handleFilterChange(key, key === 'dateRange' ? 'last_30_days' : 'all')}
                  className="ml-1 hover:text-primary-800"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;