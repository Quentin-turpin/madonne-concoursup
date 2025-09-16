import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import CompetitionCard from './CompetitionCard';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CompetitionTabs = ({ competitions, onEdit, onViewResults, onDuplicate }) => {
  const [activeTab, setActiveTab] = useState('active');
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = [
    { id: 'active', label: 'Actifs', icon: 'Play', count: competitions.filter(c => c.status === 'active').length },
    { id: 'draft', label: 'Brouillons', icon: 'Edit', count: competitions.filter(c => c.status === 'draft').length },
    { id: 'completed', label: 'Terminés', icon: 'CheckCircle', count: competitions.filter(c => c.status === 'completed').length },
    { id: 'archived', label: 'Archivés', icon: 'Archive', count: competitions.filter(c => c.status === 'archived').length }
  ];

  const filteredCompetitions = competitions.filter(competition => {
    const matchesTab = competition.status === activeTab;
    const matchesSearch = competition.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         competition.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="bg-surface rounded-lg border border-border">
      {/* Tab Navigation */}
      <div className="border-b border-border">
        <div className="flex items-center justify-between p-6 pb-0">
          <div className="flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-secondary hover:text-text-primary hover:bg-secondary-50'
                }`}
              >
                <Icon name={tab.icon} size={16} />
                <span>{tab.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id
                    ? 'bg-primary-700 text-primary-foreground'
                    : 'bg-secondary-100 text-text-muted'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Input
                type="search"
                placeholder="Rechercher un concours..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
              <Icon
                name="Search"
                size={16}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted"
              />
            </div>
            <Button variant="ghost" size="sm" iconName="Filter" iconSize={16}>
              Filtrer
            </Button>
          </div>
        </div>
        <div className="px-6 pb-4">
          <div className="h-px bg-border"></div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {filteredCompetitions.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-secondary-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Search" size={24} className="text-text-muted" />
            </div>
            <h3 className="text-lg font-medium text-text-primary mb-2">
              {searchTerm ? 'Aucun résultat trouvé' : 'Aucun concours'}
            </h3>
            <p className="text-text-secondary mb-4">
              {searchTerm 
                ? `Aucun concours ne correspond à "${searchTerm}"`
                : `Aucun concours ${activeTab === 'active' ? 'actif' : activeTab === 'draft' ? 'en brouillon' : activeTab === 'completed' ? 'terminé' : 'archivé'} pour le moment`
              }
            </p>
            {activeTab === 'draft' && (
              <Button variant="primary" iconName="Plus" iconPosition="left">
                Créer un nouveau concours
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCompetitions.map((competition) => (
              <CompetitionCard
                key={competition.id}
                competition={competition}
                onEdit={onEdit}
                onViewResults={onViewResults}
                onDuplicate={onDuplicate}
              />
            ))}
          </div>
        )}
      </div>

      {/* Load More */}
      {filteredCompetitions.length > 0 && filteredCompetitions.length % 6 === 0 && (
        <div className="border-t border-border p-6 text-center">
          <Button variant="ghost" iconName="ChevronDown" iconPosition="right">
            Charger plus de concours
          </Button>
        </div>
      )}
    </div>
  );
};

export default CompetitionTabs;