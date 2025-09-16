import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CertificateDownload = ({ competition }) => {
  const [downloadingCert, setDownloadingCert] = useState(null);

  // Mock certificate data
  const certificates = [
    {
      id: 'cert-completion',
      title: 'Certificat de participation',
      description: 'Atteste de votre participation complète au concours',
      type: 'participation',
      status: 'available',
      verification_code: 'CERT-2024-RP-001-MD',
      issued_date: '2024-01-15',
      expires_date: null,
      file_size: '1.2 MB',
      format: 'PDF'
    },
    {
      id: 'cert-achievement',
      title: 'Certificat de réussite',
      description: 'Confirme votre réussite avec mention "Excellent"',
      type: 'achievement',
      status: 'available',
      verification_code: 'CERT-2024-RP-002-MD',
      issued_date: '2024-01-15',
      expires_date: '2026-01-15',
      file_size: '1.5 MB',
      format: 'PDF'
    },
    {
      id: 'cert-skills',
      title: 'Attestation de compétences',
      description: 'Détaille les compétences validées lors du concours',
      type: 'skills',
      status: 'processing',
      verification_code: 'CERT-2024-RP-003-MD',
      issued_date: null,
      expires_date: null,
      file_size: '2.1 MB',
      format: 'PDF'
    }
  ];

  const handleDownload = async (certificateId) => {
    setDownloadingCert(certificateId);
    
    // Simulate download process
    setTimeout(() => {
      // In real implementation, this would trigger actual file download
      const cert = certificates.find(c => c.id === certificateId);
      console.log('Downloading certificate:', cert.title);
      
      // Create a mock download link
      const link = document.createElement('a');
      link.href = '#';
      link.download = `${cert.title.replace(/\s+/g, '_')}_${cert.verification_code}.pdf`;
      link.click();
      
      setDownloadingCert(null);
    }, 2000);
  };

  const handleVerify = (verificationCode) => {
    // In real implementation, this would open verification portal
    window.open(`https://verification.concoursrp.com/verify/${verificationCode}`, '_blank');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'text-success bg-success-50 border-success-200';
      case 'processing':
        return 'text-warning bg-warning-50 border-warning-200';
      case 'unavailable':
        return 'text-error bg-error-50 border-error-200';
      default:
        return 'text-text-muted bg-secondary-50 border-secondary-200';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'available':
        return 'Disponible';
      case 'processing':
        return 'En cours';
      case 'unavailable':
        return 'Indisponible';
      default:
        return 'Inconnu';
    }
  };

  const getCertificateIcon = (type) => {
    switch (type) {
      case 'participation':
        return 'FileText';
      case 'achievement':
        return 'Award';
      case 'skills':
        return 'BookOpen';
      default:
        return 'File';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">
          Certificats et attestations
        </h3>
        <Button
          variant="outline"
          size="sm"
          iconName="ExternalLink"
          iconSize={16}
          onClick={() => window.open('https://verification.concoursrp.com', '_blank')}
        >
          Portail de vérification
        </Button>
      </div>

      {/* Certificates List */}
      <div className="space-y-4">
        {certificates.map((cert) => (
          <div key={cert.id} className="bg-surface rounded-lg border border-border p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary-50 rounded-lg">
                  <Icon name={getCertificateIcon(cert.type)} size={24} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-text-primary mb-1">
                    {cert.title}
                  </h4>
                  <p className="text-sm text-text-secondary mb-3">
                    {cert.description}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
                    <div className="flex items-center space-x-1">
                      <Icon name="Hash" size={14} />
                      <span>{cert.verification_code}</span>
                    </div>
                    {cert.issued_date && (
                      <div className="flex items-center space-x-1">
                        <Icon name="Calendar" size={14} />
                        <span>Émis le {new Date(cert.issued_date).toLocaleDateString()}</span>
                      </div>
                    )}
                    {cert.expires_date && (
                      <div className="flex items-center space-x-1">
                        <Icon name="Clock" size={14} />
                        <span>Expire le {new Date(cert.expires_date).toLocaleDateString()}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-1">
                      <Icon name="File" size={14} />
                      <span>{cert.format} - {cert.file_size}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(cert.status)}`}>
                  {getStatusText(cert.status)}
                </span>
                
                {cert.status === 'available' && (
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleVerify(cert.verification_code)}
                      iconName="Shield"
                      iconSize={16}
                    >
                      Vérifier
                    </Button>
                    <Button
                      onClick={() => handleDownload(cert.id)}
                      disabled={downloadingCert === cert.id}
                      iconName={downloadingCert === cert.id ? 'Loader' : 'Download'}
                      iconSize={16}
                      loading={downloadingCert === cert.id}
                    >
                      {downloadingCert === cert.id ? 'Téléchargement...' : 'Télécharger'}
                    </Button>
                  </div>
                )}
                
                {cert.status === 'processing' && (
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={16} className="text-warning" />
                    <span className="text-sm text-warning">En cours de génération</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Certificate Info */}
      <div className="bg-accent-50 rounded-lg p-4">
        <h4 className="font-semibold text-text-primary mb-3 flex items-center">
          <Icon name="Info" size={16} className="mr-2" />
          Informations importantes
        </h4>
        <div className="space-y-2 text-sm text-text-secondary">
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p>
              Tous les certificats sont vérifiables via notre portail de vérification en ligne
            </p>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p>
              Les certificats de réussite ont une validité de 2 ans à compter de la date d'émission
            </p>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p>
              Vous pouvez télécharger vos certificats autant de fois que nécessaire
            </p>
          </div>
        </div>
      </div>

      {/* Digital Signature Info */}
      <div className="bg-surface rounded-lg border border-border p-4">
        <div className="flex items-center space-x-3">
          <Icon name="Shield" size={20} className="text-success" />
          <div>
            <h4 className="font-semibold text-text-primary">Signature numérique</h4>
            <p className="text-sm text-text-secondary">
              Tous les certificats sont signés numériquement et protégés contre la falsification
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateDownload;