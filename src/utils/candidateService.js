import { supabase } from './supabase';

class CandidateService {
  // Get all candidates with filters
  async getCandidates(filters = {}) {
    try {
      let query = supabase
        .from('user_profiles')
        .select(`
          *,
          competition_candidates(
            id,
            competition_id,
            status,
            created_at,
            competitions(title, status)
          )
        `)
        .order('created_at', { ascending: false });

      // Apply status filter
      if (filters.status && filters.status !== 'all') {
        query = query.eq('status', filters.status);
      }

      // Apply search filter
      if (filters.search) {
        query = query.or(`full_name.ilike.%${filters.search}%,email.ilike.%${filters.search}%,discord_username.ilike.%${filters.search}%`);
      }

      // Apply specialty filter
      if (filters.specialty) {
        query = query.eq('specialty', filters.specialty);
      }

      // Apply verification status filter
      if (filters.verificationStatus) {
        query = query.eq('verification_status', filters.verificationStatus);
      }

      // Apply registration period filter
      if (filters.registrationPeriod) {
        const now = new Date();
        let startDate;
        
        switch (filters.registrationPeriod) {
          case 'today':
            startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            break;
          case 'this_week':
            startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            break;
          case 'this_month':
            startDate = new Date(now.getFullYear(), now.getMonth(), 1);
            break;
          case 'this_quarter':
            const quarter = Math.floor(now.getMonth() / 3);
            startDate = new Date(now.getFullYear(), quarter * 3, 1);
            break;
          case 'this_year':
            startDate = new Date(now.getFullYear(), 0, 1);
            break;
          default:
            startDate = null;
        }
        
        if (startDate) {
          query = query.gte('created_at', startDate.toISOString());
        }
      }

      const { data, error } = await query;

      if (error) {
        return { success: false, error: error.message };
      }

      // Process data to add competition count
      const processedData = data?.map(candidate => ({
        ...candidate,
        competition_count: candidate.competition_candidates?.length || 0,
        status: candidate.status || 'pending'
      })) || [];

      return { success: true, data: processedData };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          success: false, 
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted.' 
        };
      }
      return { success: false, error: 'Failed to load candidates.' };
    }
  }

  // Get candidate statistics
  async getCandidateStatistics() {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('status');

      if (error) {
        return { success: false, error: error.message };
      }

      const stats = data?.reduce((acc, candidate) => {
        const status = candidate.status || 'pending';
        acc[status] = (acc[status] || 0) + 1;
        acc.total++;
        return acc;
      }, { total: 0, active: 0, pending: 0, completed: 0, archived: 0 }) || 
      { total: 0, active: 0, pending: 0, completed: 0, archived: 0 };

      return { success: true, data: stats };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          success: false, 
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted.' 
        };
      }
      return { success: false, error: 'Failed to load statistics.' };
    }
  }

  // Update candidate status
  async updateCandidateStatus(candidateId, newStatus) {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .update({ 
          status: newStatus,
          updated_at: new Date().toISOString()
        })
        .eq('id', candidateId)
        .select()
        .single();

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          success: false, 
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted.' 
        };
      }
      return { success: false, error: 'Failed to update candidate status.' };
    }
  }

  // Bulk update candidate status
  async bulkUpdateStatus(candidateIds, newStatus) {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .update({ 
          status: newStatus,
          updated_at: new Date().toISOString()
        })
        .in('id', candidateIds)
        .select();

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          success: false, 
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted.' 
        };
      }
      return { success: false, error: 'Failed to perform bulk update.' };
    }
  }

  // Export candidates
  async exportCandidates(options = {}) {
    try {
      const { format = 'csv', fields = [], status, filters = {} } = options;
      
      let query = supabase
        .from('user_profiles')
        .select(fields.join(','));

      if (status && status !== 'all') {
        query = query.eq('status', status);
      }

      // Apply other filters
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          query = query.eq(key, value);
        }
      });

      const { data, error } = await query;

      if (error) {
        return { success: false, error: error.message };
      }

      let exportData;
      if (format === 'csv') {
        // Convert to CSV
        if (data?.length > 0) {
          const headers = fields.join(',');
          const rows = data.map(row => 
            fields.map(field => `"${row[field] || ''}"`).join(',')
          ).join('\n');
          exportData = headers + '\n' + rows;
        } else {
          exportData = fields.join(',');
        }
      } else {
        // For PDF, return structured data
        exportData = data;
      }

      return { success: true, data: exportData };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          success: false, 
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted.' 
        };
      }
      return { success: false, error: 'Failed to export candidates.' };
    }
  }

  // Get candidate details
  async getCandidateDetails(candidateId) {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select(`
          *,
          competition_candidates(
            id,
            competition_id,
            status,
            created_at,
            competitions(title, status, created_at)
          )
        `)
        .eq('id', candidateId)
        .single();

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          success: false, 
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted.' 
        };
      }
      return { success: false, error: 'Failed to load candidate details.' };
    }
  }

  // Send message to candidates
  async sendMessage(candidateIds, message) {
    try {
      // This would integrate with your messaging system
      // For now, we'll create a simple notification record
      const notifications = candidateIds.map(candidateId => ({
        candidate_id: candidateId,
        message,
        type: 'admin_message',
        sent_at: new Date().toISOString()
      }));

      const { data, error } = await supabase
        .from('candidate_notifications')
        .insert(notifications);

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          success: false, 
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted.' 
        };
      }
      return { success: false, error: 'Failed to send message.' };
    }
  }
}

const candidateService = new CandidateService();
export default candidateService;