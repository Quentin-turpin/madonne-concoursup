import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ExportPanel = ({ onExport }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [selectedData, setSelectedData] = useState(['overview', 'participants', 'modules']);

  const exportOptions = [
    { value: 'pdf', label: 'PDF Report', icon: 'FileText' },
    { value: 'excel', label: 'Excel Spreadsheet', icon: 'Sheet' },
    { value: 'csv', label: 'CSV Data', icon: 'Database' }
  ];

  const dataOptions = [
    { value: 'overview', label: 'Competition Overview' },
    { value: 'participants', label: 'Participant Performance' },
    { value: 'modules', label: 'Module Analysis' },
    { value: 'raw_data', label: 'Raw Data' }
  ];

  const handleExport = () => {
    onExport(selectedFormat, selectedData);
    setIsOpen(false);
  };

  const handleDataToggle = (value) => {
    setSelectedData(prev => 
      prev.includes(value) 
        ? prev.filter(item => item !== value)
        : [...prev, value]
    );
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        iconName="Download"
        iconSize={16}
      >
        Export
      </Button>

      {isOpen && (
        <div className="absolute right-0 top-10 w-80 bg-surface rounded-lg shadow-lg border border-border z-50">
          <div className="p-4">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Export Analytics</h3>
            
            {/* Format Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Export Format
              </label>
              <div className="space-y-2">
                {exportOptions.map((option) => (
                  <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="format"
                      value={option.value}
                      checked={selectedFormat === option.value}
                      onChange={(e) => setSelectedFormat(e.target.value)}
                      className="text-primary focus:ring-primary"
                    />
                    <Icon name={option.icon} size={16} />
                    <span className="text-text-primary">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Data Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Include Data
              </label>
              <div className="space-y-2">
                {dataOptions.map((option) => (
                  <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      value={option.value}
                      checked={selectedData.includes(option.value)}
                      onChange={() => handleDataToggle(option.value)}
                      className="text-primary focus:ring-primary rounded"
                    />
                    <span className="text-text-primary">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Template Options */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Template
              </label>
              <select className="w-full px-3 py-2 border border-border rounded-md bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary">
                <option value="standard">Standard Report</option>
                <option value="executive">Executive Summary</option>
                <option value="detailed">Detailed Analysis</option>
                <option value="custom">Custom Template</option>
              </select>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleExport}
                disabled={selectedData.length === 0}
                iconName="Download"
                iconSize={14}
              >
                Export
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-25 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default ExportPanel;