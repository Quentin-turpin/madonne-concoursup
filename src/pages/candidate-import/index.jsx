import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleContextHeader from 'components/ui/RoleContextHeader';
import AdminNavigationSidebar from 'components/ui/AdminNavigationSidebar';
import AuthenticationGate from 'components/ui/AuthenticationGate';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import { supabase } from 'utils/supabase';

const CandidateImport = () => {
  const [file, setFile] = useState(null);
  const [importing, setImporting] = useState(false);
  const [importResults, setImportResults] = useState(null);
  const [previewData, setPreviewData] = useState([]);
  const [mappingConfig, setMappingConfig] = useState({
    full_name: '',
    email: '',
    discord_username: '',
    rp_character_name: '',
    role: 'candidate'
  });
  const navigate = useNavigate();

  const handleFileSelect = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      parseCSVFile(selectedFile);
    }
  };

  const parseCSVFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const lines = text.split('\n');
      const headers = lines[0].split(',').map(h => h.trim());
      const data = lines.slice(1, 6).map(line => {
        const values = line.split(',').map(v => v.trim());
        return headers.reduce((obj, header, index) => {
          obj[header] = values[index] || '';
          return obj;
        }, {});
      });
      setPreviewData(data.filter(row => Object.values(row).some(val => val)));
    };
    reader.readAsText(file);
  };

  const handleImport = async () => {
    if (!file) return;

    setImporting(true);
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const text = e.target.result;
        const lines = text.split('\n');
        const headers = lines[0].split(',').map(h => h.trim());
        
        const candidates = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim());
          return headers.reduce((obj, header, index) => {
            obj[header] = values[index] || '';
            return obj;
          }, {});
        }).filter(row => Object.values(row).some(val => val));

        const results = { success: 0, errors: [] };

        for (const candidate of candidates) {
          try {
            const userData = {
              full_name: candidate[mappingConfig.full_name] || '',
              email: candidate[mappingConfig.email] || '',
              discord_username: candidate[mappingConfig.discord_username] || '',
              rp_character_name: candidate[mappingConfig.rp_character_name] || '',
              role: mappingConfig.role
            };

            if (!userData.email) {
              results.errors.push(`Missing email for ${userData.full_name || 'unknown user'}`);
              continue;
            }

            // Create auth user
            const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
              email: userData.email,
              password: Math.random().toString(36).slice(-8),
              email_confirm: true,
              user_metadata: userData
            });

            if (authError) {
              results.errors.push(`Failed to create user ${userData.email}: ${authError.message}`);
              continue;
            }

            results.success++;
          } catch (error) {
            results.errors.push(`Error processing ${candidate.email || 'unknown'}: ${error.message}`);
          }
        }

        setImportResults(results);
      };
      reader.readAsText(file);
    } catch (error) {
      setError('Import failed: ' + error.message);
    } finally {
      setImporting(false);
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
                    Import Candidates
                  </h1>
                  <p className="text-lg text-text-secondary mt-2">
                    Bulk import candidates from CSV files
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => navigate('/candidate-management-dashboard')}
                  iconName="ArrowLeft"
                  iconSize={16}
                >
                  Back to Management
                </Button>
              </div>
            </div>

            {/* Import Process */}
            <div className="space-y-6">
              {/* File Upload */}
              <div className="bg-surface rounded-lg border border-border p-6">
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  1. Select CSV File
                </h2>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="csv-upload"
                  />
                  <label htmlFor="csv-upload" className="cursor-pointer">
                    <Icon name="Upload" size={48} className="text-text-muted mx-auto mb-4" />
                    <p className="text-text-primary font-medium mb-2">
                      Click to upload CSV file
                    </p>
                    <p className="text-text-secondary text-sm">
                      Supported format: CSV with headers
                    </p>
                  </label>
                </div>
                {file && (
                  <div className="mt-4 p-3 bg-success-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Icon name="File" size={16} className="text-success" />
                      <span className="text-success font-medium">{file.name}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Field Mapping */}
              {previewData.length > 0 && (
                <div className="bg-surface rounded-lg border border-border p-6">
                  <h2 className="text-xl font-semibold text-text-primary mb-4">
                    2. Map CSV Columns
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {Object.keys(mappingConfig).map((field) => (
                      <div key={field}>
                        <label className="block text-sm font-medium text-text-secondary mb-2">
                          {field.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </label>
                        <select
                          value={mappingConfig[field]}
                          onChange={(e) => setMappingConfig(prev => ({
                            ...prev,
                            [field]: e.target.value
                          }))}
                          className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                        >
                          <option value="">Select column...</option>
                          {Object.keys(previewData[0] || {}).map(header => (
                            <option key={header} value={header}>{header}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>

                  {/* Preview */}
                  <h3 className="text-lg font-medium text-text-primary mb-3">Preview</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          {Object.keys(previewData[0] || {}).map(header => (
                            <th key={header} className="text-left py-2 px-3 text-text-secondary">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {previewData.map((row, index) => (
                          <tr key={index} className="border-b border-border">
                            {Object.values(row).map((value, cellIndex) => (
                              <td key={cellIndex} className="py-2 px-3 text-text-primary">
                                {value}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Import Action */}
              {previewData.length > 0 && (
                <div className="bg-surface rounded-lg border border-border p-6">
                  <h2 className="text-xl font-semibold text-text-primary mb-4">
                    3. Import Candidates
                  </h2>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-text-secondary">
                        Ready to import {previewData.length} candidates
                      </p>
                    </div>
                    <Button
                      onClick={handleImport}
                      disabled={importing || !Object.values(mappingConfig).some(v => v)}
                      loading={importing}
                      iconName="Upload"
                      iconSize={16}
                    >
                      {importing ? 'Importing...' : 'Start Import'}
                    </Button>
                  </div>
                </div>
              )}

              {/* Import Results */}
              {importResults && (
                <div className="bg-surface rounded-lg border border-border p-6">
                  <h2 className="text-xl font-semibold text-text-primary mb-4">
                    Import Results
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Icon name="CheckCircle" size={20} className="text-success" />
                      <span className="text-success font-medium">
                        {importResults.success} candidates imported successfully
                      </span>
                    </div>
                    
                    {importResults.errors.length > 0 && (
                      <div>
                        <div className="flex items-center space-x-2 mb-2">
                          <Icon name="AlertCircle" size={20} className="text-error" />
                          <span className="text-error font-medium">
                            {importResults.errors.length} errors occurred
                          </span>
                        </div>
                        <div className="bg-error-50 rounded-lg p-4 max-h-40 overflow-y-auto">
                          {importResults.errors.map((error, index) => (
                            <p key={index} className="text-error text-sm">{error}</p>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <Button
                      onClick={() => navigate('/candidate-management-dashboard')}
                      iconName="Users"
                      iconSize={16}
                    >
                      View Imported Candidates
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AuthenticationGate>
  );
};

export default CandidateImport;