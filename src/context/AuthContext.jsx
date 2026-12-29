import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { mockAuthService } from '../services/mockAuth';
import { ROLES, getRoleConfig } from '../config/roles';
import { supabase, isSupabaseConfigured, useMockAuth } from '../lib/supabase';
import { profileService } from '../services/profileService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => (useMockAuth ? mockAuthService.getSession() : null));
  const [authLoading, setAuthLoading] = useState(!useMockAuth);
  const [authError, setAuthError] = useState(null);

  /**
   * Load profile from public.profiles where id = auth.uid()
   */
  const loadProfile = async (authUser) => {
    if (!authUser || !supabase) return null;

    try {
      let profile = await profileService.getProfile(authUser.id);

      // If user is authenticated in Supabase Auth but profile row is not yet returned
      // (e.g. database trigger takes a moment on high latency), wait briefly and retry
      if (!profile) {
        await new Promise((r) => setTimeout(r, 400));
        profile = await profileService.getProfile(authUser.id);
      }

      // If still missing from DB, construct a resilient session profile from user_metadata
      // without performing an unauthorized client-side INSERT that triggers RLS violation
      if (!profile) {
        const defaultRole = authUser.user_metadata?.role || 'citizen';
        const roleDef = getRoleConfig(defaultRole);
        return {
          id: authUser.id,
          name: authUser.user_metadata?.name || authUser.email?.split('@')[0] || 'Portal Contributor',
          email: authUser.email,
          role: defaultRole,
          roleLabel: roleDef?.label || 'Citizen',
          organization: authUser.user_metadata?.organization || authUser.user_metadata?.college || authUser.user_metadata?.universityName || null,
          district: authUser.user_metadata?.district || 'Ranchi',
          phone: authUser.user_metadata?.phone || null,
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
        };
      }

      return profile;
    } catch (err) {
      console.error('Error in loadProfile:', err);
      return null;
    }
  };

  // Restore session from Supabase on mount
  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return undefined;
    }

    let active = true;

    const restoreSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) {
          console.warn('Unable to restore Supabase session:', error.message);
        }

        if (session?.user) {
          const profile = await loadProfile(session.user);
          if (active) {
            setCurrentUser(profile || {
              id: session.user.id,
              name: session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'Portal Contributor',
              email: session.user.email,
              role: session.user.user_metadata?.role || 'citizen',
              district: session.user.user_metadata?.district || 'Ranchi'
            });
          }
        }
      } catch (err) {
        console.error('Failed to restore Supabase session:', err);
      } finally {
        if (active) setAuthLoading(false);
      }
    };

    restoreSession();

    // Listen to real-time auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_OUT' || !session?.user) {
        if (active) setCurrentUser(null);
        return;
      }

      try {
        const profile = await loadProfile(session.user);
        if (active) {
          setCurrentUser(profile || {
            id: session.user.id,
            name: session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'Portal Contributor',
            email: session.user.email,
            role: session.user.user_metadata?.role || 'citizen',
            district: session.user.user_metadata?.district || 'Ranchi'
          });
        }
      } catch (err) {
        console.error('Error handling auth state change:', err);
      }
    });

    return () => {
      active = false;
      subscription?.unsubscribe();
    };
  }, []);

  // Calculate profile completion percentage
  const profileCompletion = useMemo(() => {
    if (!currentUser) return { percentage: 0, missingFields: [] };

    const roleDef = getRoleConfig(currentUser.role);
    const requiredCommon = ['name', 'email', 'phone', 'district'];
    const requiredRoleSpecific = (roleDef.registrationFields || [])
      .filter((f) => f.required)
      .map((f) => f.name);

    const allCheckedFields = [...requiredCommon, ...requiredRoleSpecific];
    const missing = [];

    allCheckedFields.forEach((fieldKey) => {
      const val = currentUser[fieldKey];
      if (!val || (typeof val === 'string' && val.trim() === '')) {
        const fieldMeta = (roleDef.registrationFields || []).find((f) => f.name === fieldKey);
        missing.push(fieldMeta?.label || fieldKey);
      }
    });

    const total = allCheckedFields.length;
    const completed = total - missing.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 100;

    return {
      percentage,
      missingFields: missing,
      isComplete: missing.length === 0
    };
  }, [currentUser]);

  /**
   * Demo Mode quick role switcher
   */
  const switchRole = (roleKey) => {
    const user = mockAuthService.login('', '', roleKey);
    if (user) {
      setCurrentUser(user);
      return user;
    }
    return currentUser;
  };

  /**
   * Production login with Supabase Auth
   */
  const login = async (email, password, demoRole = null) => {
    setAuthError(null);

    // If demoRole is explicitly passed and no credentials, use demo login
    if (!email && demoRole) {
      const user = mockAuthService.login('', '', demoRole);
      setCurrentUser(user);
      return user;
    }

    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setAuthError(error.message);
        throw error;
      }

      if (data?.user) {
        const profile = await loadProfile(data.user);
        if (!profile) {
          throw new Error('Your account could not be found in the portal profiles registry.');
        }
        setCurrentUser(profile);
        return profile;
      }
    }

    // Fallback if Supabase not configured
    const user = mockAuthService.login(email, password, demoRole || 'citizen');
    setCurrentUser(user);
    return user;
  };

  /**
   * Production registration with Supabase Auth
   */
  const register = async (userData) => {
    setAuthError(null);

    if (supabase) {
      const { password, ...profileData } = userData;
      const { data, error } = await supabase.auth.signUp({
        email: profileData.email,
        password,
        options: {
          data: {
            name: profileData.name,
            role: profileData.role || 'citizen',
            organization: profileData.organization || profileData.college || profileData.universityName || null,
            college: profileData.college || null,
            universityName: profileData.universityName || null,
            district: profileData.district || 'Ranchi',
            phone: profileData.phone || null
          }
        }
      });

      if (error) {
        setAuthError(error.message);
        throw error;
      }

      if (data?.user) {
        // Automatic profile creation is handled server-side by the PostgreSQL trigger on auth.users.
        // We do NOT perform a manual client-side INSERT to avoid duplicate profile and RLS errors.
        if (data.session) {
          const profile = await loadProfile(data.user);
          if (profile) setCurrentUser(profile);
          return profile || { ...profileData, id: data.user.id };
        }

        // Email confirmation is required by Supabase Auth configuration (session is null)
        return {
          id: data.user.id,
          ...profileData,
          emailConfirmationRequired: true
        };
      }
    }

    // Fallback if Supabase not configured
    const user = mockAuthService.register(userData);
    setCurrentUser(user);
    return user;
  };

  /**
   * Logout from Supabase Auth and clear local session state
   */
  const logout = async () => {
    try {
      if (supabase) {
        await supabase.auth.signOut();
      }
    } catch (err) {
      console.warn('Error signing out of Supabase:', err);
    } finally {
      mockAuthService.clearSession();
      setCurrentUser(null);
    }
  };

  /**
   * Update current user profile
   */
  const updateProfile = async (updatedFields) => {
    if (supabase && currentUser?.id) {
      await profileService.updateProfile(currentUser.id, updatedFields);
      setCurrentUser(prev => ({ ...prev, ...updatedFields }));
      return;
    }

    setCurrentUser((prev) => {
      const updated = { ...prev, ...updatedFields };
      mockAuthService.saveSession(updated);
      return updated;
    });
  };

  const role = currentUser?.role || 'citizen';

  const value = {
    currentUser,
    role,
    isAuthenticated: !!currentUser,
    authLoading,
    authError,
    isSupabaseConnected: isSupabaseConfigured,
    isDemoMode: useMockAuth || !currentUser,
    isStudent: role === 'student',
    isFaculty: role === 'faculty',
    isUniversity: role === 'university',
    isIndustry: role === 'industry',
    isGovernment: role === 'government',
    isCitizen: role === 'citizen',
    isAdmin: role === 'admin',
    profileCompletion,
    switchRole,
    login,
    register,
    logout,
    updateProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
