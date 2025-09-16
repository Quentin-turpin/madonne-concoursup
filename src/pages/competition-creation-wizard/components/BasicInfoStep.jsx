import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const BasicInfoStep = ({ formData, updateFormData }) => {
  const [editorContent, setEditorContent] = useState(formData.description || '');
  const editorRef = useRef(null);

  const themes = [
    { id: 'police', name: 'Police', icon: 'Shield', color: 'text-blue-600' },
    { id: 'medical', name: 'Médical', icon: 'Heart', color: 'text-red-600' },
    { id: 'justice', name: 'Justice', icon: 'Scale', color: 'text-purple-600' },
    { id: 'pompiers', name: 'Pompiers', icon: 'Flame', color: 'text-orange-600' },
    { id: 'militaire', name: 'Militaire', icon: 'Star', color: 'text-green-600' },
    { id: 'civil', name: 'Civil', icon: 'Users', color: 'text-gray-600' }
  ];

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const handleThemeSelect = (themeId) => {
    updateFormData({ theme: themeId });
  };

  const handleEditorChange = (content) => {
    setEditorContent(content);
    updateFormData({ description: content });
  };

  const insertFormatting = (tag) => {
    const editor = editorRef.current;
    if (editor) {
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      const selectedText = editor.value.substring(start, end);
      const beforeText = editor.value.substring(0, start);
      const afterText = editor.value.substring(end);
      
      let newText = '';
      switch (tag) {
        case 'bold':
          newText = `${beforeText}<strong>${selectedText}</strong>${afterText}`;
          break;
        case 'italic':
          newText = `${beforeText}<em>${selectedText}</em>${afterText}`;
          break;
        case 'underline':
          newText = `${beforeText}<u>${selectedText}</u>${afterText}`;
          break;
        case 'list':
          newText = `${beforeText}<ul><li>${selectedText}</li></ul>${afterText}`;
          break;
        default:
          newText = editor.value;
      }
      
      setEditorContent(newText);
      updateFormData({ description: newText });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-surface rounded-lg shadow-sm border border-border p-6">
        <div className="mb-6">
          <h2 className="text-xl font-heading font-semibold text-text-primary mb-2">
            Informations de Base
          </h2>
          <p className="text-text-secondary">
            Définissez les informations principales de votre compétition
          </p>
        </div>

        <div className="space-y-6">
          {/* Competition Title */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Titre de la Compétition *
            </label>
            <Input
              type="text"
              placeholder="Ex: Concours Police Nationale 2024"
              value={formData.title || ''}
              onChange={(e) => handleInputChange('title', e.target.value)}
              className="w-full"
              required
            />
          </div>

          {/* Competition Description */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description *
            </label>
            <div className="border border-border rounded-lg overflow-hidden">
              {/* Editor Toolbar */}
              <div className="bg-secondary-50 border-b border-border p-2 flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => insertFormatting('bold')}
                  iconName="Bold"
                  iconSize={16}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => insertFormatting('italic')}
                  iconName="Italic"
                  iconSize={16}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => insertFormatting('underline')}
                  iconName="Underline"
                  iconSize={16}
                />
                <div className="w-px h-6 bg-border" />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => insertFormatting('list')}
                  iconName="List"
                  iconSize={16}
                />
              </div>
              
              {/* Editor Content */}
              <textarea
                ref={editorRef}
                value={editorContent}
                onChange={(e) => handleEditorChange(e.target.value)}
                placeholder="Décrivez votre compétition, les objectifs, les prérequis..."
                className="w-full h-40 p-4 border-0 resize-none focus:outline-none focus:ring-0"
                required
              />
            </div>
            <p className="text-xs text-text-muted mt-1">
              Utilisez les boutons de formatage pour enrichir votre description
            </p>
          </div>

          {/* Theme Selection */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">
              Thème de la Compétition *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => handleThemeSelect(theme.id)}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-md ${
                    formData.theme === theme.id
                      ? 'border-primary bg-primary-50 text-primary' :'border-border bg-surface text-text-secondary hover:border-secondary-300'
                  }`}
                >
                  <div className="flex flex-col items-center space-y-2">
                    <Icon
                      name={theme.icon}
                      size={24}
                      className={formData.theme === theme.id ? 'text-primary' : theme.color}
                    />
                    <span className="text-sm font-medium">{theme.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Visibility Settings */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">
              Visibilité de la Compétition
            </label>
            <div className="space-y-3">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="visibility"
                  value="public"
                  checked={formData.visibility === 'public'}
                  onChange={(e) => handleInputChange('visibility', e.target.value)}
                  className="mt-1"
                />
                <div>
                  <div className="font-medium text-text-primary">Publique</div>
                  <div className="text-sm text-text-secondary">
                    Visible sur la page d'accueil, inscription libre
                  </div>
                </div>
              </label>
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="visibility"
                  value="private"
                  checked={formData.visibility === 'private'}
                  onChange={(e) => handleInputChange('visibility', e.target.value)}
                  className="mt-1"
                />
                <div>
                  <div className="font-medium text-text-primary">Privée</div>
                  <div className="text-sm text-text-secondary">
                    Accessible uniquement par lien d'invitation
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Competition Code */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Code de la Compétition
            </label>
            <div className="flex items-center space-x-3">
              <Input
                type="text"
                placeholder="Code généré automatiquement"
                value={formData.code || 'COMP-2024-001'}
                onChange={(e) => handleInputChange('code', e.target.value)}
                className="flex-1"
              />
              <Button
                variant="outline"
                size="sm"
                iconName="RefreshCw"
                iconSize={16}
                onClick={() => handleInputChange('code', `COMP-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`)}
              >
                Générer
              </Button>
            </div>
            <p className="text-xs text-text-muted mt-1">
              Code unique pour identifier votre compétition
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicInfoStep;