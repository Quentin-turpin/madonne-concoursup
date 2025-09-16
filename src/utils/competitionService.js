import { supabase } from './supabase';

class CompetitionService {
  // Get all competitions (public and user's competitions)
  async getCompetitions(filters = {}) {
    try {
      let query = supabase
        .from('competitions')
        .select(`
          *,
          created_by:user_profiles!competitions_created_by_fkey(full_name, email),
          assessment_modules(
            id,
            title,
            module_type,
            max_score,
            order_position
          ),
          competition_statistics(
            total_candidates,
            completed_candidates,
            average_score,
            pass_rate
          )
        `)
        .order('created_at', { ascending: false });

      // Apply filters
      if (filters?.status) {
        query = query.eq('status', filters.status);
      }
      if (filters?.type) {
        query = query.eq('competition_type', filters.type);
      }

      const { data, error } = await query;

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data: data || [] };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          success: false, 
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted.' 
        };
      }
      return { success: false, error: 'Failed to load competitions.' };
    }
  }

  // Get single competition by ID
  async getCompetition(competitionId) {
    try {
      const { data, error } = await supabase
        .from('competitions')
        .select(`
          *,
          created_by:user_profiles!competitions_created_by_fkey(full_name, email, role),
          assessment_modules(
            *,
            module_questions(
              *,
              qcm_options(*)
            )
          ),
          competition_candidates(
            *,
            candidate:user_profiles!competition_candidates_candidate_id_fkey(full_name, email, discord_username, rp_character_name)
          ),
          competition_statistics(*)
        `)
        .eq('id', competitionId)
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
      return { success: false, error: 'Failed to load competition details.' };
    }
  }

  // Create new competition
  async createCompetition(competitionData) {
    try {
      const { data, error } = await supabase
        .from('competitions')
        .insert([competitionData])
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
      return { success: false, error: 'Failed to create competition.' };
    }
  }

  // Update competition
  async updateCompetition(competitionId, updates) {
    try {
      const { data, error } = await supabase
        .from('competitions')
        .update(updates)
        .eq('id', competitionId)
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
      return { success: false, error: 'Failed to update competition.' };
    }
  }

  // Delete competition
  async deleteCompetition(competitionId) {
    try {
      const { error } = await supabase
        .from('competitions')
        .delete()
        .eq('id', competitionId);

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          success: false, 
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted.' 
        };
      }
      return { success: false, error: 'Failed to delete competition.' };
    }
  }

  // Register candidate to competition
  async registerCandidate(competitionId, candidateData = {}) {
    try {
      const { data: user } = await supabase.auth.getUser();
      
      if (!user?.user?.id) {
        return { success: false, error: 'User not authenticated' };
      }

      const registrationData = {
        competition_id: competitionId,
        candidate_id: user.user.id,
        candidate_identifier: candidateData?.candidate_identifier || `CAND-${Date.now()}`,
        ...candidateData
      };

      const { data, error } = await supabase
        .from('competition_candidates')
        .insert([registrationData])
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
      return { success: false, error: 'Failed to register for competition.' };
    }
  }

  // Get user's competition registrations
  async getUserCompetitions() {
    try {
      const { data: user } = await supabase.auth.getUser();
      
      if (!user?.user?.id) {
        return { success: false, error: 'User not authenticated' };
      }

      const { data, error } = await supabase
        .from('competition_candidates')
        .select(`
          *,
          competition:competitions(
            *,
            assessment_modules(id, title, module_type, order_position)
          )
        `)
        .eq('candidate_id', user.user.id)
        .order('created_at', { ascending: false });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data: data || [] };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          success: false, 
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted.' 
        };
      }
      return { success: false, error: 'Failed to load user competitions.' };
    }
  }

  // Submit candidate response
  async submitResponse(candidateCompetitionId, questionId, responseData) {
    try {
      const submissionData = {
        candidate_competition_id: candidateCompetitionId,
        question_id: questionId,
        ...responseData
      };

      const { data, error } = await supabase
        .from('candidate_responses')
        .upsert([submissionData])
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
      return { success: false, error: 'Failed to submit response.' };
    }
  }

  // Get candidate responses for a competition
  async getCandidateResponses(candidateCompetitionId) {
    try {
      const { data, error } = await supabase
        .from('candidate_responses')
        .select(`
          *,
          question:module_questions(*),
          selected_option:qcm_options(*)
        `)
        .eq('candidate_competition_id', candidateCompetitionId)
        .order('submitted_at', { ascending: true });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data: data || [] };
    } catch (error) {
      if (error?.message?.includes('Failed to fetch') || 
          error?.message?.includes('NetworkError')) {
        return { 
          success: false, 
          error: 'Cannot connect to database. Your Supabase project may be paused or deleted.' 
        };
      }
      return { success: false, error: 'Failed to load candidate responses.' };
    }
  }
}

const competitionService = new CompetitionService();
export default competitionService;