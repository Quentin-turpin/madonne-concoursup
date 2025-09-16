import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleContextHeader from 'components/ui/RoleContextHeader';
import AdminNavigationSidebar from 'components/ui/AdminNavigationSidebar';
import AuthenticationGate from 'components/ui/AuthenticationGate';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import { supabase } from 'utils/supabase';

const DataExport = () => {
  const [selectedDataTypes, setSelectedDataTypes] = useState([]);
  const [exportFormat, setExportFormat] = useState('csv');
  const [dateRange, setDateRange] = useState('all');
  const [exporting, setExporting] = useState(false);
  const [exportHistory, setExportHistory] = useState([]);
  const navigate = useNavigate();

  const dataTypes = [
    {
      id: 'users',
      label: 'User Profiles',
      description: 'All user accounts and profile information',
      icon: 'Users',
      estimatedSize: '2.3 MB'
    },
    {
      id: 'competitions',
      label: 'Competitions',
      description: 'Competition details and configurations',
      icon: 'Trophy',
      estimatedSize: '1.8 MB'
    },
    {
      id: 'candidates',
      label: 'Competition Candidates',
      description: 'Candidate registrations and participation data',
      icon: 'UserCheck',
      estimatedSize: '5.1 MB'
    },
    {
      id: 'responses',
      label: 'Candidate Responses',
      description: 'All submitted answers and evaluations',
      icon: 'FileText',
      estimatedSize: '12.7 MB'
    },
    {
      id: 'statistics',
      label: 'Competition Statistics',
      description: 'Performance metrics and analytics',
      icon: 'BarChart3',
      estimatedSize: '0.8 MB'
    }
  ];

  const exportFormats = [
    { id: 'csv', label: 'CSV', description: 'Comma-separated values' },
    { id: 'json', label: 'JSON', description: 'JavaScript Object Notation' },
    { id: 'xlsx', label: 'Excel', description: 'Microsoft Excel format' }
  ];

  const dateRanges = [
    { id: 'all', label: 'All Time' },
    { id: 'last_30_days', label: 'Last 30 Days' },
    { id: 'last_3_months', label: 'Last 3 Months' },
    { id: 'last_6_months', label: 'Last 6 Months' },
    { id: 'last_year', label: 'Last Year' }
  ];

  const handleDataTypeToggle = (dataTypeId) => {
    setSelectedDataTypes(prev => 
      prev.includes(dataTypeId)
        ? prev.filter(id => id !== dataTypeId)
        : [...prev, dataTypeId]
    );
  };

  const handleExport = async () => {
    if (selectedDataTypes.length === 0) {
      alert('Please select at least one data type to export');
      return;
    }

    setExporting(true);
    try {
      const exportData = {};

      for (const dataType of selectedDataTypes) {
        let query = supabase.from(getTableName(dataType)).select('*');
        
        if (dateRange !== 'all') {
          const date = getDateFilter(dateRange);
          query = query.gte('created_at', date.toISOString());
        }

        const { data, error } = await query;
        if (error) throw error;

        exportData[dataType] = data;
      }

      // Generate and download file
      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: 'application/json'
      });
      
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `data_export_${new Date().toISOString().split('T')[0]}.${exportFormat}`;
      a.click();
      window.URL.revokeObjectURL(url);

      // Add to export history
      const newExport = {
        id: Date.now(),
        dataTypes: selectedDataTypes,
        format: exportFormat,
        dateRange,
        timestamp: new Date().toISOString(),
        size: blob.size
      };
      setExportHistory(prev => [newExport, ...prev.slice(0, 9)]);

    } catch (error) {
      setError('Export failed: ' + error.message);
    } finally {
      setExporting(false);
    }
  };

  const getTableName = (dataType) => {
    switch (dataType) {
      case 'users': return 'user_profiles';
      case 'competitions': return 'competitions';
      case 'candidates': return 'competition_candidates';
      case 'responses': return 'candidate_responses';
      case 'statistics': return 'competition_statistics';
      default: return dataType;
    }
  };

  const getDateFilter = (range) => {
    const now = new Date();
    switch (range) {
      case 'last_30_days':
        return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      case 'last_3_months':
        return new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      case 'last_6_months':
        return new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
      case 'last_year':
        return new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      default:
        return new Date(0);
    }
  };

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
                    Data Export
                  </h1>
                  <p className="text-lg text-text-secondary mt-2">
                    Export system data for backup or analysis
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => navigate('/admin-dashboard')}
                  iconName="ArrowLeft"
                  iconSize={16}
                >
                  Back to Dashboard
                </Button>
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Export Configuration */}
              <div className="space-y-6">
                {/* Data Types Selection */}
                <div className="bg-surface rounded-lg border border-border p-6">
                  <h2 className="text-xl font-semibold text-text-primary mb-4">
                    Select Data Types
                  </h2>
                  <div className="space-y-3">
                    {dataTypes.map((dataType) => (
                      <label
                        key={dataType.id}
                        className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-secondary-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedDataTypes.includes(dataType.id)}
                          onChange={() => handleDataTypeToggle(dataType.id)}
                          className="rounded border-border"
                        />
                        <Icon name={dataType.icon} size={20} className="text-primary" />
                        <div className="flex-1">
                          <div className="font-medium text-text-primary">{dataType.label}</div>
                          <div className="text-sm text-text-secondary">{dataType.description}</div>
                        </div>
                        <div className="text-xs text-text-muted">{dataType.estimatedSize}</div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Export Options */}
                <div className="bg-surface rounded-lg border border-border p-6">
                  <h2 className="text-xl font-semibold text-text-primary mb-4">
                    Export Options
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Export Format
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {exportFormats.map((format) => (
                          <label
                            key={format.id}
                            className={`flex items-center justify-center p-3 border rounded-lg cursor-pointer transition-colors ${
                              exportFormat === format.id
                                ? 'border-primary bg-primary-50 text-primary'
                                : 'border-border hover:border-primary'
                            }`}
                          >
                            <input
                              type="radio"
                              name="format"
                              value={format.id}
                              checked={exportFormat === format.id}
                              onChange={(e) => setExportFormat(e.target.value)}
                              className="sr-only"
                            />
                            <div className="text-center">
                              <div className="font-medium">{format.label}</div>
                              <div className="text-xs opacity-75">{format.description}</div>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">
                        Date Range
                      </label>
                      <select
                        value={dateRange}
                        onChange={(e) => setDateRange(e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                      >
                        {dateRanges.map((range) => (
                          <option key={range.id} value={range.id}>
                            {range.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Export Action */}
                <div className="bg-surface rounded-lg border border-border p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-text-primary">Ready to Export</h3>
                      <p className="text-sm text-text-secondary">
                        {selectedDataTypes.length} data type{selectedDataTypes.length !== 1 ? 's' : ''} selected
                      </p>
                    </div>
                    <Button
                      onClick={handleExport}
                      disabled={exporting || selectedDataTypes.length === 0}
                      loading={exporting}
                      iconName="Download"
                      iconSize={16}
                    >
                      {exporting ? 'Exporting...' : 'Export Data'}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Export History */}
              <div className="bg-surface rounded-lg border border-border p-6">
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  Export History
                </h2>
                
                {exportHistory.length === 0 ? (
                  <div className="text-center py-8 text-text-secondary">
                    <Icon name="Download" size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No exports yet</p>
                    <p className="text-sm">Your export history will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {exportHistory.map((exportItem) => (
                      <div key={exportItem.id} className="border border-border rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-text-primary">
                              {exportItem.dataTypes.join(', ')} Export
                            </div>
                            <div className="text-sm text-text-secondary">
                              {new Date(exportItem.timestamp).toLocaleString()} • 
                              {exportItem.format.toUpperCase()} • 
                              {(exportItem.size / 1024 / 1024).toFixed(2)} MB
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            iconName="Download"
                            iconSize={14}
                          >
                            Re-download
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthenticationGate>
  );
};

export default DataExport;