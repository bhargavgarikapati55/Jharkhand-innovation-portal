import { supabase } from '../lib/supabase';

/**
 * Maps human-readable implementation cost ranges to numeric min and max bounds for public.challenges
 * Enhanced to handle more cost format variations and numeric values
 */
export const mapCostRangeToMinMax = (costSelection) => {
  if (costSelection == null) return { min: null, max: null };

  // Handle numeric values directly
  if (typeof costSelection === 'number') {
    return { min: costSelection, max: costSelection };
  }

  const str = String(costSelection).trim();

  // Handle numeric strings
  if (/^\d+$/.test(str)) {
    const num = Number(str);
    return { min: num, max: num };
  }

  // Handle cost range strings with various formats
  // ₹1 Lakh, ₹5 Lakhs, etc.
  const lakhMatch = str.match(/₹?\s*(\d+(?:\.\d+)?)\s*Lakh/);
  if (lakhMatch) {
    const value = Number(lakhMatch[1]) * 100000;
    return { min: value, max: value };
  }

  // Handle "Below ₹XX,000" format
  const belowMatch = str.match(/Below\s+₹\s*(\d+(?:\.\d+)?)/i);
  if (belowMatch) {
    const value = Number(belowMatch[1]);
    return { min: 0, max: value };
  }

  // Handle "₹XX,000 – ₹YY,000" or "₹XX – ₹YY" format
  const rangeMatch = str.match(/₹?\s*([\d,.]+)\s*[–-]\s*₹?\s*([\d,.]+)/);
  if (rangeMatch) {
    const minStr = rangeMatch[1].replace(/,/g, '');
    const maxStr = rangeMatch[2].replace(/,/g, '');
    const minNum = Number(minStr);
    const maxNum = Number(maxStr);
    if (!isNaN(minNum) && !isNaN(maxNum)) {
      return { min: minNum, max: maxNum };
    }
  }

  // Handle "₹XX,000" standalone format
  const standaloneMatch = str.match(/₹?\s*([\d,.]+)/);
  if (standaloneMatch) {
    const value = Number(standaloneMatch[1].replace(/,/g, ''));
    if (!isNaN(value)) {
      return { min: value, max: value };
    }
  }

  // Fallback: try to parse any numeric value from the string
  const numericMatch = str.match(/[\d,.]+/);
  if (numericMatch) {
    const value = Number(numericMatch[0].replace(/,/g, ''));
    if (!isNaN(value)) {
      return { min: value, max: value };
    }
  }

  // Default fallback
  return { min: null, max: null };
};

/**
 * Maps urgency/priority values to the exact allowed public.challenges check constraint:
 * 'Low', 'Medium', 'High', 'Critical'
 * Enhanced to handle more input format variations
 */
export const formatPriority = (priority) => {
  if (!priority) return 'Medium';
  const str = String(priority).trim().toLowerCase();
  switch (str) {
    case 'low':
      return 'Low';
    case 'medium':
      return 'Medium';
    case 'high':
      return 'High';
    case 'critical':
      return 'Critical';
    case 'urgent':
      return 'High';
    case 'minor':
      return 'Low';
    default:
      // Try matching full word forms
      if (['Low', 'Medium', 'High', 'Critical'].includes(str)) return str.charAt(0).toUpperCase() + str.slice(1);
      if (priority === 'Urgent') return 'High';
      if (priority === 'Minor') return 'Low';
      // Return as-is if already in correct format
      if (['Low', 'Medium', 'High', 'Critical'].includes(priority)) return priority;
      return 'Medium';
  }
};

export const challengeService = {
  /**
   * Fetch challenges from Supabase respecting RLS policies
   */
  async getChallenges() {
    if (!supabase) return [];

    try {
      const { data, error } = await supabase
        .from('challenges')
        .select(`
          id,
          title,
          description,
          category,
          subcategory,
          priority,
          status,
          district,
          location,
          people_affected,
          estimated_cost_min,
          estimated_cost_max,
          estimated_duration,
          ai_summary,
          ai_keywords,
          ai_confidence,
          duplicate_of,
          image_url,
          video_url,
          document_url,
          submitted_by,
          created_at,
          updated_at
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching challenges from Supabase:', error);
        throw error;
      }

      return data || [];
    } catch (err) {
      console.error('challengeService.getChallenges failed:', err);
      throw err;
    }
  },

  /**
   * Fetch a single challenge by ID
   */
  async getChallengeById(id) {
    if (!supabase || !id) return null;

    try {
      const { data, error } = await supabase
        .from('challenges')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) {
        console.error(`Error fetching challenge ${id}:`, error);
        throw error;
      }

      return data;
    } catch (err) {
      console.error('challengeService.getChallengeById failed:', err);
      throw err;
    }
  },

  /**
   * Fetch solution counts grouped by challenge_id from public.solutions
   * Uses live count from Supabase solutions table
   */
  async getSolutionCounts() {
    if (!supabase) return {};

    try {
      const { data, error } = await supabase
        .from('solutions')
        .select('challenge_id');

      if (error) {
        console.warn('Could not fetch solution counts from Supabase:', error);
        return {};
      }

      const counts = {};
      (data || []).forEach(row => {
        if (row.challenge_id) {
          counts[row.challenge_id] = (counts[row.challenge_id] || 0) + 1;
        }
      });
      return counts;
    } catch (err) {
      console.warn('challengeService.getSolutionCounts failed:', err);
      return {};
    }
  },

  /**
   * Insert a new challenge/problem into public.challenges
   * TASK 1, 2, 3, 4, 5, 6, 7, 8:
   * - Obtains user directly via supabase.auth.getUser()
   * - submitted_by strictly set to user.id (auth.uid())
   * - status = "submitted"
   * - Only allowed columns sent
   * - Detailed console error logging: code, message, details, hint
   */
  async createChallenge(challengeData, loggedInProfileId = null) {
    if (!supabase) throw new Error('Supabase client is not configured.');

    // TASK 2: Obtain the current Supabase user directly before inserting
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user || !user.id) {
      const errPayload = {
        message: userError?.message || 'No authenticated Supabase user found. Please sign in.',
        code: userError?.code || 'AUTH_USER_REQUIRED',
        details: userError?.details || null,
        hint: userError?.hint || 'User must be authenticated in Supabase Auth to satisfy RLS (submitted_by = auth.uid()).'
      };
      console.error('challengeService.createChallenge Auth Error:', errPayload);
      throw errPayload;
    }

    // Log/debug user.id and check match with profile ID (do not expose sensitive credentials)
    console.log('[challengeService] Authenticated user.id:', user.id, 'matches profile ID:', Boolean(loggedInProfileId && loggedInProfileId === user.id));

    // TASK 7: Validate required fields (title, description)
    if (!challengeData.title || typeof challengeData.title !== 'string' || !challengeData.title.trim()) {
      throw { message: 'Problem title is required.', code: 'VALIDATION_ERROR', details: null, hint: null };
    }
    if (!challengeData.description || typeof challengeData.description !== 'string' || !challengeData.description.trim()) {
      throw { message: 'Problem description is required.', code: 'VALIDATION_ERROR', details: null, hint: null };
    }

    // TASK 8: Safe duplicate_of check (must be a valid UUID or null)
    const isValidUuid = (val) => typeof val === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(val);
    const duplicateOf = isValidUuid(challengeData.duplicate_of) ? challengeData.duplicate_of : null;

    // Helper: Map people affected to INTEGER or null (PostgreSQL integer column)
    const parsePeopleAffected = (val) => {
      if (val == null || val === '') return null;
      if (typeof val === 'number') return isNaN(val) ? null : Math.round(val);
      const str = String(val).trim();
      if (/^\d+$/.test(str)) return parseInt(str, 10);
      if (str.includes('< 100') || str.includes('10 - 50') || str.toLowerCase().includes('neighborhood')) return 50;
      if (str.includes('50 - 100')) return 100;
      if (str.includes('100 - 1000') || str.toLowerCase().includes('village') || str.toLowerCase().includes('block')) return 1000;
      if (str.includes('> 1000') || str.includes('1000 - 5000') || str.toLowerCase().includes('district')) return 5000;
      if (str.toLowerCase().includes('statewide') || str.toLowerCase().includes('regional')) return 25000;
      const match = str.match(/\d+/);
      if (match) return parseInt(match[0], 10);
      return null;
    };

    const peopleAffected = parsePeopleAffected(
      challengeData.people_affected != null && challengeData.people_affected !== ''
        ? challengeData.people_affected
        : challengeData.peopleAffected
    );

    // Extract image_url string (strictly string or null, never preview object)
    let imageUrl = null;
    const rawImage = challengeData.image_url || (Array.isArray(challengeData.images) ? challengeData.images[0] : null);
    if (typeof rawImage === 'string' && rawImage.trim()) {
      imageUrl = rawImage.trim();
    } else if (rawImage && typeof rawImage === 'object') {
      if (typeof rawImage.preview === 'string' && rawImage.preview.trim()) {
        imageUrl = rawImage.preview.trim();
      } else if (typeof rawImage.url === 'string' && rawImage.url.trim()) {
        imageUrl = rawImage.url.trim();
      }
    }

    // Helper: Map cost selection or numbers to estimated_cost_min and estimated_cost_max
    let estimatedCostMin = null;
    let estimatedCostMax = null;

    if (challengeData.estimatedCost || challengeData.estimated_cost_range) {
      const mapped = mapCostRangeToMinMax(challengeData.estimatedCost || challengeData.estimated_cost_range);
      estimatedCostMin = mapped.min;
      estimatedCostMax = mapped.max;
    } else if (typeof challengeData.estimated_cost_min === 'string' && isNaN(Number(challengeData.estimated_cost_min))) {
      const mapped = mapCostRangeToMinMax(challengeData.estimated_cost_min);
      estimatedCostMin = mapped.min;
      estimatedCostMax = mapped.max;
    } else {
      estimatedCostMin = challengeData.estimated_cost_min != null && challengeData.estimated_cost_min !== ''
        ? Number(challengeData.estimated_cost_min)
        : (challengeData.estimated_cost != null && challengeData.estimated_cost !== '' ? Number(challengeData.estimated_cost) : null);
      estimatedCostMax = challengeData.estimated_cost_max !== undefined && challengeData.estimated_cost_max !== ''
        ? (challengeData.estimated_cost_max != null ? Number(challengeData.estimated_cost_max) : null)
        : null;
    }

    const estimatedDuration = challengeData.estimated_duration ? String(challengeData.estimated_duration).trim() : null;

    // TASK 1 & 3: Construct payload with exact PostgreSQL database types
    const payload = {
      title: challengeData.title.trim(),
      description: challengeData.description.trim(),
      category: challengeData.category ? String(challengeData.category).trim() : 'agri_tech',
      subcategory: challengeData.subcategory ? String(challengeData.subcategory).trim() : (challengeData.areaType ? String(challengeData.areaType).trim() : null),
      priority: formatPriority(challengeData.priority || challengeData.urgency || 'Medium'),
      status: 'submitted',
      district: challengeData.district ? String(challengeData.district).trim() : 'Ranchi',
      location: challengeData.location ? String(challengeData.location).trim() : `${challengeData.village ? challengeData.village + ', ' : ''}${challengeData.block ? challengeData.block + ', ' : ''}${challengeData.district || 'Ranchi'}`,
      people_affected: peopleAffected,
      submitted_by: user.id,
      image_url: imageUrl,
      video_url: challengeData.video_url ? String(challengeData.video_url).trim() : null,
      document_url: challengeData.document_url ? String(challengeData.document_url).trim() : null,
      estimated_cost_min: estimatedCostMin,
      estimated_cost_max: estimatedCostMax,
      estimated_duration: estimatedDuration,
      duplicate_of: duplicateOf
    };

    // Include AI fields only if valid values exist
    if (challengeData.ai_summary && typeof challengeData.ai_summary === 'string' && challengeData.ai_summary.trim()) {
      payload.ai_summary = challengeData.ai_summary.trim();
    }
    if (Array.isArray(challengeData.ai_keywords) && challengeData.ai_keywords.length > 0) {
      payload.ai_keywords = challengeData.ai_keywords.map(k => String(k).trim()).filter(Boolean);
    }
    if (challengeData.ai_confidence != null && !isNaN(Number(challengeData.ai_confidence))) {
      payload.ai_confidence = Number(challengeData.ai_confidence);
    }

    console.log('[challengeService] Submitting challenge payload to Supabase:', {
      title: payload.title,
      category: payload.category,
      district: payload.district,
      people_affected: payload.people_affected,
      submitted_by: payload.submitted_by,
      status: payload.status
    });

    try {
      const { data, error } = await supabase
        .from('challenges')
        .insert(payload)
        .select()
        .single();

      if (error) {
        console.error("CHALLENGE INSERT ERROR", {
          code: error?.code,
          message: error?.message,
          details: error?.details,
          hint: error?.hint
        });
        throw error;
      }

      console.log('[challengeService] Challenge inserted successfully into Supabase:', {
        id: data.id,
        title: data.title,
        status: data.status,
        people_affected: data.people_affected,
        submitted_by: data.submitted_by
      });

      return data;
    } catch (err) {
      console.error("CHALLENGE INSERT ERROR", {
        code: err?.code,
        message: err?.message,
        details: err?.details,
        hint: err?.hint
      });
      throw err;
    }
  }
};
