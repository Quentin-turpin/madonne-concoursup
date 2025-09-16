import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const CandidateProgressIndicator = () => {
  const [currentModule, setCurrentModule] = useState(0);
  const [completedModules, setCompletedModules] = useState([]);
  const [timeRemaining, setTimeRemaining] = useState(3600); // 1 hour in seconds
  const location = useLocation();
  const navigate = useNavigate();

  const modules = [
    {
      id: 1,
      title: 'Registration',
      description: 'Complete your registration',
      path: '/competition-details-registration',
      icon: 'UserCheck',
      estimatedTime: '5 min'
    },
    {
      id: 2,
      title: 'Instructions',
      description: 'Read competition guidelines',
      path: '/candidate-competition-interface',
      icon: 'BookOpen',
      estimatedTime: '10 min'
    },
    {
      id: 3,
      title: 'Written Assessment',
      description: 'Complete written questions',
      path: '/candidate-competition-interface',
      icon: 'PenTool',
      estimatedTime: '30 min'
    },
    {
      id: 4,
      title: 'Practical Exercise',
      description: 'Demonstrate your skills',
      path: '/candidate-competition-interface',
      icon: 'Code',
      estimatedTime: '45 min'
    },
    {
      id: 5,
      title: 'Review & Submit',
      description: 'Final review and submission',
      path: '/candidate-competition-interface',
      icon: 'CheckCircle',
      estimatedTime: '10 min'
    }
  ];

  useEffect(() => {
    // Simulate progress based on current path
    const path = location.pathname;
    if (path.includes('/competition-details-registration')) {
      setCurrentModule(0);
    } else if (path.includes('/candidate-competition-interface')) {
      setCurrentModule(2);
      setCompletedModules([0, 1]);
    }
  }, [location.pathname]);

  useEffect(() => {
    // Timer countdown
    const timer = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getModuleStatus = (moduleIndex) => {
    if (completedModules.includes(moduleIndex)) return 'completed';
    if (moduleIndex === currentModule) return 'current';
    if (moduleIndex < currentModule) return 'completed';
    return 'upcoming';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success bg-success-50 border-success-100';
      case 'current':
        return 'text-primary bg-primary-50 border-primary-100';
      default:
        return 'text-text-muted bg-secondary-50 border-secondary-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'current':
        return 'Play';
      default:
        return 'Circle';
    }
  };

  const handleModuleClick = (moduleIndex, modulePath) => {
    if (moduleIndex <= currentModule || completedModules.includes(moduleIndex)) {
      navigate(modulePath);
    }
  };

  const calculateProgress = () => {
    const totalModules = modules.length;
    const progress = ((completedModules.length + (currentModule > 0 ? 1 : 0)) / totalModules) * 100;
    return Math.min(progress, 100);
  };

  return (
    <div className="bg-surface border-b border-border shadow-sm">
      {/* Desktop Progress Indicator */}
      <div className="hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-heading font-semibold text-text-primary">
                Competition Progress
              </h2>
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Clock" size={16} />
                <span>Time Remaining: {formatTime(timeRemaining)}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-text-secondary">Progress:</span>
              <div className="w-32 h-2 bg-secondary-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300 ease-out"
                  style={{ width: `${calculateProgress()}%` }}
                />
              </div>
              <span className="text-sm font-medium text-text-primary">
                {Math.round(calculateProgress())}%
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-4 overflow-x-auto pb-2">
            {modules.map((module, index) => {
              const status = getModuleStatus(index);
              const isClickable = index <= currentModule || completedModules.includes(index);

              return (
                <div key={module.id} className="flex items-center space-x-4 flex-shrink-0">
                  <button
                    onClick={() => handleModuleClick(index, module.path)}
                    disabled={!isClickable}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg border transition-all duration-200 ${
                      getStatusColor(status)
                    } ${
                      isClickable
                        ? 'hover:shadow-md cursor-pointer'
                        : 'opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Icon name={getStatusIcon(status)} size={16} />
                      <Icon name={module.icon} size={16} />
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-sm">{module.title}</div>
                      <div className="text-xs opacity-75">{module.estimatedTime}</div>
                    </div>
                  </button>
                  {index < modules.length - 1 && (
                    <Icon
                      name="ChevronRight"
                      size={16}
                      className="text-text-muted flex-shrink-0"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Progress Indicator */}
      <div className="md:hidden">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-heading font-semibold text-text-primary">
              Progress
            </h2>
            <div className="flex items-center space-x-2 text-xs text-text-secondary">
              <Icon name="Clock" size={14} />
              <span>{formatTime(timeRemaining)}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 mb-3">
            <div className="flex-1 h-2 bg-secondary-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300 ease-out"
                style={{ width: `${calculateProgress()}%` }}
              />
            </div>
            <span className="text-xs font-medium text-text-primary">
              {Math.round(calculateProgress())}%
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name={modules[currentModule]?.icon || 'Circle'} size={16} className="text-primary" />
              <span className="text-sm font-medium text-text-primary">
                {modules[currentModule]?.title || 'Getting Started'}
              </span>
            </div>
            <span className="text-xs text-text-secondary">
              Step {currentModule + 1} of {modules.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateProgressIndicator;