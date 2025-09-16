import React, { useState } from 'react';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Icon from 'components/AppIcon';

const ExportPanel = ({ onClose, onExport }) => {
  const [format, setFormat] = useState('csv');
  const [selectedFields, setSelectedFields] = useState([
    'full_name',
    'email',
    'discord_username',
    'specialty',
    'created_at',
    'status'
  ]);
  const [loading, setLoading] = useState(false);

  const availableFields = [
    { id: 'full_name', label: 'Full Name' },
    { id: 'email', label: 'Email' },
    { id: 'discord_username', label: 'Discord Username' },
    { id: 'rp_character_name', label: 'RP Character Name' },
    { id: 'specialty', label: 'Specialty' },
    { id: 'role', label: 'Role' },
    { id: 'status', label: 'Status' },
    { id: 'verification_status', label: 'Verification Status' },
    { id: 'created_at', label: 'Registration Date' },
    { id: 'last_active', label: 'Last Active' },
    { id: 'competition_count', label: 'Competition Count' }
  ];

  const handleFieldToggle = (fieldId) => {
    if (selectedFields.includes(fieldId)) {
      setSelectedFields(selectedFields.filter(id => id !== fieldId));
    } else {
      setSelectedFields([...selectedFields, fieldId]);
    }
  };

  const handleExport = async () => {
    if (selectedFields.length === 0) {
      alert('Please select at least one field to export');
      return;
    }

    setLoading(true);
    await onExport(format, selectedFields);
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name="Download" size={24} className="text-primary" />
            <h2 className="text-xl font-semibold text-text-primary">Export Candidates</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
            iconSize={20}
          />
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 140px)' }}>
          {/* Export Format */}
          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-primary mb-3">Export Format</h3>
            <div className="grid grid-cols-2 gap-4">
              <div
                className={`border-2 rounded-lg p-4 cursor-pointer transition-colors duration-200 ${
                  format === 'csv' ? 'border-primary bg-primary-50' : 'border-border hover:border-primary'
                }`}
                onClick={() => setFormat('csv')}
              >
                <div className="flex items-center space-x-3">
                  <Icon name="FileText" size={20} className={format === 'csv' ? 'text-primary' : 'text-text-secondary'} />
                  <div>
                    <p className="font-medium text-text-primary">CSV</p>
                    <p className="text-sm text-text-secondary">Comma-separated values</p>
                  </div>
                </div>
              </div>
              <div
                className={`border-2 rounded-lg p-4 cursor-pointer transition-colors duration-200 ${
                  format === 'pdf' ? 'border-primary bg-primary-50' : 'border-border hover:border-primary'
                }`}
                onClick={() => setFormat('pdf')}
              >
                <div className="flex items-center space-x-3">
                  <Icon name="FileText" size={20} className={format === 'pdf' ? 'text-primary' : 'text-text-secondary'} />
                  <div>
                    <p className="font-medium text-text-primary">PDF</p>
                    <p className="text-sm text-text-secondary">Portable document format</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Field Selection */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-medium text-text-primary">Select Fields</h3>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedFields(availableFields.map(f => f.id))}
                  disabled={selectedFields.length === availableFields.length}
                >
                  Select All
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedFields([])}
                  disabled={selectedFields.length === 0}
                >
                  Clear All
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {availableFields.map((field) => (
                <label
                  key={field.id}
                  className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-secondary-50 cursor-pointer"
                >
                  <Input
                    type="checkbox"
                    checked={selectedFields.includes(field.id)}
                    onChange={() => handleFieldToggle(field.id)}
                  />
                  <span className="text-sm text-text-primary">{field.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Export Options */}
          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-primary mb-3">Export Options</h3>
            <div className="bg-secondary-50 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-2">
                <Icon name="Info" size={16} className="text-info" />
                <p className="text-sm font-medium text-text-primary">Export Information</p>
              </div>
              <ul className="text-sm text-text-secondary space-y-1 ml-5">
                <li>• Export will include all candidates matching current filters</li>
                <li>• File will be automatically downloaded to your device</li>
                <li>• Large exports may take a few moments to process</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="text-sm text-text-secondary">
            {selectedFields.length} of {availableFields.length} fields selected
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleExport}
              disabled={loading || selectedFields.length === 0}
              iconName="Download"
              iconSize={16}
            >
              {loading ? 'Exporting...' : 'Export Data'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportPanel;