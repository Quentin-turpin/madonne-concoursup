import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleContextHeader from 'components/ui/RoleContextHeader';
import AdminNavigationSidebar from 'components/ui/AdminNavigationSidebar';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Icon from 'components/AppIcon';
import CandidateTable from './components/CandidateTable';
import CandidateFilters from './components/CandidateFilters';
import CandidateModal from './components/CandidateModal';
import BulkActionsPanel from './components/BulkActionsPanel';
import ExportPanel from './components/ExportPanel';
import candidateService from 'utils/candidateService';

const CandidateManagementDashboard = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [activeTab, setActiveTab] = useState('active');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    specialty: '',
    registrationPeriod: '',
    verificationStatus: '',
    competitionHistory: ''
  });
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [showExportPanel, setShowExportPanel] = useState(false);
  const [statistics, setStatistics] = useState({
    total: 0,
    active: 0,
    pending: 0,
    completed: 0,
    archived: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    loadCandidates();
  }, [activeTab, filters, searchTerm]);

  const loadCandidates = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await candidateService.getCandidates({
        status: activeTab,
        search: searchTerm,
        ...filters
      });

      if (result?.success) {
        setCandidates(result.data || []);
        // Update statistics
        const stats = await candidateService.getCandidateStatistics();
        if (stats?.success) {
          setStatistics(stats.data);
        }
      } else {
        setError(result?.error || 'Failed to load candidates');
      }
    } catch (error) {
      setError('Failed to load candidates');
      console.log('Error loading candidates:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedCandidates([]);
  };

  const handleCandidateSelection = (candidateId, isSelected) => {
    if (isSelected) {
      setSelectedCandidates([...selectedCandidates, candidateId]);
    } else {
      setSelectedCandidates(selectedCandidates.filter(id => id !== candidateId));
    }
  };

  const handleSelectAll = (isSelected) => {
    if (isSelected) {
      setSelectedCandidates(candidates.map(c => c.id));
    } else {
      setSelectedCandidates([]);
    }
  };

  const handleStatusChange = async (candidateId, newStatus) => {
    try {
      const result = await candidateService.updateCandidateStatus(candidateId, newStatus);
      if (result?.success) {
        loadCandidates();
      } else {
        setError(result?.error || 'Failed to update candidate status');
      }
    } catch (error) {
      setError('Failed to update candidate status');
      console.log('Error updating candidate status:', error);
    }
  };

  const handleBulkAction = async (action) => {
    if (selectedCandidates.length === 0) return;

    try {
      let result;
      switch (action) {
        case 'approve':
          result = await candidateService.bulkUpdateStatus(selectedCandidates, 'active');
          break;
        case 'reject':
          result = await candidateService.bulkUpdateStatus(selectedCandidates, 'rejected');
          break;
        case 'archive':
          result = await candidateService.bulkUpdateStatus(selectedCandidates, 'archived');
          break;
        default:
          return;
      }

      if (result?.success) {
        setSelectedCandidates([]);
        loadCandidates();
      } else {
        setError(result?.error || 'Failed to perform bulk action');
      }
    } catch (error) {
      setError('Failed to perform bulk action');
      console.log('Error performing bulk action:', error);
    }
  };

  const handleExport = async (format, selectedFields) => {
    try {
      const result = await candidateService.exportCandidates({
        format,
        fields: selectedFields,
        status: activeTab,
        filters
      });

      if (result?.success) {
        // Trigger download
        const blob = new Blob([result.data], { 
          type: format === 'csv' ? 'text/csv' : 'application/pdf' 
        });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `candidates_${activeTab}_${new Date().toISOString().split('T')[0]}.${format}`;
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        setError(result?.error || 'Failed to export candidates');
      }
    } catch (error) {
      setError('Failed to export candidates');
      console.log('Error exporting candidates:', error);
    }
  };

  const tabs = [
    { id: 'active', label: 'Active', count: statistics.active },
    { id: 'pending', label: 'Pending Approval', count: statistics.pending },
    { id: 'completed', label: 'Completed', count: statistics.completed },
    { id: 'archived', label: 'Archived', count: statistics.archived }
  ];

  return (
    <div className="min-h-screen bg-background">
      <RoleContextHeader />
      <AdminNavigationSidebar />
      
      <div className="lg:ml-64 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-heading font-bold text-text-primary">
                  Candidate Management
                </h1>
                <p className="text-lg text-text-secondary mt-2">
                  Comprehensive oversight of all registered candidates
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => setShowExportPanel(true)}
                  iconName="Download"
                  iconSize={16}
                >
                  Export
                </Button>
                <Button
                  onClick={() => navigate('/competition-creation-wizard')}
                  iconName="Plus"
                  iconSize={16}
                >
                  New Competition
                </Button>
              </div>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-surface rounded-lg p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Total Candidates</p>
                  <p className="text-2xl font-semibold text-text-primary">{statistics.total}</p>
                </div>
                <Icon name="Users" size={24} className="text-primary" />
              </div>
            </div>
            <div className="bg-surface rounded-lg p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Active</p>
                  <p className="text-2xl font-semibold text-success">{statistics.active}</p>
                </div>
                <Icon name="CheckCircle" size={24} className="text-success" />
              </div>
            </div>
            <div className="bg-surface rounded-lg p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Pending</p>
                  <p className="text-2xl font-semibold text-warning">{statistics.pending}</p>
                </div>
                <Icon name="Clock" size={24} className="text-warning" />
              </div>
            </div>
            <div className="bg-surface rounded-lg p-6 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Completed</p>
                  <p className="text-2xl font-semibold text-info">{statistics.completed}</p>
                </div>
                <Icon name="Award" size={24} className="text-info" />
              </div>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="bg-error-50 border border-error-200 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-2">
                <Icon name="AlertCircle" size={16} className="text-error" />
                <p className="text-sm text-error">{error}</p>
                <button 
                  onClick={() => setError(null)}
                  className="ml-auto text-error hover:text-error-700"
                >
                  <Icon name="X" size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Search and Filters */}
          <div className="bg-surface rounded-lg border border-border mb-6">
            <div className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 mb-4">
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder="Search candidates by name, email, or Discord username..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Button
                  variant="outline"
                  onClick={() => setShowBulkActions(!showBulkActions)}
                  disabled={selectedCandidates.length === 0}
                  iconName="Settings"
                  iconSize={16}
                >
                  Bulk Actions ({selectedCandidates.length})
                </Button>
              </div>

              <CandidateFilters
                filters={filters}
                onFiltersChange={setFilters}
                onReset={() => setFilters({
                  specialty: '',
                  registrationPeriod: '',
                  verificationStatus: '',
                  competitionHistory: ''
                })}
              />
            </div>
          </div>

          {/* Bulk Actions Panel */}
          {showBulkActions && (
            <BulkActionsPanel
              selectedCount={selectedCandidates.length}
              onAction={handleBulkAction}
              onClose={() => setShowBulkActions(false)}
            />
          )}

          {/* Tabs */}
          <div className="bg-surface rounded-lg border border-border">
            <div className="border-b border-border">
              <nav className="flex space-x-8 px-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                      activeTab === tab.id
                        ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
                    }`}
                  >
                    {tab.label}
                    {tab.count > 0 && (
                      <span className="ml-2 px-2 py-1 text-xs bg-secondary-100 text-text-secondary rounded-full">
                        {tab.count}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>

            {/* Candidate Table */}
            <CandidateTable
              candidates={candidates}
              loading={loading}
              selectedCandidates={selectedCandidates}
              onCandidateSelection={handleCandidateSelection}
              onSelectAll={handleSelectAll}
              onStatusChange={handleStatusChange}
              onViewProfile={(candidate) => {
                setSelectedCandidate(candidate);
                setShowModal(true);
              }}
            />
          </div>
        </div>
      </div>

      {/* Modals */}
      {showModal && (
        <CandidateModal
          candidate={selectedCandidate}
          onClose={() => {
            setShowModal(false);
            setSelectedCandidate(null);
          }}
          onStatusChange={handleStatusChange}
        />
      )}

      {showExportPanel && (
        <ExportPanel
          onClose={() => setShowExportPanel(false)}
          onExport={handleExport}
        />
      )}
    </div>
  );
};

export default CandidateManagementDashboard;