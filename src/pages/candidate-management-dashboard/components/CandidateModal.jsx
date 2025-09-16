import React, { useState } from 'react';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import { format } from 'date-fns';

const CandidateModal = ({ candidate, onClose, onStatusChange }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (newStatus) => {
    setLoading(true);
    await onStatusChange(candidate.id, newStatus);
    setLoading(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-success bg-success-50';
      case 'pending':
        return 'text-warning bg-warning-50';
      case 'completed':
        return 'text-info bg-info-50';
      case 'archived':
        return 'text-text-secondary bg-secondary-50';
      default:
        return 'text-text-secondary bg-secondary-50';
    }
  };

  const mockCompetitionHistory = [
    {
      id: 1,
      name: 'Police Academy Assessment',
      date: '2024-01-15',
      status: 'completed',
      score: 85,
      rank: 12
    },
    {
      id: 2,
      name: 'EMS Certification Test',
      date: '2024-02-20',
      status: 'completed',
      score: 92,
      rank: 5
    }
  ];

  const mockPerformanceData = {
    averageScore: 88.5,
    bestRank: 5,
    competitionsCompleted: 2,
    totalPoints: 1840,
    badges: ['Quick Learner', 'Top Performer', 'Dedicated']
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-primary font-medium text-lg">
                {candidate?.full_name?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-text-primary">
                {candidate?.full_name || 'Unknown Candidate'}
              </h2>
              <p className="text-text-secondary">{candidate?.email || 'No email'}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
            iconSize={20}
          />
        </div>

        {/* Tabs */}
        <div className="border-b border-border">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'profile', label: 'Profile', icon: 'User' },
              { id: 'competitions', label: 'Competitions', icon: 'Trophy' },
              { id: 'performance', label: 'Performance', icon: 'BarChart3' },
              { id: 'notes', label: 'Notes', icon: 'FileText' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
                }`}
              >
                <Icon name={tab.icon} size={16} />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 200px)' }}>
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Status and Actions */}
              <div className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(candidate?.status)}`}>
                    {candidate?.status?.charAt(0)?.toUpperCase() + candidate?.status?.slice(1) || 'Unknown'}
                  </span>
                  <span className="text-sm text-text-secondary">
                    Registered: {candidate?.created_at ? format(new Date(candidate.created_at), 'MMM dd, yyyy') : 'Unknown'}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleStatusChange('active')}
                    disabled={loading}
                    iconName="CheckCircle"
                    iconSize={14}
                  >
                    Approve
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleStatusChange('archived')}
                    disabled={loading}
                    iconName="Archive"
                    iconSize={14}
                  >
                    Archive
                  </Button>
                </div>
              </div>

              {/* Profile Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium text-text-primary mb-4">Personal Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Full Name</label>
                      <p className="text-text-primary">{candidate?.full_name || 'Not provided'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Email</label>
                      <p className="text-text-primary">{candidate?.email || 'Not provided'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Discord Username</label>
                      <p className="text-text-primary">{candidate?.discord_username || 'Not provided'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-secondary">RP Character Name</label>
                      <p className="text-text-primary">{candidate?.rp_character_name || 'Not provided'}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-text-primary mb-4">Role Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Role</label>
                      <p className="text-text-primary">{candidate?.role || 'Not specified'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Specialty</label>
                      <p className="text-text-primary">{candidate?.specialty || 'Not specified'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Verification Status</label>
                      <p className="text-text-primary">{candidate?.verification_status || 'Pending'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-secondary">Last Active</label>
                      <p className="text-text-primary">
                        {candidate?.last_active ? format(new Date(candidate.last_active), 'MMM dd, yyyy HH:mm') : 'Unknown'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'competitions' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-text-primary">Competition History</h3>
                <span className="text-sm text-text-secondary">
                  {mockCompetitionHistory.length} competitions completed
                </span>
              </div>

              <div className="space-y-4">
                {mockCompetitionHistory.map((competition) => (
                  <div key={competition.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-text-primary">{competition.name}</h4>
                      <span className="text-sm text-text-secondary">
                        {format(new Date(competition.date), 'MMM dd, yyyy')}
                      </span>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="flex items-center space-x-2">
                        <Icon name="Award" size={16} className="text-warning" />
                        <span>Score: {competition.score}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="TrendingUp" size={16} className="text-info" />
                        <span>Rank: #{competition.rank}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="CheckCircle" size={16} className="text-success" />
                        <span className="capitalize">{competition.status}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-text-primary">Performance Analytics</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-secondary-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-text-secondary">Average Score</p>
                      <p className="text-2xl font-semibold text-text-primary">{mockPerformanceData.averageScore}</p>
                    </div>
                    <Icon name="Target" size={24} className="text-primary" />
                  </div>
                </div>
                <div className="bg-secondary-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-text-secondary">Best Rank</p>
                      <p className="text-2xl font-semibold text-text-primary">#{mockPerformanceData.bestRank}</p>
                    </div>
                    <Icon name="Trophy" size={24} className="text-warning" />
                  </div>
                </div>
                <div className="bg-secondary-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-text-secondary">Completed</p>
                      <p className="text-2xl font-semibold text-text-primary">{mockPerformanceData.competitionsCompleted}</p>
                    </div>
                    <Icon name="CheckCircle" size={24} className="text-success" />
                  </div>
                </div>
                <div className="bg-secondary-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-text-secondary">Total Points</p>
                      <p className="text-2xl font-semibold text-text-primary">{mockPerformanceData.totalPoints}</p>
                    </div>
                    <Icon name="Star" size={24} className="text-info" />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-text-primary mb-3">Earned Badges</h4>
                <div className="flex flex-wrap gap-2">
                  {mockPerformanceData.badges.map((badge, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-50 text-primary"
                    >
                      <Icon name="Award" size={14} className="mr-1" />
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-text-primary">Administrative Notes</h3>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Plus"
                  iconSize={14}
                >
                  Add Note
                </Button>
              </div>

              <div className="space-y-4">
                <div className="border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-text-primary">Admin User</span>
                    <span className="text-sm text-text-secondary">2 days ago</span>
                  </div>
                  <p className="text-text-secondary">
                    Candidate showed excellent performance in the Police Academy Assessment. 
                    Recommended for advanced training programs.
                  </p>
                </div>
                <div className="border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-text-primary">System</span>
                    <span className="text-sm text-text-secondary">1 week ago</span>
                  </div>
                  <p className="text-text-secondary">
                    Candidate profile verified successfully. All documents approved.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateModal;