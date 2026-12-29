import { supabase } from '../lib/supabase';
import { getRoleConfig } from '../config/roles';

export const profileService = {
  /**
   * Load profile for an authenticated user: profiles.id = auth.uid()
   */
  async getProfile(userId) {
    if (!supabase || !userId) return null;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, name, email, role, organization, district, phone, profile_image, created_at, updated_at')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        console.error('Error fetching profile from Supabase:', error);
        throw error;
      }

      if (!data) return null;

      const roleDef = getRoleConfig(data.role || 'citizen');

      return {
        ...data,
        role: data.role || 'citizen',
        roleLabel: roleDef.label,
        avatar: data.profile_image || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
      };
    } catch (err) {
      console.error('profileService.getProfile failed:', err);
      throw err;
    }
  },

  /**
   * Upsert a profile row (used on registration or profile sync)
   */
  async upsertProfile(profileData) {
    if (!supabase || !profileData?.id) return null;

    try {
      const row = {
        id: profileData.id,
        name: profileData.name || 'Portal Contributor',
        email: profileData.email,
        role: profileData.role || 'citizen',
        organization: profileData.organization || profileData.college || profileData.universityName || null,
        district: profileData.district || 'Ranchi',
        phone: profileData.phone || null,
        profile_image: profileData.profile_image || profileData.avatar || null
      };

      const { data, error } = await supabase
        .from('profiles')
        .upsert(row)
        .select()
        .single();

      if (error) {
        console.error('Error upserting profile in Supabase:', error);
        throw error;
      }

      return data;
    } catch (err) {
      console.error('profileService.upsertProfile failed:', err);
      throw err;
    }
  },

  /**
   * Update profile fields for the authenticated user
   */
  async updateProfile(userId, updates) {
    if (!supabase || !userId) return null;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId)
        .select()
        .single();

      if (error) {
        console.error('Error updating profile in Supabase:', error);
        throw error;
      }

      return data;
    } catch (err) {
      console.error('profileService.updateProfile failed:', err);
      throw err;
    }
  }
};
