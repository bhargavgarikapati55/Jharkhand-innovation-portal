import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_CHALLENGES } from '../data/challenges';
import { INITIAL_SOLUTIONS } from '../data/solutions';
import { INITIAL_PROJECTS } from '../data/projects';
import { INITIAL_NOTIFICATIONS } from '../data/notifications';
import { useToast } from './ToastContext';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { challengeService } from '../services/challengeService';
import { solutionService } from '../services/solutionService';

const PortalContext = createContext(null);

export function PortalProvider({ children }) {
  const { showToast } = useToast();

  // Challenges State & Lifecycle
  const [challenges, setChallenges] = useState(() => {
    try {
      const saved = localStorage.getItem('jh_portal_challenges');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_CHALLENGES;
  });
  const [challengesLoading, setChallengesLoading] = useState(false);
  const [challengesError, setChallengesError] = useState(null);

  // Solutions State & Lifecycle
  const [solutions, setSolutions] = useState(() => {
    try {
      const saved = localStorage.getItem('jh_portal_solutions');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_SOLUTIONS;
  });
  const [solutionsLoading, setSolutionsLoading] = useState(false);
  const [solutionsError, setSolutionsError] = useState(null);

  // Live Dynamic Solution Counts: { [challengeId]: number }
  const [solutionCounts, setSolutionCounts] = useState({});

  // Projects State
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem('jh_portal_projects');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_PROJECTS;
  });

  // Notifications State
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('jh_portal_notifications');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_NOTIFICATIONS;
  });

  // Bookmarks State
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem('jh_portal_bookmarks');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return ['JH-2024-8902A'];
  });

  // Upvotes
  const [upvotedChallenges, setUpvotedChallenges] = useState(() => {
    try {
      const saved = localStorage.getItem('jh_portal_upvoted_ch');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  const [upvotedSolutions, setUpvotedSolutions] = useState(() => {
    try {
      const saved = localStorage.getItem('jh_portal_upvoted_sol');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  /**
   * Format raw Supabase challenge into standard portal model
   */
  const formatSupabaseChallenge = (c, liveCounts = {}) => {
    const rawCount = liveCounts[c.id] ?? c.solutions_count ?? 0;
    return {
      ...c,
      id: String(c.id),
      title: c.title,
      description: c.description,
      fullDescription: c.description,
      shortDescription: c.description?.length > 150 ? c.description.slice(0, 150) + '...' : c.description,
      category: c.category || 'agri_tech',
      categoryLabel: c.category ? c.category.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'Societal Innovation',
      subcategory: c.subcategory || 'Grassroots Tech',
      priority: c.priority || 'medium',
      urgency: c.priority || 'medium',
      urgencyLabel: `${(c.priority || 'Medium').toUpperCase()} Priority`,
      district: c.district || 'Ranchi',
      location: c.location || `${c.district || 'Ranchi'}, JH`,
      peopleAffected: c.people_affected || '10,000+ affected',
      affectedPopulation: c.people_affected || '10,000+ affected',
      status: c.status || 'submitted',
      statusLabel: c.status === 'submitted'
        ? 'Submitted'
        : c.status === 'active'
        ? 'Active'
        : c.status === 'under_review'
        ? 'Under Review'
        : c.status === 'in_progress'
        ? 'In Progress'
        : c.status === 'solved'
        ? 'Solved'
        : (c.status ? c.status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) : 'Submitted'),
      estimatedCostMin: c.estimated_cost_min,
      estimatedCostMax: c.estimated_cost_max,
      estimatedCostLabel: c.estimated_cost_min && c.estimated_cost_max 
        ? `₹${(c.estimated_cost_min / 100000).toFixed(1)}L – ₹${(c.estimated_cost_max / 100000).toFixed(1)}L`
        : '₹2L – ₹5L',
      estimatedDuration: c.estimated_duration || '4–6 months',
      ai_summary: c.ai_summary,
      ai_keywords: Array.isArray(c.ai_keywords) ? c.ai_keywords : [c.category || 'Civic Tech', c.district || 'Jharkhand'],
      ai_confidence: c.ai_confidence || 88,
      duplicate_of: c.duplicate_of || null,
      submittedBy: c.submitted_by_name || 'Verified Citizen',
      submittedDate: c.created_at ? new Date(c.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : 'Recently',
      solutionsCount: rawCount,
      upvotes: c.upvotes || 0,
      views: c.views || 10,
      images: c.image_url ? [c.image_url] : ['https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&auto=format&fit=crop&q=80'],
      timeline: c.timeline || [
        { step: "Submitted", date: c.created_at ? new Date(c.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : 'Recently', done: true },
        { step: "Admin Verification", date: c.status === 'submitted' ? 'Under Review' : 'Completed', done: c.status !== 'submitted' },
        { step: "AI Lab Matching", date: ['active', 'in_progress', 'solved'].includes(c.status) ? 'Active' : 'Queued', done: ['active', 'in_progress', 'solved'].includes(c.status) },
        { step: "Solutions Evaluation", date: ['in_progress', 'solved'].includes(c.status) ? 'Active' : 'Upcoming', done: ['in_progress', 'solved'].includes(c.status) },
        { step: "Pilot Implementation", date: c.status === 'solved' ? 'Resolved' : 'Pending', done: c.status === 'solved' }
      ]
    };
  };

  /**
   * Format raw Supabase solution into standard portal model
   */
  const formatSupabaseSolution = (s) => {
    const costNum = typeof s.estimated_cost === 'number'
      ? s.estimated_cost
      : s.estimated_cost == null || String(s.estimated_cost).trim() === ''
        ? 320000
        : Number(String(s.estimated_cost).replace(/[^0-9.]/g, ''));

    const formattedCost = costNum >= 100000
      ? `₹${(costNum / 100000).toFixed(1)} Lakhs`
      : `₹${costNum.toLocaleString('en-IN')}`;

    const statusLabels = {
      submitted: 'Submitted',
      under_review: 'Under Review',
      shortlisted: 'Shortlisted',
      accepted: 'Accepted',
      implementation: 'Implementation',
      project_created: 'Project Created',
      completed: 'Completed',
      rejected: 'Rejected',
      withdrawn: 'Withdrawn'
    };

    return {
      ...s,
      id: String(s.id),
      challengeId: String(s.challenge_id),
      challengeTitle: s.challengeTitle || s.challenges?.title || 'Societal Problem',
      title: s.title,
      summary: s.description || '',
      description: s.description || '',
      leadAuthor: s.leadAuthor || s.profiles?.name || 'Student Innovator',
      institution: s.institution || s.profiles?.organization || 'University Partner',
      status: s.status || 'submitted',
      statusLabel: statusLabels[s.status] || 'Submitted',
      estimatedCost: formattedCost,
      estimatedCostNumber: costNum,
      estimatedDuration: s.estimated_duration || '4 months',
      expectedImpact: s.expected_impact || 'Positive community outcome',
      technologyApproach: s.technology || 'Applied Engineering',
      submittedDate: s.submittedDate || (s.created_at ? new Date(s.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : 'Recently'),
      lastUpdated: s.lastUpdated || (s.updated_at ? new Date(s.updated_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : 'Recently'),
      score: s.score || null
    };
  };

  /**
   * Load Challenges & Dynamic Solution Counts from Supabase
   */
  const refreshChallenges = useCallback(async () => {
    if (!supabase) return;

    setChallengesLoading(true);
    setChallengesError(null);

    try {
      // 1. Fetch live solution counts first to calculate dynamic counts
      const counts = await challengeService.getSolutionCounts();
      setSolutionCounts(counts);

      // 2. Fetch challenges from Supabase
      const data = await challengeService.getChallenges();

      if (data && data.length > 0) {
        const formatted = data.map(c => formatSupabaseChallenge(c, counts));
        setChallenges(formatted);
      } else {
        // If Supabase table has 0 rows yet, fall back to initial seeded data
        // while preserving dynamic solution counts
        setChallenges(prev => prev.map(c => ({
          ...c,
          solutionsCount: counts[c.id] ?? c.solutionsCount ?? 0
        })));
      }
    } catch (err) {
      console.warn('Could not load challenges from Supabase, using cached data:', err);
      setChallengesError('Unable to sync live challenges with database. Showing local offline data.');
    } finally {
      setChallengesLoading(false);
    }
  }, []);

  /**
   * Load Solutions from Supabase according to active role / user
   */
  const refreshSolutions = useCallback(async (currentUser = null) => {
    if (!supabase) return;

    setSolutionsLoading(true);
    setSolutionsError(null);

    try {
      let data = [];

      if (currentUser?.role === 'student') {
        // TASK 5: Students ONLY query submitted_by = current authenticated user ID
        data = await solutionService.getStudentSolutions(currentUser.id);
      } else if (currentUser?.role === 'citizen') {
        // TASK 9: Citizens do not have internal solution review interface
        data = [];
      } else {
        // Permitted roles: Industry, Government, Faculty, Admin under RLS
        data = await solutionService.getAllPermittedSolutions();
      }

      if (data && data.length > 0) {
        setSolutions(data.map(formatSupabaseSolution));
      } else if (currentUser?.role === 'student' || currentUser?.role === 'citizen') {
        setSolutions([]);
      }
    } catch (err) {
      console.warn('Could not load solutions from Supabase, using cached data:', err);
      setSolutionsError('Unable to load solutions from Supabase.');
    } finally {
      setSolutionsLoading(false);
    }
  }, []);

  // Initial load on mount
  useEffect(() => {
    refreshChallenges();
  }, [refreshChallenges]);

  // Persist challenges, solutions, bookmarks to localStorage for offline resilience
  useEffect(() => {
    try {
      localStorage.setItem('jh_portal_challenges', JSON.stringify(challenges));
    } catch (e) { console.error(e); }
  }, [challenges]);

  useEffect(() => {
    try {
      localStorage.setItem('jh_portal_solutions', JSON.stringify(solutions));
    } catch (e) { console.error(e); }
  }, [solutions]);

  useEffect(() => {
    try {
      localStorage.setItem('jh_portal_projects', JSON.stringify(projects));
    } catch (e) { console.error(e); }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem('jh_portal_notifications', JSON.stringify(notifications));
    } catch (e) { console.error(e); }
  }, [notifications]);

  useEffect(() => {
    try {
      localStorage.setItem('jh_portal_bookmarks', JSON.stringify(bookmarks));
    } catch (e) { console.error(e); }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem('jh_portal_upvoted_ch', JSON.stringify(upvotedChallenges));
    } catch (e) { console.error(e); }
  }, [upvotedChallenges]);

  useEffect(() => {
    try {
      localStorage.setItem('jh_portal_upvoted_sol', JSON.stringify(upvotedSolutions));
    } catch (e) { console.error(e); }
  }, [upvotedSolutions]);

  // Public discovery challenges visibility rule (hide rejected, keep submitter's under-review)
  const getPublicChallenges = useCallback((currentUser) => {
    return challenges.filter((c) => {
      if (c.status === 'rejected') return false;
      if (c.status === 'under_review') {
        return Boolean(
          currentUser &&
          (c.submitted_by === currentUser.id ||
           c.submittedBy === currentUser.name ||
           currentUser.role === 'admin' ||
           currentUser.role === 'government')
        );
      }
      return true;
    });
  }, [challenges]);

  /**
   * Submit a new challenge/problem
   * TASK 8: Insert into public.challenges with submitted_by = authenticated user ID
   */
  const addChallenge = async (newChallenge, currentUser = null) => {
    let createdRow = null;

    if (supabase) {
      try {
        createdRow = await challengeService.createChallenge(newChallenge, currentUser?.id);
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

    const trackingId = createdRow?.id ? String(createdRow.id) : `JH-2025-${Math.floor(1000 + Math.random() * 9000)}`;
    const formatted = formatSupabaseChallenge({
      ...newChallenge,
      ...(createdRow || {}),
      id: trackingId,
      created_at: createdRow?.created_at || new Date().toISOString(),
      submitted_by: createdRow?.submitted_by || currentUser?.id,
      submitted_by_name: currentUser?.name || 'Citizen Contributor',
      status: createdRow?.status || newChallenge.status || 'submitted'
    }, solutionCounts);

    setChallenges((prev) => [formatted, ...prev]);

    // Add in-app notification
    const newNotif = {
      id: `notif-${Date.now()}`,
      title: 'Problem Submitted Successfully',
      message: `Your problem #${trackingId} has been registered and is under review.`,
      time: 'Just now',
      unread: true,
      type: 'challenge',
      link: `/challenges/${trackingId}`
    };
    setNotifications((prev) => [newNotif, ...prev]);

    showToast(`Problem #${trackingId} submitted successfully!`, 'success');
    return formatted;
  };

  /**
   * Check for duplicate/similar existing challenges based on title, description, district
   */
  const checkDuplicateChallenge = useCallback((title = '', description = '', district = '') => {
    if (!title && !description) return { found: false, similarity: 0, existingChallenge: null };

    const lowerTitle = (title || '').toLowerCase();
    const lowerDesc = (description || '').toLowerCase();
    const words = lowerTitle.split(/\s+/).filter(w => w.length > 3);

    for (const c of challenges) {
      const matchDistrict = !district || !c.district || c.district.toLowerCase() === district.toLowerCase();
      if (matchDistrict) {
        const cTitle = (c.title || '').toLowerCase();
        const cDesc = (c.description || '').toLowerCase();

        let matchCount = 0;
        words.forEach(w => {
          if (cTitle.includes(w) || cDesc.includes(w)) matchCount++;
        });

        if (words.length > 0 && matchCount >= 2) {
          const sim = Math.min(95, Math.round(70 + (matchCount / words.length) * 25));
          return { found: true, similarity: sim, existingChallenge: c };
        }
      }
    }
    return { found: false, similarity: 0, existingChallenge: null };
  }, [challenges]);

  /**
   * Mark an in-app notification as read
   */
  const markNotificationAsRead = useCallback((notifId) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, unread: false } : n));
  }, []);

  /**
   * Submit a new solution
   * TASK 6: Insert into public.solutions with submitted_by = authenticated user ID
   */
  const addSolution = async (newSolution, currentUser = null) => {
    let createdRow = null;

    if (supabase && currentUser?.id) {
      try {
        createdRow = await solutionService.submitSolution(newSolution, currentUser.id);
      } catch (err) {
        console.warn('Supabase solution insertion failed, saving locally:', err);
      }
    }

    const solId = createdRow?.id ? String(createdRow.id) : `SOL-2025-${Math.floor(100 + Math.random() * 900)}`;
    const formatted = formatSupabaseSolution({
      ...newSolution,
      id: solId,
      submitted_by: currentUser?.id,
      leadAuthor: currentUser?.name || 'Student Innovator',
      institution: currentUser?.organization || 'University Partner',
      created_at: new Date().toISOString(),
      status: 'submitted'
    });

    setSolutions((prev) => [formatted, ...prev]);

    // Update live solution count for this challenge
    if (newSolution.challengeId || newSolution.challenge_id) {
      const cId = String(newSolution.challengeId || newSolution.challenge_id);
      setSolutionCounts(prev => ({
        ...prev,
        [cId]: (prev[cId] || 0) + 1
      }));
      setChallenges(prev => prev.map(c => c.id === cId ? { ...c, solutionsCount: (c.solutionsCount || 0) + 1 } : c));
    }

    showToast(`Solution #${solId} submitted successfully!`, 'success');
    return formatted;
  };

  // Upvoting
  const toggleUpvoteChallenge = (id) => {
    setUpvotedChallenges((prev) => {
      const isUpvoted = prev.includes(id);
      const next = isUpvoted ? prev.filter((item) => item !== id) : [...prev, id];
      setChallenges((cList) =>
        cList.map((c) => (c.id === id ? { ...c, upvotes: Math.max(0, (c.upvotes || 0) + (isUpvoted ? -1 : 1)) } : c))
      );
      showToast(isUpvoted ? 'Upvote removed' : 'Challenge supported!', 'info');
      return next;
    });
  };

  const toggleUpvoteSolution = (id) => {
    setUpvotedSolutions((prev) => {
      const isUpvoted = prev.includes(id);
      const next = isUpvoted ? prev.filter((item) => item !== id) : [...prev, id];
      setSolutions((sList) =>
        sList.map((s) => (s.id === id ? { ...s, upvotes: Math.max(0, (s.upvotes || 0) + (isUpvoted ? -1 : 1)) } : s))
      );
      return next;
    });
  };

  // Bookmarking
  const toggleBookmark = (id) => {
    setBookmarks((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(exists ? 'Removed from saved' : 'Challenge saved!', 'info');
      return next;
    });
  };

  // Shortlist Solution
  const shortlistSolution = async (id) => {
    try {
      if (supabase) await solutionService.updateStatus(id, 'shortlisted');
    } catch (e) { console.warn(e); }

    setSolutions((prev) =>
      prev.map((s) => s.id === id ? { ...s, status: 'shortlisted', statusLabel: 'Shortlisted' } : s)
    );
    showToast(`Solution ${id} shortlisted!`, 'success');
  };

  // Reject Solution
  const rejectSolution = async (id, reason = 'Did not meet current requirements') => {
    try {
      if (supabase) await solutionService.updateStatus(id, 'rejected', { reason });
    } catch (e) { console.warn(e); }

    setSolutions((prev) =>
      prev.map((s) => s.id === id ? { ...s, status: 'rejected', statusLabel: 'Rejected', rejectionReason: reason } : s)
    );
    showToast(`Solution ${id} marked as rejected.`, 'info');
  };

  // Accept Solution
  const acceptSolution = async (id) => {
    try {
      if (supabase) await solutionService.updateStatus(id, 'accepted');
    } catch (e) { console.warn(e); }

    setSolutions((prev) =>
      prev.map((s) => s.id === id ? { ...s, status: 'accepted', statusLabel: 'Accepted' } : s)
    );
    showToast(`Solution ${id} accepted for implementation project!`, 'success');
  };

  // Create Project
  const createProject = (projectData) => {
    const newPrj = {
      id: `PRJ-2025-00${projects.length + 1}`,
      title: projectData.title,
      challengeId: projectData.challengeId,
      solutionId: projectData.solutionId,
      team: projectData.team || 'Implementation Team',
      district: projectData.district || 'Ranchi',
      estimatedCost: projectData.estimatedCost || '₹3.5 Lakhs',
      estimatedDuration: projectData.estimatedDuration || '4 months',
      status: 'active',
      statusLabel: 'Phase 1 Pilot',
      currentMilestone: 'Phase 1 - Prototype Deployment'
    };
    setProjects(prev => [newPrj, ...prev]);
    showToast(`Implementation Project #${newPrj.id} initiated!`, 'success');
    return newPrj;
  };

  // Get challenge by ID (supporting numeric, string ID, trackingId, or UUID)
  const getChallengeById = useCallback((id) => {
    if (!id) return null;
    const targetId = String(id).trim();
    return challenges.find((c) => 
      String(c.id).trim() === targetId ||
      String(c.trackingId || '').trim() === targetId ||
      String(c.challenge_id || '').trim() === targetId ||
      String(c.uuid || '').trim() === targetId ||
      String(c._id || '').trim() === targetId
    ) || null;
  }, [challenges]);

  // Get solutions for a specific challenge
  const getSolutionsForChallenge = useCallback((challengeId) => {
    if (!challengeId) return [];
    const targetId = String(challengeId).trim();
    return solutions.filter((s) => 
      String(s.challengeId || '').trim() === targetId ||
      String(s.challenge_id || '').trim() === targetId
    );
  }, [solutions]);

  // Get related challenges in the same category
  const getRelatedChallenges = useCallback((category, excludeId) => {
    if (!category) return [];
    const targetExclude = excludeId ? String(excludeId).trim() : null;
    return challenges
      .filter((c) => c.category === category && (!targetExclude || String(c.id).trim() !== targetExclude))
      .slice(0, 3);
  }, [challenges]);

  // Get solution by ID
  const getSolutionById = useCallback((id) => {
    if (!id) return null;
    const targetId = String(id).trim();
    return solutions.find((s) => 
      String(s.id).trim() === targetId ||
      String(s._id || '').trim() === targetId
    ) || null;
  }, [solutions]);

  // Add comment to a solution
  const addComment = useCallback((solutionId, text, user) => {
    const newComment = {
      id: `c_${Date.now()}`,
      author: user?.name || 'Anonymous Contributor',
      role: user?.roleLabel || user?.role || 'Contributor',
      avatar: user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      text
    };

    setSolutions((prev) => {
      const updated = prev.map((s) => {
        if (String(s.id) === String(solutionId)) {
          return {
            ...s,
            comments: [...(s.comments || []), newComment]
          };
        }
        return s;
      });
      try {
        localStorage.setItem('jh_portal_solutions', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
    showToast('Comment posted successfully!', 'success');
  }, [showToast]);

  const value = {
    challenges,
    challengesLoading,
    challengesError,
    refreshChallenges,
    solutions,
    solutionsLoading,
    solutionsError,
    refreshSolutions,
    solutionCounts,
    projects,
    notifications,
    bookmarks,
    upvotedChallenges,
    upvotedSolutions,
    addChallenge,
    checkDuplicateChallenge,
    markNotificationAsRead,
    addSolution,
    toggleUpvoteChallenge,
    toggleUpvoteSolution,
    toggleBookmark,
    shortlistSolution,
    rejectSolution,
    acceptSolution,
    createProject,
    getPublicChallenges,
    getChallengeById,
    getSolutionsForChallenge,
    getRelatedChallenges,
    getSolutionById,
    addComment
  };

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}

export function usePortal() {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error('usePortal must be used within a PortalProvider');
  }
  return context;
}
