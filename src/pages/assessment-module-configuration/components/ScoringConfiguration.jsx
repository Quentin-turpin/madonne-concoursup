import React, { useState } from 'react';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Icon from 'components/AppIcon';

const ScoringConfiguration = ({ configuration, onChange }) => {
  const [newCategory, setNewCategory] = useState({
    name: '',
    weight: 1,
    description: ''
  });
  const [showCategoryForm, setShowCategoryForm] = useState(false);

  const handleAddCategory = () => {
    if (newCategory.name.trim()) {
      onChange('weightedCategories', [
        ...configuration.weightedCategories,
        { ...newCategory, id: Date.now() }
      ]);
      setNewCategory({ name: '', weight: 1, description: '' });
      setShowCategoryForm(false);
    }
  };

  const handleRemoveCategory = (categoryId) => {
    onChange('weightedCategories', configuration.weightedCategories.filter(c => c.id !== categoryId));
  };

  const handleCategoryChange = (categoryId, field, value) => {
    onChange('weightedCategories', configuration.weightedCategories.map(c =>
      c.id === categoryId ? { ...c, [field]: value } : c
    ));
  };

  const normalizationOptions = [
    { value: 'none', label: 'None', description: 'Use raw scores without normalization' },
    { value: 'linear', label: 'Linear', description: 'Scale scores to 0-100 range' },
    { value: 'curve', label: 'Curve', description: 'Apply bell curve normalization' },
    { value: 'percentile', label: 'Percentile', description: 'Rank-based percentile scoring' }
  ];

  const totalWeight = configuration.weightedCategories.reduce((sum, category) => sum + category.weight, 0);
  const isWeightValid = totalWeight === 0 || Math.abs(totalWeight - 1) < 0.01;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-text-primary">Scoring Configuration</h3>
        <div className="text-sm text-text-secondary">
          Advanced scoring and normalization settings
        </div>
      </div>

      {/* Basic Scoring Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Passing Threshold (%)
          </label>
          <Input
            type="number"
            min="0"
            max="100"
            value={configuration.passingThreshold}
            onChange={(e) => onChange('passingThreshold', parseInt(e.target.value))}
            placeholder="70"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">
            Normalization Method
          </label>
          <select
            value={configuration.normalization}
            onChange={(e) => onChange('normalization', e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {normalizationOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-text-secondary mt-1">
            {normalizationOptions.find(opt => opt.value === configuration.normalization)?.description}
          </p>
        </div>
      </div>

      {/* Bonus Points */}
      <div className="bg-secondary-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-text-primary">Bonus Points System</h4>
          <label className="flex items-center space-x-2">
            <Input
              type="checkbox"
              checked={configuration.bonusPoints}
              onChange={(e) => onChange('bonusPoints', e.target.checked)}
            />
            <span className="text-sm text-text-primary">Enable bonus points</span>
          </label>
        </div>

        {configuration.bonusPoints && (
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Perfect Score Bonus (%)
                </label>
                <Input
                  type="number"
                  min="0"
                  max="50"
                  value={configuration.perfectScoreBonus || 5}
                  onChange={(e) => onChange('perfectScoreBonus', parseInt(e.target.value))}
                  placeholder="5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Early Completion Bonus (%)
                </label>
                <Input
                  type="number"
                  min="0"
                  max="20"
                  value={configuration.earlyCompletionBonus || 2}
                  onChange={(e) => onChange('earlyCompletionBonus', parseInt(e.target.value))}
                  placeholder="2"
                />
              </div>
            </div>
            
            <div className="bg-info-50 border border-info-200 rounded p-3">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name="Info" size={16} className="text-info" />
                <span className="text-sm font-medium text-info">Bonus Point Rules</span>
              </div>
              <ul className="text-sm text-info space-y-1">
                <li>• Perfect score bonus: Applied when candidate answers all questions correctly</li>
                <li>• Early completion bonus: Applied when finished with 25% or more time remaining</li>
                <li>• Bonus points are calculated after normalization</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Weighted Categories */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-text-primary">Weighted Categories</h4>
          <div className="flex items-center space-x-3">
            <div className="text-sm text-text-secondary">
              Total Weight: {totalWeight.toFixed(2)}
              {!isWeightValid && <span className="text-error ml-1">(Must equal 1.0)</span>}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCategoryForm(!showCategoryForm)}
              iconName="Plus"
              iconSize={16}
            >
              Add Category
            </Button>
          </div>
        </div>

        {/* Add Category Form */}
        {showCategoryForm && (
          <div className="border border-border rounded-lg p-4 mb-4">
            <h5 className="font-medium text-text-primary mb-3">Add Weighted Category</h5>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Category Name
                </label>
                <Input
                  type="text"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                  placeholder="e.g., Knowledge, Skills, Attitude"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Weight (0.0 - 1.0)
                </label>
                <Input
                  type="number"
                  min="0"
                  max="1"
                  step="0.01"
                  value={newCategory.weight}
                  onChange={(e) => setNewCategory({ ...newCategory, weight: parseFloat(e.target.value) })}
                  placeholder="0.33"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Description
                </label>
                <textarea
                  value={newCategory.description}
                  onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  rows="2"
                  placeholder="What does this category evaluate?"
                />
              </div>

              <div className="flex items-center space-x-3">
                <Button
                  onClick={handleAddCategory}
                  iconName="Plus"
                  iconSize={16}
                >
                  Add Category
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCategoryForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Categories List */}
        <div className="space-y-3">
          {configuration.weightedCategories.length === 0 ? (
            <div className="text-center py-8 text-text-secondary">
              <Icon name="BarChart3" size={48} className="mx-auto mb-4 opacity-50" />
              <p>No weighted categories configured</p>
              <p className="text-sm">Add categories to enable weighted scoring</p>
            </div>
          ) : (
            configuration.weightedCategories.map((category) => (
              <div key={category.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <Input
                        type="text"
                        value={category.name}
                        onChange={(e) => handleCategoryChange(category.id, 'name', e.target.value)}
                        className="font-medium"
                        placeholder="Category name"
                      />
                      <div className="text-sm text-text-secondary">
                        Weight: {(category.weight * 100).toFixed(0)}%
                      </div>
                    </div>
                    <textarea
                      value={category.description}
                      onChange={(e) => handleCategoryChange(category.id, 'description', e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-md text-sm"
                      rows="2"
                      placeholder="Category description"
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveCategory(category.id)}
                    iconName="Trash2"
                    iconSize={16}
                    className="text-error hover:text-error-700 ml-2"
                  />
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <label className="block text-xs font-medium text-text-secondary mb-1">
                      Weight
                    </label>
                    <Input
                      type="number"
                      min="0"
                      max="1"
                      step="0.01"
                      value={category.weight}
                      onChange={(e) => handleCategoryChange(category.id, 'weight', parseFloat(e.target.value))}
                      className="text-sm"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-text-secondary mb-1">Visual Weight</div>
                    <div className="w-full bg-secondary-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-200"
                        style={{ width: `${Math.min(category.weight * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Score Distribution Preview */}
      <div className="bg-secondary-50 rounded-lg p-4">
        <h4 className="font-medium text-text-primary mb-3">Score Distribution Preview</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-semibold text-success">85-100</div>
            <div className="text-text-secondary">Excellent</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-warning">70-84</div>
            <div className="text-text-secondary">Good</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-semibold text-error">0-69</div>
            <div className="text-text-secondary">Needs Improvement</div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-background rounded border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Passing Threshold:</span>
            <span className="font-medium text-text-primary">{configuration.passingThreshold}%</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Normalization:</span>
            <span className="font-medium text-text-primary capitalize">{configuration.normalization}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Bonus Points:</span>
            <span className="font-medium text-text-primary">{configuration.bonusPoints ? 'Enabled' : 'Disabled'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoringConfiguration;