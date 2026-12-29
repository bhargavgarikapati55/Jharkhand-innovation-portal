/**
 * Mock Authentication Service (Demo Mode Only)
 * 
 * ISOLATION LAYER FOR DEMO / DEVELOPMENT:
 * This service handles mock sessions, role persistence, and credential matching
 * using localStorage.
 * 
 * SWAPPING TO SUPABASE AUTH:
 * In production, replace the functions below with Supabase client calls:
 * - login() -> supabase.auth.signInWithPassword({ email, password })
 * - register() -> supabase.auth.signUp({ email, password, options: { data: profile } })
 * - logout() -> supabase.auth.signOut()
 * - getSession() -> supabase.auth.getSession()
 * 
 * NEVER expose Supabase service-role keys or direct database credentials in frontend!
 */

import { DEMO_USERS } from '../data/users';
import { ROLES } from '../config/roles';

const STORAGE_KEY = 'jh_portal_session_v2';

export const mockAuthService = {
  /**
   * Restores active session from localStorage
   */
  getSession() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (err) {
      console.warn('Failed to restore mock auth session:', err);
    }
    // Default fallback to student for immediate rich demo preview
    return DEMO_USERS.student;
  },

  /**
   * Saves active session to localStorage
   */
  saveSession(user) {
    try {
      if (!user) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      }
    } catch (err) {
      console.warn('Failed to persist mock auth session:', err);
    }
  },

  /**
   * Clears active session
   */
  clearSession() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('jh_portal_user'); // cleanup legacy key if present
    } catch (err) {
      console.warn('Failed to clear session:', err);
    }
  },

  /**
   * Mock login by role or email
   */
  login(email, password, roleKey = 'student') {
    const matched = DEMO_USERS[roleKey] || DEMO_USERS.student;
    const sessionUser = {
      ...matched,
      email: email || matched.email,
      lastLogin: new Date().toISOString()
    };
    this.saveSession(sessionUser);
    return sessionUser;
  },

  /**
   * Mock registration for dynamic roles
   */
  register(formData) {
    const roleKey = formData.role || 'citizen';
    const roleDef = ROLES[roleKey] || ROLES.citizen;

    const newUser = {
      id: `usr-${roleKey}-${Date.now()}`,
      name: formData.name || 'New Member',
      email: formData.email,
      phone: formData.phone || '+91 94311 00000',
      district: formData.district || 'Ranchi',
      role: roleKey,
      roleLabel: roleDef.label,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      createdAt: new Date().toISOString(),
      // Attach all role-specific fields
      ...formData,
      challengesCount: 0,
      solutionsCount: 0,
      upvotesCount: 0
    };

    this.saveSession(newUser);
    return newUser;
  },

  /**
   * Quick role switch (strictly for demo testing)
   */
  switchRole(roleKey) {
    if (DEMO_USERS[roleKey]) {
      const user = { ...DEMO_USERS[roleKey] };
      this.saveSession(user);
      return user;
    }
    return null;
  }
};
