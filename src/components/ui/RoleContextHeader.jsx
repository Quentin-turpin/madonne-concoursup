import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const RoleContextHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState('guest');
  const [userName, setUserName] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Determine user role based on current path
    const path = location.pathname;
    if (path.includes('/admin')) {
      setUserRole('admin');
      setUserName('Admin User');
    } else if (path.includes('/jury')) {
      setUserRole('jury');
      setUserName('Jury Member');
    } else if (path.includes('/candidate')) {
      setUserRole('candidate');
      setUserName('Candidate');
    } else {
      setUserRole('guest');
      setUserName('');
    }
  }, [location.pathname]);

  const handleLogout = () => {
    navigate('/admin-login');
  };

  const getNavigationItems = () => {
    switch (userRole) {
      case 'admin':
        return [
          { label: 'Dashboard', path: '/admin-dashboard', icon: 'LayoutDashboard' },
          { label: 'Create Competition', path: '/competition-creation-wizard', icon: 'Plus' },
        ];
      case 'jury':
        return [
          { label: 'Correction Interface', path: '/jury-correction-interface', icon: 'FileCheck' },
        ];
      case 'candidate':
        return [
          { label: 'Competition Details', path: '/competition-details-registration', icon: 'Info' },
          { label: 'Competition Interface', path: '/candidate-competition-interface', icon: 'PenTool' },
        ];
      default:
        return [
          { label: 'Competition Details', path: '/competition-details-registration', icon: 'Info' },
          { label: 'Admin Login', path: '/admin-login', icon: 'LogIn' },
        ];
    }
  };

  const navigationItems = getNavigationItems();

  return (
    <header className="fixed top-0 left-0 right-0 z-1000 bg-surface border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="Trophy" size={20} color="white" />
                </div>
                <span className="text-xl font-heading font-semibold text-text-primary">
                  ConcoursRP Manager
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'text-primary bg-primary-50' :'text-text-secondary hover:text-text-primary hover:bg-secondary-50'
                }`}
              >
                <Icon name={item.icon} size={16} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {userRole !== 'guest' && (
              <>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-secondary-100 rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} color="var(--color-text-secondary)" />
                  </div>
                  <span className="text-sm font-medium text-text-primary">{userName}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  iconName="LogOut"
                  iconSize={16}
                >
                  Logout
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              iconName={isMenuOpen ? "X" : "Menu"}
              iconSize={20}
            />
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-surface border-t border-border shadow-lg animation-slide-down">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigationItems.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setIsMenuOpen(false);
                }}
                className={`flex items-center space-x-3 w-full px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'text-primary bg-primary-50' :'text-text-secondary hover:text-text-primary hover:bg-secondary-50'
                }`}
              >
                <Icon name={item.icon} size={20} />
                <span>{item.label}</span>
              </button>
            ))}
            
            {userRole !== 'guest' && (
              <div className="border-t border-border pt-3 mt-3">
                <div className="flex items-center space-x-3 px-3 py-2">
                  <div className="w-8 h-8 bg-secondary-100 rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} color="var(--color-text-secondary)" />
                  </div>
                  <span className="text-base font-medium text-text-primary">{userName}</span>
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center space-x-3 w-full px-3 py-2 rounded-md text-base font-medium text-text-secondary hover:text-text-primary hover:bg-secondary-50 transition-colors duration-200"
                >
                  <Icon name="LogOut" size={20} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default RoleContextHeader;