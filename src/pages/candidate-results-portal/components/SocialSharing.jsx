import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SocialSharing = ({ competition, onShare }) => {
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const shareData = {
    title: competition?.competition?.title || 'Concours RP',
    score: competition?.final_score || 85,
    rank: 12,
    totalCandidates: 45,
    achievement: 'Excellent'
  };

  const shareText = `Je viens de terminer le "${shareData.title}" avec un score de ${shareData.score}% ! 🎉 Classé ${shareData.rank}e sur ${shareData.totalCandidates} candidats avec une mention "${shareData.achievement}".`;

  const socialPlatforms = [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: 'Linkedin',
      color: 'bg-[#0077B5] hover:bg-[#005582]',
      textColor: 'text-white',
      generateUrl: () => {
        const url = encodeURIComponent(window.location.href);
        const title = encodeURIComponent(shareText);
        return `https://www.linkedin.com/sharing/share-offsite/?url=${url}&title=${title}`;
      }
    },
    {
      id: 'twitter',
      name: 'Twitter',
      icon: 'Twitter',
      color: 'bg-[#1DA1F2] hover:bg-[#0d95e8]',
      textColor: 'text-white',
      generateUrl: () => {
        const text = encodeURIComponent(shareText);
        const url = encodeURIComponent(window.location.href);
        return `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
      }
    },
    {
      id: 'facebook',
      name: 'Facebook',
      icon: 'Facebook',
      color: 'bg-[#1877F2] hover:bg-[#166fe5]',
      textColor: 'text-white',
      generateUrl: () => {
        const url = encodeURIComponent(window.location.href);
        return `https://www.facebook.com/sharer/sharer.php?u=${url}`;
      }
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      icon: 'MessageCircle',
      color: 'bg-[#25D366] hover:bg-[#22c55e]',
      textColor: 'text-white',
      generateUrl: () => {
        const text = encodeURIComponent(shareText);
        return `https://wa.me/?text=${text}`;
      }
    }
  ];

  const handleSocialShare = (platform) => {
    const url = platform.generateUrl();
    window.open(url, '_blank', 'width=600,height=400');
    onShare(platform.id);
    setShareModalOpen(false);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const generateCertificateImage = () => {
    // In a real implementation, this would generate a shareable image
    // For now, we'll just show a placeholder
    return 'https://via.placeholder.com/800x600/2563EB/FFFFFF?text=Certificate+Achievement';
  };

  return (
    <div className="space-y-6">
      {/* Share Achievement Card */}
      <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg border border-primary-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-primary-100 rounded-full">
              <Icon name="Trophy" size={24} className="text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text-primary">
                Partagez votre réussite !
              </h3>
              <p className="text-text-secondary">
                Montrez vos accomplissements à votre réseau professionnel
              </p>
            </div>
          </div>
          <Button
            onClick={() => setShareModalOpen(true)}
            iconName="Share"
            iconSize={16}
          >
            Partager
          </Button>
        </div>
      </div>

      {/* Achievement Preview */}
      <div className="bg-surface rounded-lg border border-border p-6">
        <h4 className="font-semibold text-text-primary mb-4">Aperçu du partage</h4>
        <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h5 className="text-xl font-bold mb-2">{shareData.title}</h5>
              <p className="text-primary-100 mb-4">
                Score obtenu : {shareData.score}% - Mention {shareData.achievement}
              </p>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Icon name="Award" size={16} />
                  <span>Classement : #{shareData.rank}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Users" size={16} />
                  <span>{shareData.totalCandidates} candidats</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">{shareData.score}%</div>
              <div className="text-primary-100">Score final</div>
            </div>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {shareModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-text-primary">
                  Partager sur les réseaux sociaux
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShareModalOpen(false)}
                  iconName="X"
                  iconSize={16}
                />
              </div>

              <div className="space-y-4">
                {/* Social Platforms */}
                <div className="grid grid-cols-2 gap-3">
                  {socialPlatforms.map((platform) => (
                    <button
                      key={platform.id}
                      onClick={() => handleSocialShare(platform)}
                      className={`flex items-center space-x-3 p-3 rounded-lg transition-colors duration-200 ${platform.color} ${platform.textColor}`}
                    >
                      <Icon name={platform.icon} size={20} />
                      <span className="font-medium">{platform.name}</span>
                    </button>
                  ))}
                </div>

                {/* Copy Link */}
                <div className="border-t border-border pt-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={window.location.href}
                      readOnly
                      className="flex-1 px-3 py-2 border border-border rounded-lg bg-secondary-50 text-sm"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCopyLink}
                      iconName={copySuccess ? "Check" : "Copy"}
                      iconSize={16}
                    >
                      {copySuccess ? 'Copié' : 'Copier'}
                    </Button>
                  </div>
                </div>

                {/* Download Certificate Image */}
                <div className="border-t border-border pt-4">
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = generateCertificateImage();
                      link.download = 'certificate-achievement.png';
                      link.click();
                    }}
                    iconName="Download"
                    iconSize={16}
                  >
                    Télécharger l'image de réussite
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-secondary-50 px-6 py-4 rounded-b-lg">
              <p className="text-xs text-text-secondary">
                En partageant, vous acceptez que votre score soit visible publiquement.
                Vous pouvez modifier vos paramètres de confidentialité à tout moment.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Settings */}
      <div className="bg-surface rounded-lg border border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Shield" size={20} className="text-text-muted" />
            <div>
              <h4 className="font-medium text-text-primary">Paramètres de confidentialité</h4>
              <p className="text-sm text-text-secondary">
                Contrôlez qui peut voir vos résultats
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            iconName="Settings"
            iconSize={16}
          >
            Configurer
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SocialSharing;