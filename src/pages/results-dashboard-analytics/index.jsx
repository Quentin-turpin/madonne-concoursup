import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleContextHeader from '../../components/ui/RoleContextHeader';
import AdminNavigationSidebar from '../../components/ui/AdminNavigationSidebar';
import Button from '../../components/ui/Button';
import AnalyticsOverview from './components/AnalyticsOverview';
import ParticipantPerformance from './components/ParticipantPerformance';
import ModuleAnalysis from './components/ModuleAnalysis';
import MetricsCards from './components/MetricsCards';
import FilterPanel from './components/FilterPanel';
import ExportPanel from './components/ExportPanel';
import Icon from '../../components/AppIcon';


const ResultsDashboardAnalytics = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [filters, setFilters] = useState({
    dateRange: 'last_30_days',
    competitionType: 'all',
    department: 'all',
    status: 'all'
  });
  const navigate = useNavigate();

  // Mock analytics data
  const mockAnalyticsData = {
    metrics: [
      {
        title: 'Total Participants',
        value: '2,847',
        change: '+12.3%',
        changeType: 'positive',
        icon: 'Users',
        description: 'vs last month'
      },
      {
        title: 'Average Score',
        value: '74.2%',
        change: '+2.8%',
        changeType: 'positive',
        icon: 'Target',
        description: 'across all competitions'
      },
      {
        title: 'Completion Rate',
        value: '87.5%',
        change: '+5.2%',
        changeType: 'positive',
        icon: 'CheckCircle',
        description: 'module completion'
      },
      {
        title: 'Active Competitions',
        value: '24',
        change: '+3',
        changeType: 'positive',
        icon: 'Trophy',
        description: 'currently running'
      }
    ],
    chartData: {
      participantTrends: [
        { month: 'Jan', participants: 156, completions: 134 },
        { month: 'Feb', participants: 187, completions: 162 },
        { month: 'Mar', participants: 203, completions: 178 },
        { month: 'Apr', participants: 245, completions: 214 },
        { month: 'May', participants: 289, completions: 253 },
        { month: 'Jun', participants: 324, completions: 281 }
      ],
      scoreDistribution: [
        { range: '0-20%', count: 45, percentage: 3.2 },
        { range: '21-40%', count: 89, percentage: 6.3 },
        { range: '41-60%', count: 234, percentage: 16.8 },
        { range: '61-80%', count: 678, percentage: 48.5 },
        { range: '81-100%', count: 354, percentage: 25.2 }
      ]
    },
    lastUpdated: new Date()
  };

  useEffect(() => {
    const loadAnalyticsData = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setAnalyticsData(mockAnalyticsData);
      setIsLoading(false);
    };

    loadAnalyticsData();
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleExport = (format) => {
    console.log(`Exporting analytics data in ${format} format`);
    // Implement export functionality
  };

  const tabs = [
    { id: 'overview', label: 'Competition Overview', icon: 'BarChart3' },
    { id: 'participants', label: 'Participant Performance', icon: 'Users' },
    { id: 'modules', label: 'Module Analysis', icon: 'BookOpen' }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <RoleContextHeader />
        <AdminNavigationSidebar />
        <div className="lg:ml-64 pt-16">
          <div className="flex items-center justify-center h-96">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <span className="text-text-secondary">Loading analytics data...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <AnalyticsOverview data={analyticsData} />;
      case 'participants':
        return <ParticipantPerformance data={analyticsData} />;
      case 'modules':
        return <ModuleAnalysis data={analyticsData} />;
      default:
        return <AnalyticsOverview data={analyticsData} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleContextHeader />
      <AdminNavigationSidebar />
      
      <div className="lg:ml-64 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumbs */}
          <nav className="flex mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2">
              <li>
                <button
                  onClick={() => navigate('/admin-dashboard')}
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  Dashboard
                </button>
              </li>
              <li className="text-text-muted">/</li>
              <li className="text-text-primary font-medium">Analytics</li>
            </ol>
          </nav>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-text-primary">Results Dashboard & Analytics</h1>
                <p className="text-text-secondary mt-2">
                  Comprehensive insights into competition performance and participant analytics
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.location.reload()}
                  iconName="RefreshCw"
                  iconSize={16}
                >
                  Refresh
                </Button>
                <ExportPanel onExport={handleExport} />
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-6">
            <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
          </div>

          {/* Metrics Cards */}
          <div className="mb-8">
            <MetricsCards metrics={analyticsData?.metrics || []} />
          </div>

          {/* Tabs */}
          <div className="bg-surface rounded-lg shadow-sm border border-border">
            <div className="border-b border-border">
              <nav className="flex space-x-8 px-6" aria-label="Tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                      activeTab === tab.id
                        ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
                    }`}
                  >
                    <span className="w-5 h-5">
                      <Icon name={tab.icon} size={18} />
                    </span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {renderTabContent()}
            </div>
          </div>

          {/* Last Updated */}
          <div className="mt-6 text-center">
            <p className="text-sm text-text-muted">
              Last updated: {analyticsData?.lastUpdated?.toLocaleString() || 'Never'}
              <button
                onClick={() => window.location.reload()}
                className="ml-2 text-primary hover:text-primary-600 transition-colors"
              >
                Update now
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboardAnalytics;