import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleContextHeader from 'components/ui/RoleContextHeader';
import AdminNavigationSidebar from 'components/ui/AdminNavigationSidebar';
import AuthenticationGate from 'components/ui/AuthenticationGate';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Icon from 'components/AppIcon';
import { supabase } from 'utils/supabase';

const CompetitionManagement = () => {
  const [competitions, setCompetitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedCompetitions, setSelectedCompetitions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadCompetitions();
  }, []);

  const loadCompetitions = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('competitions')
        .select(`
          *,
          created_by:user_profiles!competitions_created_by_fkey(full_name, email),
          assessment_modules(id, title, module_type),
          competition_candidates(id, candidate_id),
          competition_statistics(total_candidates, completed_candidates, average_score)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setCompetitions(data || []);
    } catch (error) {
      setError('Failed to load competitions: ' + error.message);
      console.error('Error loading competitions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (competitionId, newStatus) => {
    try {
      const { error } = await supabase
        .from('competitions')
        .update({ 
          status: newStatus,
          updated_at: new Date().toISOString()
        })
        .eq('id', competitionId);

      if (error) throw error;

      await loadCompetitions();
    } catch (error) {
      setError('Failed to update competition status: ' + error.message);
    }
  };

  const handleDeleteCompetition = async (competitionId) => {
    if (!window.confirm('Are you sure you want to delete this competition? This action cannot be undone.')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('competitions')
        .delete()
        .eq('id', competitionId);

      if (error) throw error;

      await loadCompetitions();
    } catch (error) {
      setError('Failed to delete competition: ' + error.message);
    }
  };

  const filteredCompetitions = competitions.filter(competition => {
    const matchesSearch = competition.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         competition.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || competition.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success-50 text-success border-success-200';
      case 'draft':
        return 'bg-warning-50 text-warning border-warning-200';
      case 'completed':
        return 'bg-primary-50 text-primary border-primary-200';
      case 'archived':
        return 'bg-secondary-50 text-secondary border-secondary-200';
      default:
        return 'bg-secondary-50 text-secondary border-secondary-200';
    }
  };

  if (loading) {
    return (
      <AuthenticationGate requireRole="admin">
        <div className="min-h-screen bg-background">
          <RoleContextHeader />
          <AdminNavigationSidebar />
          <div className="lg:ml-64 pt-16">
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-text-secondary">Loading competitions...</p>
              </div>
            </div>
          </div>
        </div>
      </AuthenticationGate>
    );
  }

  return (
    <AuthenticationGate requireRole="admin">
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
                    Competition Management
                  </h1>
                  <p className="text-lg text-text-secondary mt-2">
                    Manage all competitions and their settings
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <Button
                    variant="outline"
                    onClick={loadCompetitions}
                    iconName="RefreshCw"
                    iconSize={16}
                  >
                    Refresh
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
            <div className="bg-surface rounded-lg border border-border p-6 mb-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder="Search competitions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
                <div className="flex items-center space-x-4">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="draft">Draft</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Competitions Table */}
            <div className="bg-surface rounded-lg border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-secondary-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Competition
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Participants
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Created
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-border">
                    {filteredCompetitions.map((competition) => (
                      <tr key={competition.id} className="hover:bg-secondary-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-text-primary">
                              {competition.title}
                            </div>
                            <div className="text-sm text-text-secondary">
                              {competition.competition_type} • {competition.assessment_modules?.length || 0} modules
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <select
                            value={competition.status}
                            onChange={(e) => handleStatusChange(competition.id, e.target.value)}
                            className={`text-xs px-2 py-1 border rounded ${getStatusColor(competition.status)}`}
                          >
                            <option value="draft">Draft</option>
                            <option value="active">Active</option>
                            <option value="completed">Completed</option>
                            <option value="archived">Archived</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                          {competition.competition_candidates?.length || 0}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                          {new Date(competition.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => navigate(`/competition-creation-wizard?edit=${competition.id}`)}
                              iconName="Edit"
                              iconSize={14}
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => navigate(`/results-dashboard-analytics?competition=${competition.id}`)}
                              iconName="BarChart3"
                              iconSize={14}
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteCompetition(competition.id)}
                              iconName="Trash2"
                              iconSize={14}
                              className="text-error hover:text-error-700"
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthenticationGate>
  );
};

export default CompetitionManagement;