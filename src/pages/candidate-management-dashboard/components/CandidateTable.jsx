import React from 'react';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import Icon from 'components/AppIcon';
import { format } from 'date-fns';

const CandidateTable = ({
  candidates,
  loading,
  selectedCandidates,
  onCandidateSelection,
  onSelectAll,
  onStatusChange,
  onViewProfile
}) => {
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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return 'CheckCircle';
      case 'pending':
        return 'Clock';
      case 'completed':
        return 'Award';
      case 'archived':
        return 'Archive';
      default:
        return 'User';
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-text-secondary">Loading candidates...</p>
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="p-8 text-center">
        <Icon name="Users" size={48} className="text-text-muted mx-auto mb-4" />
        <p className="text-lg text-text-secondary">No candidates found</p>
        <p className="text-text-muted">Try adjusting your filters or search criteria</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-secondary-50">
          <tr>
            <th className="px-6 py-3 text-left">
              <Input
                type="checkbox"
                checked={selectedCandidates.length === candidates.length}
                onChange={(e) => onSelectAll(e.target.checked)}
                className="rounded"
              />
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
              Candidate
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
              Specialty
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
              Registration Date
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
              Competitions
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-border">
          {candidates.map((candidate) => (
            <tr key={candidate.id} className="hover:bg-secondary-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <Input
                  type="checkbox"
                  checked={selectedCandidates.includes(candidate.id)}
                  onChange={(e) => onCandidateSelection(candidate.id, e.target.checked)}
                  className="rounded"
                />
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                      <span className="text-primary font-medium text-sm">
                        {candidate?.full_name?.charAt(0)?.toUpperCase() || 'U'}
                      </span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-text-primary">
                      {candidate?.full_name || 'Unknown'}
                    </div>
                    <div className="text-sm text-text-secondary">
                      {candidate?.email || 'No email'}
                    </div>
                    {candidate?.discord_username && (
                      <div className="text-xs text-text-muted flex items-center mt-1">
                        <Icon name="MessageCircle" size={12} className="mr-1" />
                        {candidate.discord_username}
                      </div>
                    )}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-text-primary">
                  {candidate?.specialty || 'Not specified'}
                </div>
                {candidate?.rp_character_name && (
                  <div className="text-xs text-text-muted">
                    RP: {candidate.rp_character_name}
                  </div>
                )}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                {candidate?.created_at ? format(new Date(candidate.created_at), 'MMM dd, yyyy') : 'Unknown'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <span className="text-sm font-medium text-text-primary">
                    {candidate?.competition_count || 0}
                  </span>
                  <Icon name="Trophy" size={14} className="ml-1 text-text-muted" />
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(candidate?.status)}`}>
                  <Icon name={getStatusIcon(candidate?.status)} size={12} className="mr-1" />
                  {candidate?.status?.charAt(0)?.toUpperCase() + candidate?.status?.slice(1) || 'Unknown'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewProfile(candidate)}
                    iconName="Eye"
                    iconSize={14}
                  />
                  <div className="relative group">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="MoreVertical"
                      iconSize={14}
                    />
                    <div className="absolute right-0 top-8 w-48 bg-surface border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                      <div className="py-1">
                        <button
                          onClick={() => onStatusChange(candidate.id, 'active')}
                          className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:bg-secondary-50 hover:text-text-primary"
                        >
                          <Icon name="CheckCircle" size={14} className="mr-2 inline" />
                          Mark as Active
                        </button>
                        <button
                          onClick={() => onStatusChange(candidate.id, 'pending')}
                          className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:bg-secondary-50 hover:text-text-primary"
                        >
                          <Icon name="Clock" size={14} className="mr-2 inline" />
                          Mark as Pending
                        </button>
                        <button
                          onClick={() => onStatusChange(candidate.id, 'archived')}
                          className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:bg-secondary-50 hover:text-text-primary"
                        >
                          <Icon name="Archive" size={14} className="mr-2 inline" />
                          Archive
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CandidateTable;