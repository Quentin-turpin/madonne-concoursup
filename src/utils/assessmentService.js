import { supabase } from './supabase';

class AssessmentService {
  // Get assessment templates
  async getTemplates() {
    try {
      const { data, error } = await supabase
        .from('assessment_templates')
        .select('*')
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
      return { success: false, error: 'Failed to load templates.' };
    }
  }

  // Save assessment configuration
  async saveConfiguration(configData) {
    try {
      const { data, error } = await supabase
        .from('assessment_configurations')
        .insert([{
          module_type: configData.moduleType,
          configuration: configData.configuration,
          scoring_config: configData.scoring,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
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
      return { success: false, error: 'Failed to save configuration.' };
    }
  }

  // Test assessment configuration
  async testConfiguration(configData) {
    try {
      // Simulate testing by validating configuration
      const { moduleType, configuration } = configData;
      
      const validationResults = {
        isValid: true,
        errors: [],
        warnings: []
      };

      // Validate QCM configuration
      if (moduleType === 'qcm') {
        if (!configuration.questions || configuration.questions.length === 0) {
          validationResults.errors.push('No questions configured');
          validationResults.isValid = false;
        }
        
        if (configuration.timeLimit <= 0) {
          validationResults.errors.push('Time limit must be greater than 0');
          validationResults.isValid = false;
        }

        if (configuration.passingScore < 0 || configuration.passingScore > 100) {
          validationResults.errors.push('Passing score must be between 0 and 100');
          validationResults.isValid = false;
        }

        // Check for questions without correct answers
        configuration.questions?.forEach((question, index) => {
          if (question.correctAnswer === undefined || question.correctAnswer === null) {
            validationResults.errors.push(`Question ${index + 1} has no correct answer`);
            validationResults.isValid = false;
          }
        });
      }

      // Validate Open-Ended configuration
      if (moduleType === 'openEnded') {
        if (!configuration.questions || configuration.questions.length === 0) {
          validationResults.errors.push('No questions configured');
          validationResults.isValid = false;
        }

        if (configuration.timeLimit <= 0) {
          validationResults.errors.push('Time limit must be greater than 0');
          validationResults.isValid = false;
        }

        if (configuration.wordLimit <= 0) {
          validationResults.errors.push('Word limit must be greater than 0');
          validationResults.isValid = false;
        }

        if (!configuration.rubric || !configuration.rubric.criteria || configuration.rubric.criteria.length === 0) {
          validationResults.warnings.push('No rubric criteria defined - manual scoring may be inconsistent');
        }
      }

      if (validationResults.isValid) {
        return { success: true, data: validationResults };
      } else {
        return { success: false, error: validationResults.errors.join(', ') };
      }
    } catch (error) {
      return { success: false, error: 'Failed to test configuration.' };
    }
  }

  // Export assessment configuration
  async exportConfiguration(configData) {
    try {
      const exportData = {
        moduleType: configData.moduleType,
        configuration: configData.configuration,
        scoring: configData.scoring,
        exportedAt: new Date().toISOString(),
        version: '1.0'
      };

      const jsonData = JSON.stringify(exportData, null, 2);
      
      return { success: true, data: jsonData };
    } catch (error) {
      return { success: false, error: 'Failed to export configuration.' };
    }
  }

  // Get assessment modules for a competition
  async getAssessmentModules(competitionId) {
    try {
      const { data, error } = await supabase
        .from('assessment_modules')
        .select('*')
        .eq('competition_id', competitionId)
        .order('order_position', { ascending: true });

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
      return { success: false, error: 'Failed to load assessment modules.' };
    }
  }

  // Create assessment module
  async createAssessmentModule(moduleData) {
    try {
      const { data, error } = await supabase
        .from('assessment_modules')
        .insert([{
          ...moduleData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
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
      return { success: false, error: 'Failed to create assessment module.' };
    }
  }

  // Update assessment module
  async updateAssessmentModule(moduleId, updates) {
    try {
      const { data, error } = await supabase
        .from('assessment_modules')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', moduleId)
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
      return { success: false, error: 'Failed to update assessment module.' };
    }
  }

  // Delete assessment module
  async deleteAssessmentModule(moduleId) {
    try {
      const { error } = await supabase
        .from('assessment_modules')
        .delete()
        .eq('id', moduleId);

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
      return { success: false, error: 'Failed to delete assessment module.' };
    }
  }

  // Get question bank
  async getQuestionBank(filters = {}) {
    try {
      let query = supabase
        .from('question_bank')
        .select('*')
        .order('created_at', { ascending: false });

      if (filters.difficulty) {
        query = query.eq('difficulty', filters.difficulty);
      }

      if (filters.category) {
        query = query.eq('category', filters.category);
      }

      if (filters.type) {
        query = query.eq('question_type', filters.type);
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
      return { success: false, error: 'Failed to load question bank.' };
    }
  }

  // Add question to bank
  async addQuestionToBank(questionData) {
    try {
      const { data, error } = await supabase
        .from('question_bank')
        .insert([{
          ...questionData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }])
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
      return { success: false, error: 'Failed to add question to bank.' };
    }
  }

  // Import configuration
  async importConfiguration(configurationData) {
    try {
      // Validate imported configuration
      const validationResult = await this.testConfiguration(configurationData);
      
      if (!validationResult.success) {
        return { success: false, error: 'Invalid configuration: ' + validationResult.error };
      }

      // Save the imported configuration
      const result = await this.saveConfiguration(configurationData);
      
      return result;
    } catch (error) {
      return { success: false, error: 'Failed to import configuration.' };
    }
  }
}

const assessmentService = new AssessmentService();
export default assessmentService;