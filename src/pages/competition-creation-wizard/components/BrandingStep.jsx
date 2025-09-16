import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Image from '../../../components/AppImage';

const BrandingStep = ({ formData, updateFormData }) => {
  const [logoPreview, setLogoPreview] = useState(formData.logo || null);
  const [selectedColorScheme, setSelectedColorScheme] = useState(formData.colorScheme || 'blue');
  const fileInputRef = useRef(null);

  const colorSchemes = [
    { id: 'blue', name: 'Bleu Professionnel', primary: '#2563EB', secondary: '#3B82F6', accent: '#1D4ED8' },
    { id: 'green', name: 'Vert Moderne', primary: '#059669', secondary: '#10B981', accent: '#047857' },
    { id: 'purple', name: 'Violet Créatif', primary: '#7C3AED', secondary: '#8B5CF6', accent: '#6D28D9' },
    { id: 'red', name: 'Rouge Dynamique', primary: '#DC2626', secondary: '#EF4444', accent: '#B91C1C' },
    { id: 'orange', name: 'Orange Énergique', primary: '#EA580C', secondary: '#F97316', accent: '#C2410C' },
    { id: 'gray', name: 'Gris Élégant', primary: '#374151', secondary: '#4B5563', accent: '#1F2937' }
  ];

  const handleLogoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const logoUrl = e.target.result;
        setLogoPreview(logoUrl);
        updateFormData({ logo: logoUrl, logoFile: file });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogoPreview(null);
    updateFormData({ logo: null, logoFile: null });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleColorSchemeChange = (schemeId) => {
    setSelectedColorScheme(schemeId);
    const scheme = colorSchemes.find(s => s.id === schemeId);
    updateFormData({ 
      colorScheme: schemeId,
      colors: {
        primary: scheme.primary,
        secondary: scheme.secondary,
        accent: scheme.accent
      }
    });
  };

  const handleCustomColorChange = (colorType, color) => {
    const currentColors = formData.colors || {};
    updateFormData({
      colors: {
        ...currentColors,
        [colorType]: color
      }
    });
  };

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const generatePreview = () => {
    const colors = formData.colors || colorSchemes.find(s => s.id === selectedColorScheme);
    
    return (
      <div className="bg-surface rounded-lg border border-border overflow-hidden">
        {/* Header Preview */}
        <div 
          className="p-6 text-white"
          style={{ backgroundColor: colors.primary }}
        >
          <div className="flex items-center space-x-4">
            {logoPreview && (
              <div className="w-12 h-12 bg-white rounded-lg p-2 flex items-center justify-center">
                <Image
                  src={logoPreview}
                  alt="Logo preview"
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            <div>
              <h3 className="text-xl font-heading font-semibold">
                {formData.title || 'Titre de la Compétition'}
              </h3>
              <p className="text-sm opacity-90">
                {formData.theme || 'Thème'} • Code: {formData.code || 'COMP-2024-001'}
              </p>
            </div>
          </div>
        </div>

        {/* Content Preview */}
        <div className="p-6">
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-text-primary mb-2">Description</h4>
              <p className="text-text-secondary text-sm">
                {formData.description ? 
                  formData.description.replace(/<[^>]*>/g, '').substring(0, 150) + '...' :
                  'Description de la compétition...'
                }
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div 
                className="px-3 py-1 rounded-full text-xs font-medium text-white"
                style={{ backgroundColor: colors.secondary }}
              >
                {formData.visibility === 'private' ? 'Privée' : 'Publique'}
              </div>
              <div 
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ 
                  backgroundColor: colors.accent + '20',
                  color: colors.accent
                }}
              >
                {(formData.modules || []).length} Module{(formData.modules || []).length !== 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Branding Configuration */}
        <div className="space-y-6">
          {/* Logo Upload */}
          <div className="bg-surface rounded-lg shadow-sm border border-border p-6">
            <h3 className="text-lg font-heading font-semibold text-text-primary mb-4">
              Logo de la Compétition
            </h3>
            
            <div className="space-y-4">
              {logoPreview ? (
                <div className="relative">
                  <div className="w-32 h-32 border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-secondary-50">
                    <Image
                      src={logoPreview}
                      alt="Logo preview"
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={removeLogo}
                    className="absolute -top-2 -right-2"
                    iconName="X"
                    iconSize={14}
                  />
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-32 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-primary-50 transition-colors duration-200"
                >
                  <Icon name="Upload" size={24} className="text-text-muted mb-2" />
                  <p className="text-sm text-text-muted">Cliquez pour télécharger un logo</p>
                  <p className="text-xs text-text-secondary">PNG, JPG, SVG (max 2MB)</p>
                </div>
              )}
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
              />
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                iconName="Upload"
                iconSize={16}
              >
                {logoPreview ? 'Changer le Logo' : 'Télécharger un Logo'}
              </Button>
            </div>
          </div>

          {/* Color Scheme */}
          <div className="bg-surface rounded-lg shadow-sm border border-border p-6">
            <h3 className="text-lg font-heading font-semibold text-text-primary mb-4">
              Palette de Couleurs
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {colorSchemes.map((scheme) => (
                  <button
                    key={scheme.id}
                    onClick={() => handleColorSchemeChange(scheme.id)}
                    className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                      selectedColorScheme === scheme.id
                        ? 'border-primary bg-primary-50' :'border-border hover:border-secondary-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: scheme.primary }}
                      />
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: scheme.secondary }}
                      />
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: scheme.accent }}
                      />
                    </div>
                    <div className="text-xs font-medium text-text-primary text-left">
                      {scheme.name}
                    </div>
                  </button>
                ))}
              </div>

              {/* Custom Colors */}
              <div className="border-t border-border pt-4">
                <h4 className="text-sm font-medium text-text-primary mb-3">
                  Couleurs Personnalisées
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <label className="text-sm text-text-secondary w-20">Primaire:</label>
                    <input
                      type="color"
                      value={formData.colors?.primary || colorSchemes.find(s => s.id === selectedColorScheme)?.primary}
                      onChange={(e) => handleCustomColorChange('primary', e.target.value)}
                      className="w-12 h-8 rounded border border-border cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={formData.colors?.primary || colorSchemes.find(s => s.id === selectedColorScheme)?.primary}
                      onChange={(e) => handleCustomColorChange('primary', e.target.value)}
                      className="flex-1 text-sm"
                    />
                  </div>
                  <div className="flex items-center space-x-3">
                    <label className="text-sm text-text-secondary w-20">Secondaire:</label>
                    <input
                      type="color"
                      value={formData.colors?.secondary || colorSchemes.find(s => s.id === selectedColorScheme)?.secondary}
                      onChange={(e) => handleCustomColorChange('secondary', e.target.value)}
                      className="w-12 h-8 rounded border border-border cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={formData.colors?.secondary || colorSchemes.find(s => s.id === selectedColorScheme)?.secondary}
                      onChange={(e) => handleCustomColorChange('secondary', e.target.value)}
                      className="flex-1 text-sm"
                    />
                  </div>
                  <div className="flex items-center space-x-3">
                    <label className="text-sm text-text-secondary w-20">Accent:</label>
                    <input
                      type="color"
                      value={formData.colors?.accent || colorSchemes.find(s => s.id === selectedColorScheme)?.accent}
                      onChange={(e) => handleCustomColorChange('accent', e.target.value)}
                      className="w-12 h-8 rounded border border-border cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={formData.colors?.accent || colorSchemes.find(s => s.id === selectedColorScheme)?.accent}
                      onChange={(e) => handleCustomColorChange('accent', e.target.value)}
                      className="flex-1 text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Branding */}
          <div className="bg-surface rounded-lg shadow-sm border border-border p-6">
            <h3 className="text-lg font-heading font-semibold text-text-primary mb-4">
              Éléments Additionnels
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Slogan/Devise
                </label>
                <Input
                  type="text"
                  placeholder="Ex: Excellence et Professionnalisme"
                  value={formData.slogan || ''}
                  onChange={(e) => handleInputChange('slogan', e.target.value)}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Organisation/Agence
                </label>
                <Input
                  type="text"
                  placeholder="Ex: Académie de Formation RP"
                  value={formData.organization || ''}
                  onChange={(e) => handleInputChange('organization', e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="showWatermark"
                  checked={formData.showWatermark || false}
                  onChange={(e) => handleInputChange('showWatermark', e.target.checked)}
                  className="rounded border-border"
                />
                <label htmlFor="showWatermark" className="text-sm text-text-primary">
                  Afficher le filigrane sur les documents PDF
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview */}
        <div className="bg-surface rounded-lg shadow-sm border border-border p-6">
          <h3 className="text-lg font-heading font-semibold text-text-primary mb-4">
            Aperçu en Direct
          </h3>
          
          <div className="space-y-4">
            {generatePreview()}
            
            {/* PDF Preview */}
            <div className="bg-secondary-50 rounded-lg p-4">
              <h4 className="font-medium text-text-primary mb-3 flex items-center">
                <Icon name="FileText" size={16} className="mr-2" />
                Aperçu PDF Convocation
              </h4>
              <div className="bg-white rounded border p-4 text-sm">
                <div className="flex items-center justify-between mb-4">
                  {logoPreview && (
                    <div className="w-8 h-8">
                      <Image
                        src={logoPreview}
                        alt="Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div className="text-right">
                    <div className="font-semibold">{formData.organization || 'Organisation'}</div>
                    <div className="text-xs text-text-secondary">Convocation Officielle</div>
                  </div>
                </div>
                <div className="border-t pt-3">
                  <h5 className="font-semibold mb-2">{formData.title || 'Titre de la Compétition'}</h5>
                  <p className="text-xs text-text-secondary">
                    Vous êtes convoqué(e) à participer à cette compétition...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandingStep;