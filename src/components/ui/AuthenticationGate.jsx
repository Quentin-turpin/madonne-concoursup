import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Button from './Button';

const AuthenticationGate = ({ children, requireRole = null, fallbackMessage = "Accès restreint" }) => {
  const { user, userProfile, loading, signOut } = useAuth();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  // Show login prompt if user is not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
          <div className="mb-6">
            <div className="mx-auto h-12 w-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Connexion requise</h2>
            <p className="text-gray-600">
              Vous devez être connecté pour accéder à cette page.
            </p>
          </div>
          
          <div className="space-y-4">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => window.location.href = '/admin-login'}
              iconName="LogIn"
              iconPosition="left"
            >
              Se connecter
            </Button>
            
            <Button
              variant="outline"
              size="md"
              className="w-full"
              onClick={() => window.location.href = '/'}
              iconName="Home"
              iconPosition="left"
            >
              Retour à l'accueil
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Check role requirement if specified
  if (requireRole && userProfile?.role !== requireRole) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
          <div className="mb-6">
            <div className="mx-auto h-12 w-12 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
              <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.98-.833-2.75 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Accès non autorisé</h2>
            <p className="text-gray-600 mb-4">
              {fallbackMessage}
            </p>
            <p className="text-sm text-gray-500">
              Votre rôle actuel: <span className="font-medium">{userProfile?.role || 'Non défini'}</span>
            </p>
            {requireRole && (
              <p className="text-sm text-gray-500">
                Rôle requis: <span className="font-medium">{requireRole}</span>
              </p>
            )}
          </div>
          
          <div className="space-y-4">
            <Button
              variant="outline"
              size="md"
              className="w-full"
              onClick={() => window.location.href = '/admin-dashboard'}
              iconName="ArrowLeft"
              iconPosition="left"
            >
              Retour au tableau de bord
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-red-600 hover:text-red-700"
              onClick={async () => {
                await signOut();
                window.location.href = '/admin-login';
              }}
              iconName="LogOut"
              iconPosition="left"
            >
              Se déconnecter
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // User is authenticated and has required role - render children
  return children;
};

export default AuthenticationGate;