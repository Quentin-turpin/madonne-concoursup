import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const AdminNavigationSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/admin-dashboard',
      icon: 'LayoutDashboard',
      description: 'Overview and statistics'
    },
    {
      label: 'Create Competition',
      path: '/competition-creation-wizard',
      icon: 'Plus',
      description: 'Set up new competitions'
    },
    {
      label: 'Manage Competitions',
      path: '/admin-dashboard',
      icon: 'Settings',
      description: 'Edit existing competitions'
    },
    {
      label: 'User Management',
      path: '/admin-dashboard',
      icon: 'Users',
      description: 'Manage participants and jury'
    },
    {
      label: 'Reports',
      path: '/admin-dashboard',
      icon: 'BarChart3',
      description: 'Analytics and reports'
    }
  ];

  const quickActions = [
    {
      label: 'New Competition',
      path: '/competition-creation-wizard',
      icon: 'PlusCircle',
      color: 'text-primary'
    },
    {
      label: 'View Results',
      path: '/admin-dashboard',
      icon: 'Award',
      color: 'text-success'
    },
    {
      label: 'Export Data',
      path: '/admin-dashboard',
      icon: 'Download',
      color: 'text-accent'
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    if (window.innerWidth < 1024) {
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-1000 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-surface border-r border-border z-1100 transition-all duration-300 ease-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 ${
          isCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            {!isCollapsed && (
              <h2 className="text-lg font-heading font-semibold text-text-primary">
                Admin Panel
              </h2>
            )}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex items-center justify-center w-8 h-8 rounded-md hover:bg-secondary-50 transition-colors duration-200"
            >
              <Icon
                name={isCollapsed ? "ChevronRight" : "ChevronLeft"}
                size={16}
                color="var(--color-text-secondary)"
              />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
            {navigationItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 group ${
                  location.pathname === item.path
                    ? 'text-primary bg-primary-50 border-r-2 border-primary' :'text-text-secondary hover:text-text-primary hover:bg-secondary-50'
                }`}
                title={isCollapsed ? item.label : ''}
              >
                <Icon
                  name={item.icon}
                  size={20}
                  className={`flex-shrink-0 ${
                    location.pathname === item.path ? 'text-primary' : 'text-text-secondary group-hover:text-text-primary'
                  }`}
                />
                {!isCollapsed && (
                  <div className="ml-3 flex-1 text-left">
                    <div className="font-medium">{item.label}</div>
                    <div className="text-xs text-text-muted mt-0.5">{item.description}</div>
                  </div>
                )}
              </button>
            ))}
          </nav>

          {/* Quick Actions */}
          {!isCollapsed && (
            <div className="p-4 border-t border-border">
              <h3 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">
                Quick Actions
              </h3>
              <div className="space-y-2">
                {quickActions.map((action) => (
                  <button
                    key={action.path}
                    onClick={() => handleNavigation(action.path)}
                    className="w-full flex items-center px-3 py-2 rounded-md text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-secondary-50 transition-colors duration-200"
                  >
                    <Icon
                      name={action.icon}
                      size={16}
                      className={`flex-shrink-0 ${action.color}`}
                    />
                    <span className="ml-3">{action.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Collapse Toggle for Mobile */}
          <div className="lg:hidden p-4 border-t border-border">
            <button
              onClick={() => setIsMobileOpen(false)}
              className="w-full flex items-center justify-center px-3 py-2 rounded-md text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-secondary-50 transition-colors duration-200"
            >
              <Icon name="X" size={16} />
              <span className="ml-2">Close</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="fixed bottom-4 left-4 lg:hidden z-1000 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center hover:bg-primary-700 transition-colors duration-200"
      >
        <Icon name="Menu" size={20} />
      </button>
    </>
  );
};

export default AdminNavigationSidebar;