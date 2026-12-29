import { supabase } from '../lib/supabase';

export const solutionService = {
  /**
   * Fetch solutions submitted by a specific student
   * submitted_by = current authenticated user ID
   */
  async getStudentSolutions(authenticatedUserId) {
    if (!supabase || !authenticatedUserId) return [];

    try {
      const { data, error } = await supabase
        .from('solutions')
        .select(`
          id,
          challenge_id,
          submitted_by,
          title,
          description,
          technology,
          estimated_cost,
          estimated_duration,
          expected_impact,
          document_url,
          image_url,
          status,
          score,
          created_at,
          updated_at,
          challenges:challenge_id (
            id,
            title,
            category,
            district
          )
        `)
        .eq('submitted_by', authenticatedUserId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching student solutions from Supabase:', error);
        throw error;
      }

      return (data || []).map(sol => ({
        ...sol,
        challengeTitle: sol.challenges?.title || 'Societal Problem',
        challengeDistrict: sol.challenges?.district || 'Jharkhand',
        submittedDate: sol.created_at ? new Date(sol.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : 'Recently',
        lastUpdated: sol.updated_at ? new Date(sol.updated_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : 'Recently'
      }));
    } catch (err) {
      console.error('solutionService.getStudentSolutions failed:', err);
      throw err;
    }
  },

  /**
   * Fetch solutions for a specific challenge (permitted for industry, government, faculty, admin)
   */
  async getSolutionsForChallenge(challengeId) {
    if (!supabase || !challengeId) return [];

    try {
      const { data, error } = await supabase
        .from('solutions')
        .select(`
          id,
          challenge_id,
          submitted_by,
          title,
          description,
          technology,
          estimated_cost,
          estimated_duration,
          expected_impact,
          document_url,
          image_url,
          status,
          score,
          created_at,
          updated_at,
          profiles:submitted_by (
            id,
            name,
            organization,
            district
          )
        `)
        .eq('challenge_id', challengeId)
        .order('created_at', { ascending: false });

      if (error) {
        console.error(`Error fetching solutions for challenge ${challengeId}:`, error);
        throw error;
      }

      return (data || []).map(sol => ({
        ...sol,
        leadAuthor: sol.profiles?.name || 'Student Innovator',
        institution: sol.profiles?.organization || 'University Partner',
        submittedDate: sol.created_at ? new Date(sol.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : 'Recently'
      }));
    } catch (err) {
      console.error('solutionService.getSolutionsForChallenge failed:', err);
      throw err;
    }
  },

  /**
   * Fetch all solutions accessible under current user's RLS permissions
   */
  async getAllPermittedSolutions() {
    if (!supabase) return [];

    try {
      const { data, error } = await supabase
        .from('solutions')
        .select(`
          id,
          challenge_id,
          submitted_by,
          title,
          description,
          technology,
          estimated_cost,
          estimated_duration,
          expected_impact,
          document_url,
          image_url,
          status,
          score,
          created_at,
          updated_at,
          challenges:challenge_id (
            id,
            title,
            category,
            district
          ),
          profiles:submitted_by (
            id,
            name,
            organization
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching permitted solutions from Supabase:', error);
        throw error;
      }

      return (data || []).map(sol => ({
        ...sol,
        challengeTitle: sol.challenges?.title || 'Societal Problem',
        leadAuthor: sol.profiles?.name || 'Student Innovator',
        institution: sol.profiles?.organization || 'University Partner',
        submittedDate: sol.created_at ? new Date(sol.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : 'Recently'
      }));
    } catch (err) {
      console.error('solutionService.getAllPermittedSolutions failed:', err);
      throw err;
    }
  },

  /**
   * Submit a new solution into public.solutions
   * submitted_by MUST come from the authenticated Supabase user
   */
  async submitSolution(solutionData, authenticatedUserId) {
    if (!supabase) throw new Error('Supabase client is not configured.');
    if (!authenticatedUserId) throw new Error('User must be authenticated to submit a solution.');

    try {
      const costValue = typeof solutionData.estimated_cost === 'number'
        ? solutionData.estimated_cost
        : Number(String(solutionData.estimated_cost || solutionData.estimatedCost || '').replace(/[^0-9.]/g, '')) || 320000;

      const payload = {
        challenge_id: solutionData.challenge_id || solutionData.challengeId,
        submitted_by: authenticatedUserId,
        title: solutionData.title,
        description: solutionData.description || solutionData.summary,
        technology: solutionData.technology || solutionData.technologyApproach || solutionData.technicalApproach || 'Applied Engineering',
        estimated_cost: costValue,
        estimated_duration: solutionData.estimated_duration || solutionData.estimatedDuration || '4 months',
        expected_impact: solutionData.expected_impact || solutionData.expectedImpact || 'Community benefit pilot',
        document_url: solutionData.document_url || null,
        image_url: solutionData.image_url || null,
        status: 'submitted'
      };

      const { data, error } = await supabase
        .from('solutions')
        .insert(payload)
        .select()
        .single();

      if (error) {
        console.error('Error submitting solution in Supabase:', error);
        throw error;
      }

      return data;
    } catch (err) {
      console.error('solutionService.submitSolution failed:', err);
      throw err;
    }
  },

  /**
   * Update solution status (shortlist, accept, reject, etc.)
   */
  async updateStatus(solutionId, status, reviewData = {}) {
    if (!supabase || !solutionId) return null;

    try {
      const { data, error } = await supabase
        .from('solutions')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', solutionId)
        .select()
        .single();

      if (error) {
        console.error(`Error updating solution ${solutionId} status:`, error);
        throw error;
      }

      return data;
    } catch (err) {
      console.error('solutionService.updateStatus failed:', err);
      throw err;
    }
  },

  /**
   * Fetch reviewer feedback from public.solution_reviews table
   */
  async getSolutionReviews(solutionId) {
    if (!supabase || !solutionId) return [];

    try {
      const { data, error } = await supabase
        .from('solution_reviews')
        .select(`
          id,
          solution_id,
          reviewer_id,
          rating,
          feedback,
          recommendation,
          created_at,
          profiles:reviewer_id (
            id,
            name,
            role,
            organization
          )
        `)
        .eq('solution_id', solutionId)
        .order('created_at', { ascending: false });

      if (error) {
        console.warn(`Warning fetching solution_reviews for ${solutionId}:`, error.message);
        return [];
      }

      return (data || []).map(r => ({
        id: r.id,
        reviewer: r.profiles?.name || 'Evaluator',
        reviewerRole: r.profiles?.role || 'Expert',
        reviewerOrg: r.profiles?.organization || 'State Committee',
        rating: r.rating,
        comment: r.feedback,
        recommendation: r.recommendation,
        date: r.created_at ? new Date(r.created_at).toLocaleDateString() : 'Recently'
      }));
    } catch (err) {
      console.warn('solutionService.getSolutionReviews failed:', err);
      return [];
    }
  },

  /**
   * Fetch associated project if solution is approved or in implementation
   */
  async getAssociatedProject(solutionId) {
    if (!supabase || !solutionId) return null;

    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('solution_id', solutionId)
        .maybeSingle();

      if (error) {
        console.warn(`Warning fetching project for solution ${solutionId}:`, error.message);
        return null;
      }

      return data;
    } catch (err) {
      console.warn('solutionService.getAssociatedProject failed:', err);
      return null;
    }
  }
};
