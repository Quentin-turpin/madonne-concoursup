import React, { useState } from 'react';
import Button from '../../../components/ui/Button';

import Icon from '../../../components/AppIcon';

const FeedbackForm = ({ competition, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    overall_rating: 0,
    difficulty_rating: 0,
    fairness_rating: 0,
    organization_rating: 0,
    comments: '',
    would_recommend: null,
    improvement_suggestions: '',
    technical_issues: '',
    preferred_communication: 'email'
  });

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      onSubmit(formData);
      setSubmitting(false);
    }, 1000);
  };

  const handleRatingChange = (field, rating) => {
    setFormData(prev => ({
      ...prev,
      [field]: rating
    }));
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const StarRating = ({ rating, onRatingChange, label }) => (
    <div className="space-y-2">
      <label className="text-sm font-medium text-text-primary">{label}</label>
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onRatingChange(star)}
            className={`p-1 rounded transition-colors duration-200 ${
              star <= rating ? 'text-warning' : 'text-text-muted hover:text-warning'
            }`}
          >
            <Icon name="Star" size={20} fill={star <= rating ? 'currentColor' : 'none'} />
          </button>
        ))}
        <span className="ml-2 text-sm text-text-secondary">
          {rating > 0 ? `${rating}/5` : 'Non noté'}
        </span>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface border-b border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold text-text-primary">
                Évaluer le concours
              </h2>
              <p className="text-text-secondary">
                Votre avis nous aide à améliorer l'expérience des futurs candidats
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              iconName="X"
              iconSize={16}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-6">
            {/* Overall Rating */}
            <StarRating
              rating={formData.overall_rating}
              onRatingChange={(rating) => handleRatingChange('overall_rating', rating)}
              label="Évaluation globale du concours"
            />

            {/* Difficulty Rating */}
            <StarRating
              rating={formData.difficulty_rating}
              onRatingChange={(rating) => handleRatingChange('difficulty_rating', rating)}
              label="Niveau de difficulté (1 = Très facile, 5 = Très difficile)"
            />

            {/* Fairness Rating */}
            <StarRating
              rating={formData.fairness_rating}
              onRatingChange={(rating) => handleRatingChange('fairness_rating', rating)}
              label="Équité de l'évaluation"
            />

            {/* Organization Rating */}
            <StarRating
              rating={formData.organization_rating}
              onRatingChange={(rating) => handleRatingChange('organization_rating', rating)}
              label="Organisation et déroulement"
            />

            {/* Recommendation */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Recommanderiez-vous ce concours ?
              </label>
              <div className="flex items-center space-x-4">
                <button
                  type="button"
                  onClick={() => handleInputChange('would_recommend', true)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors duration-200 ${
                    formData.would_recommend === true
                      ? 'border-success bg-success-50 text-success' :'border-border hover:border-success'
                  }`}
                >
                  <Icon name="ThumbsUp" size={16} />
                  <span>Oui</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleInputChange('would_recommend', false)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors duration-200 ${
                    formData.would_recommend === false
                      ? 'border-error bg-error-50 text-error' :'border-border hover:border-error'
                  }`}
                >
                  <Icon name="ThumbsDown" size={16} />
                  <span>Non</span>
                </button>
              </div>
            </div>

            {/* Comments */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Commentaires généraux
              </label>
              <textarea
                value={formData.comments}
                onChange={(e) => handleInputChange('comments', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                placeholder="Partagez votre expérience, ce qui vous a plu, ce qui pourrait être amélioré..."
              />
            </div>

            {/* Improvement Suggestions */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Suggestions d'amélioration
              </label>
              <textarea
                value={formData.improvement_suggestions}
                onChange={(e) => handleInputChange('improvement_suggestions', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                placeholder="Quelles améliorations suggérez-vous pour les prochaines éditions ?"
              />
            </div>

            {/* Technical Issues */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Problèmes techniques rencontrés
              </label>
              <textarea
                value={formData.technical_issues}
                onChange={(e) => handleInputChange('technical_issues', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                placeholder="Avez-vous rencontré des problèmes techniques ? Décrivez-les..."
              />
            </div>

            {/* Preferred Communication */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-text-primary">
                Comment souhaitez-vous être contacté pour le suivi ?
              </label>
              <select
                value={formData.preferred_communication}
                onChange={(e) => handleInputChange('preferred_communication', e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="email">Par email</option>
                <option value="phone">Par téléphone</option>
                <option value="none">Pas de suivi souhaité</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3 mt-8 pt-6 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={submitting}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={submitting || formData.overall_rating === 0}
              loading={submitting}
              iconName="Send"
              iconSize={16}
            >
              {submitting ? 'Envoi...' : 'Envoyer l\'avis'}
            </Button>
          </div>
        </form>

        {/* Privacy Notice */}
        <div className="bg-secondary-50 px-6 py-4 border-t border-border">
          <div className="flex items-start space-x-2">
            <Icon name="Shield" size={16} className="text-text-muted mt-0.5" />
            <p className="text-xs text-text-secondary">
              Votre avis est confidentiel et sera utilisé uniquement pour améliorer nos services. 
              Vos données personnelles sont protégées conformément à notre politique de confidentialité.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackForm;