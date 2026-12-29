import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePortal } from '../../context/PortalContext';
import { JHARKHAND_DISTRICTS, INNOVATION_CATEGORIES } from '../../data/districts';
import Button from '../../components/common/Button';
import ImageUpload from '../../components/common/ImageUpload';
import DuplicateChallengeCard from '../../components/ai/DuplicateChallengeCard';
import { supabase, useMockAuth } from '../../lib/supabase';
import { mapCostRangeToMinMax, formatPriority } from '../../services/challengeService';
import { 
  CheckCircle2, CircleDot, Radio, ArrowRight, ArrowLeft, 
  Cpu, Upload, Image as ImageIcon, FileText, Sparkles, MapPin, AlertTriangle, Users
} from 'lucide-react';

export default function SubmitChallengePage() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { addChallenge, checkDuplicateChallenge } = usePortal();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'agri_tech',
    peopleAffected: '100',
    urgency: 'medium',
    district: 'Khunti',
    block: '',
    village: '',
    areaType: 'Rural Panchayat',
    estimatedCost: '',
    estimatedDuration: '',
    images: [],
    agreeTerms: true
  });

  const [validationErrors, setValidationErrors] = useState({});

  // Dynamic AI Suggestions derived from title and description
  const getAiSuggestion = () => {
    const text = (formData.title + ' ' + formData.description).toLowerCase();
    if (text.includes('water') || text.includes('pond') || text.includes('drain') || text.includes('fluoride')) {
      return {
        category: 'Water & Sanitation',
        labs: ['BIT Mesra - Dept of Chemical Engineering', 'IIT (ISM) Dhanbad - Geo-Hydrology Lab'],
        vector: 'Adsorption filtration or solar-powered decentralized pumping.'
      };
    }
    if (text.includes('farm') || text.includes('crop') || text.includes('irrigation') || text.includes('soil')) {
      return {
        category: 'Agri-Tech & Irrigation',
        labs: ['Birsa Agricultural University (BAU)', 'NIT Jamshedpur Rural Tech Wing'],
        vector: 'Solar micro-irrigation kits coupled with Dobha catchment optimization.'
      };
    }
    if (text.includes('health') || text.includes('doctor') || text.includes('disease') || text.includes('sickle')) {
      return {
        category: 'Rural Healthcare',
        labs: ['AIIMS Deoghar Telemedicine Lab', 'BIT Mesra Bioengineering'],
        vector: 'Point-of-care rapid microfluidic assays or telemedicine mobile vans.'
      };
    }
    return {
      category: 'Decentralized Civic Tech',
      labs: ['BIT Mesra Technology Incubator', 'IIT (ISM) Dhanbad CIIE'],
      vector: 'Community-scale pilot model with state monitoring sensors.'
    };
  };

  const aiMatch = getAiSuggestion();

  const handleNext = () => {
    const errors = {};
    if (step === 1) {
      if (!formData.title.trim()) errors.title = 'Please enter a challenge title.';
      if (!formData.description.trim() || formData.description.length < 20) {
        errors.description = 'Please describe the problem in at least 20 characters.';
      }
      if (!formData.estimatedCost) {
        errors.estimatedCost = 'Please select the estimated implementation cost.';
      }
      if (!formData.estimatedDuration) {
        errors.estimatedDuration = 'Please select the estimated implementation duration.';
      }
    } else if (step === 2) {
      if (!formData.block.trim()) errors.block = 'Please specify the block or sub-division name.';
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setValidationErrors({});
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handleBack = () => {
    setValidationErrors({});
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e, overrideData = {}) => {
    if (e && e.preventDefault) e.preventDefault();
    setLoading(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    // Validate required estimated cost and duration
    if (!formData.estimatedCost && !overrideData.estimated_cost && !overrideData.estimated_cost_min && !overrideData.estimatedCost) {
      setSubmitError('Please select the estimated implementation cost.');
      setLoading(false);
      return;
    }
    if (!formData.estimatedDuration && !overrideData.estimated_duration && !overrideData.estimatedDuration) {
      setSubmitError('Please select the estimated implementation duration.');
      setLoading(false);
      return;
    }

    // TASK 2: Obtain authenticated Supabase user directly before inserting
    let activeUser = null;
    if (supabase) {
      const { data: { user }, error: authErr } = await supabase.auth.getUser();
      if (authErr || !user || !user.id) {
        console.error("CHALLENGE INSERT ERROR", {
          code: authErr?.code || 'AUTH_SESSION_REQUIRED',
          message: authErr?.message || 'No active Supabase user session found. Please sign in.',
          details: authErr?.details || null,
          hint: authErr?.hint || 'User must be signed in with Supabase Auth.'
        });
        setLoading(false);
        setSubmitError('Unable to submit challenge. Please try again.');
        return;
      }
      activeUser = user;
      console.log('[SubmitChallengePage] Authenticated user.id:', user.id, 'matches profile ID:', Boolean(currentUser?.id && currentUser.id === user.id));
    }

    const duplicateCheck = (typeof checkDuplicateChallenge === 'function')
      ? checkDuplicateChallenge(formData.title, formData.description, formData.district)
      : { found: false, similarity: 0, existingChallenge: null };

    // TASK 8: duplicate_of must be a valid UUID or null
    const isValidUuid = (val) => typeof val === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(val);
    const rawPassedDuplicate = typeof overrideData.duplicate_of === 'string'
      ? overrideData.duplicate_of
      : (overrideData.duplicate_of?.id || null);
    const duplicateOf = isValidUuid(rawPassedDuplicate)
      ? rawPassedDuplicate
      : (duplicateCheck.found && isValidUuid(duplicateCheck.existingChallenge?.id) ? duplicateCheck.existingChallenge.id : null);

    try {
      // Extract clean image_url string (strictly string or null, never preview object)
      const rawImage = formData.images && formData.images[0];
      const imageUrl = typeof rawImage === 'string'
        ? (rawImage.trim() || null)
        : (rawImage?.preview || rawImage?.url || null);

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

      const peopleAffectedInt = parsePeopleAffected(
        overrideData.people_affected != null && overrideData.people_affected !== ''
          ? overrideData.people_affected
          : formData.peopleAffected
      );

      // Map estimated cost range to min/max numbers (never send string label to numeric column)
      const costMapping = mapCostRangeToMinMax(overrideData.estimatedCost || formData.estimatedCost);
      const costMin = overrideData.estimated_cost_min != null
        ? Number(overrideData.estimated_cost_min)
        : (overrideData.estimated_cost != null ? Number(overrideData.estimated_cost) : costMapping.min);
      const costMax = overrideData.estimated_cost_max !== undefined
        ? (overrideData.estimated_cost_max != null ? Number(overrideData.estimated_cost_max) : null)
        : costMapping.max;

      const duration = overrideData.estimated_duration
        ? String(overrideData.estimated_duration).trim()
        : (formData.estimatedDuration ? String(formData.estimatedDuration).trim() : null);

      const rawPriority = overrideData.priority || overrideData.urgency || formData.urgency || 'Medium';
      const formattedPriority = formatPriority(rawPriority);

      // TASK 1 & 3: Prepare payload with allowed database fields
      const challengePayload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category || 'agri_tech',
        subcategory: formData.areaType || null,
        district: formData.district || 'Ranchi',
        location: `${formData.village ? formData.village + ', ' : ''}${formData.block ? formData.block + ', ' : ''}${formData.district || 'Ranchi'}`,
        image_url: imageUrl,
        video_url: null,
        document_url: null,
        ...overrideData,
        // Enforce strict unforgeable and database-valid fields
        priority: formattedPriority,
        people_affected: peopleAffectedInt,
        estimated_cost_min: costMin,
        estimated_cost_max: costMax,
        estimated_duration: duration,
        duplicate_of: duplicateOf,
        submitted_by: activeUser ? activeUser.id : (currentUser?.id || null),
        status: 'submitted'
      };

      const created = await addChallenge(challengePayload, currentUser || activeUser);

      // TASK 9: Show success state, save challenge ID, and navigate
      setSubmitSuccess(true);
      const trackingId = created?.id || created?.trackingId || 'JH-2025-SUBMITTED';
      const title = created?.title || formData.title || 'Submitted Challenge';
      setTimeout(() => {
        navigate(`/submission-success?trackingId=${encodeURIComponent(trackingId)}&title=${encodeURIComponent(title)}`, {
          state: { trackingId, title, challenge: created }
        });
      }, 1000);
    } catch (err) {
      console.error("CHALLENGE INSERT ERROR", {
        code: err?.code,
        message: err?.message,
        details: err?.details,
        hint: err?.hint
      });
      setSubmitError('Unable to submit challenge. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const stepsList = [
    { num: 1, label: 'Problem Details' },
    { num: 2, label: 'Location & Scope' },
    { num: 3, label: 'Evidence & Photos' },
    { num: 4, label: 'Review & Submit' }
  ];

  return (
    <div className="py-10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      {/* Page Header reproducing Stitch */}
      <header className="mb-10 text-center md:text-left">
        <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary mb-2 tracking-tight">
          {currentUser?.role === 'citizen'
            ? 'Report a Problem'
            : currentUser?.role === 'industry'
            ? 'Post Industry Problem'
            : currentUser?.role === 'government'
            ? 'Create Societal Challenge'
            : 'Report a Problem'}
        </h1>
        <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl leading-relaxed">
          {currentUser?.role === 'industry'
            ? 'Post technical and industrial challenges for university researchers and student innovators to solve.'
            : currentUser?.role === 'government'
            ? 'Publish verified societal challenges to mobilize academic researchers, student innovators, and startup pilots.'
            : 'Help us understand the ground problem in your village or urban ward so our AI engine can match it with researchers and state grants.'}
        </p>
        {currentUser && (
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/40 border border-primary/20 text-xs font-semibold text-primary">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span>Authenticated Contributor: <strong>{currentUser.name || currentUser.email}</strong> ({currentUser.role || 'citizen'})</span>
          </div>
        )}
      </header>

      {/* Main Form Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Submission Progress & AI Info Box strictly from Stitch */}
        <div className="lg:col-span-1 space-y-6">
          {/* Progress Indicator */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-headline text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-4">
              Submission Progress
            </h3>
            <ul className="space-y-4">
              {stepsList.map((s) => {
                const isCompleted = step > s.num;
                const isCurrent = step === s.num;

                return (
                  <li
                    key={s.num}
                    className={`flex items-center gap-3 text-xs font-bold transition-colors ${
                      isCompleted
                        ? 'text-primary'
                        : isCurrent
                        ? 'text-tertiary-container'
                        : 'text-outline-variant'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    ) : isCurrent ? (
                      <CircleDot className="w-5 h-5 text-tertiary-container animate-pulse shrink-0" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-outline-variant/60 flex items-center justify-center text-[10px] shrink-0">
                        {s.num}
                      </div>
                    )}
                    <span>
                      {s.num}. {s.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* AI Assistant Active Box strictly reproducing Stitch */}
          <div className="bg-secondary-fixed/50 rounded-2xl p-6 border border-secondary-fixed-dim shadow-sm">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-secondary text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-headline text-xs font-bold text-on-secondary-fixed mb-0.5">
                  AI Assistant Active
                </h4>
                <p className="text-[11px] text-on-secondary-fixed-variant leading-relaxed">
                  Real-time NLP categorizing your issue and identifying university lab competencies.
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-secondary-fixed-dim/40 space-y-2 text-xs">
              <div className="text-[11px] font-bold text-primary">Detected Domain:</div>
              <div className="font-bold text-on-surface bg-white/70 px-3 py-1.5 rounded-lg border border-secondary-fixed">
                {aiMatch.category}
              </div>

              <div className="text-[11px] font-bold text-primary mt-2">Recommended University Labs:</div>
              {aiMatch.labs.map((lab, i) => (
                <div key={i} className="text-[11px] text-on-surface bg-white/70 px-2.5 py-1 rounded-md">
                  • {lab}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Multi-Step Form Canvas */}
        <div className="lg:col-span-2">
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <form onSubmit={(e) => e.preventDefault()}>
              {/* STEP 1: Problem Details */}
              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <h2 className="font-headline text-lg font-bold text-primary border-b border-surface-variant pb-3">
                    1. Problem Details
                  </h2>

                  {/* Title */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                      {currentUser?.role === 'citizen' ? 'Problem Title *' : 'Challenge Title *'}
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g., Water scarcity during summer months in Torpa Block"
                      className="w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                    />
                    {validationErrors.title && (
                      <p className="text-xs text-error mt-1">{validationErrors.title}</p>
                    )}
                  </div>

                  {/* Category Selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                      Primary Sector
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
                    >
                      {INNOVATION_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Detailed Description */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                      Detailed Description of Ground Reality *
                    </label>
                    <textarea
                      rows={5}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe the issue, who it impacts, how long it has persisted, and any local remedies attempted..."
                      className="w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                    />
                    {validationErrors.description && (
                      <p className="text-xs text-error mt-1">{validationErrors.description}</p>
                    )}
                  </div>

                  {/* Grid: People Affected & Urgency Level strictly from Stitch */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                        People Affected Scale
                      </label>
                      <select
                        value={formData.peopleAffected}
                        onChange={(e) => setFormData({ ...formData, peopleAffected: e.target.value })}
                        className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
                      >
                        <option value="100">100 (Village Community)</option>
                        <option value="50">Local Neighborhood (&lt; 100)</option>
                        <option value="1000">Entire Village/Block (100 - 1000)</option>
                        <option value="5000">District Level (&gt; 1000)</option>
                        <option value="25000">Statewide Regional Impact</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                        Urgency Level
                      </label>
                      <div className="flex gap-2">
                        {['low', 'medium', 'high'].map((level) => (
                          <button
                            key={level}
                            type="button"
                            onClick={() => setFormData({ ...formData, urgency: level })}
                            className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                              formData.urgency === level
                                ? level === 'high'
                                  ? 'bg-error text-white shadow-sm'
                                  : level === 'medium'
                                  ? 'bg-tertiary-fixed text-tertiary shadow-sm border border-tertiary-fixed-dim'
                                  : 'bg-primary text-white shadow-sm'
                                : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                            }`}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Grid: Estimated Implementation Cost & Duration */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                        Estimated Implementation Cost *
                      </label>
                      <select
                        value={formData.estimatedCost}
                        onChange={(e) => {
                          setFormData({ ...formData, estimatedCost: e.target.value });
                          if (validationErrors.estimatedCost) {
                            setValidationErrors((prev) => ({ ...prev, estimatedCost: null }));
                          }
                        }}
                        className={`w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border ${
                          validationErrors.estimatedCost ? 'border-error' : 'border-outline-variant/40'
                        } focus:bg-white focus:outline-none focus:border-secondary`}
                      >
                        <option value="">Select estimated cost</option>
                        <option value="Below ₹50,000">Below ₹50,000</option>
                        <option value="₹50,000 – ₹1 Lakh">₹50,000 – ₹1 Lakh</option>
                        <option value="₹1 Lakh – ₹5 Lakhs">₹1 Lakh – ₹5 Lakhs</option>
                        <option value="₹5 Lakhs – ₹10 Lakhs">₹5 Lakhs – ₹10 Lakhs</option>
                        <option value="₹10 Lakhs – ₹25 Lakhs">₹10 Lakhs – ₹25 Lakhs</option>
                        <option value="Above ₹25 Lakhs">Above ₹25 Lakhs</option>
                      </select>
                      {validationErrors.estimatedCost && (
                        <p className="text-xs text-error mt-1">{validationErrors.estimatedCost}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                        Estimated Implementation Duration *
                      </label>
                      <select
                        value={formData.estimatedDuration}
                        onChange={(e) => {
                          setFormData({ ...formData, estimatedDuration: e.target.value });
                          if (validationErrors.estimatedDuration) {
                            setValidationErrors((prev) => ({ ...prev, estimatedDuration: null }));
                          }
                        }}
                        className={`w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border ${
                          validationErrors.estimatedDuration ? 'border-error' : 'border-outline-variant/40'
                        } focus:bg-white focus:outline-none focus:border-secondary`}
                      >
                        <option value="">Select estimated duration</option>
                        <option value="Less than 1 month">Less than 1 month</option>
                        <option value="1–3 months">1–3 months</option>
                        <option value="3–6 months">3–6 months</option>
                        <option value="6–12 months">6–12 months</option>
                        <option value="1–2 years">1–2 years</option>
                        <option value="More than 2 years">More than 2 years</option>
                      </select>
                      {validationErrors.estimatedDuration && (
                        <p className="text-xs text-error mt-1">{validationErrors.estimatedDuration}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button type="button" variant="primary" size="md" onClick={handleNext} iconRight={ArrowRight}>
                      Next: Location & Scope
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 2: Location */}
              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <h2 className="font-headline text-lg font-bold text-primary border-b border-surface-variant pb-3">
                    2. Location & Geographic Scope
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                        District (Jharkhand) *
                      </label>
                      <select
                        value={formData.district}
                        onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                        className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
                      >
                        {JHARKHAND_DISTRICTS.map((d) => (
                          <option key={d.id} value={d.name}>
                            {d.name} ({d.region})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                        Block / Sub-Division *
                      </label>
                      <input
                        type="text"
                        value={formData.block}
                        onChange={(e) => setFormData({ ...formData, block: e.target.value })}
                        placeholder="e.g. Torpa / Kanke / Chainpur"
                        className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
                      />
                      {validationErrors.block && (
                        <p className="text-xs text-error mt-1">{validationErrors.block}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                        Village / Panchayat / Ward
                      </label>
                      <input
                        type="text"
                        value={formData.village}
                        onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                        placeholder="e.g. Murhu Panchayat, Ward 4"
                        className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                        Area Typology
                      </label>
                      <select
                        value={formData.areaType}
                        onChange={(e) => setFormData({ ...formData, areaType: e.target.value })}
                        className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
                      >
                        <option>Rural Panchayat</option>
                        <option>Forest Fringe Settlement</option>
                        <option>Mining / Industrial Belt</option>
                        <option>Peri-Urban / Semi-Rural</option>
                        <option>Urban Municipality</option>
                      </select>
                    </div>
                  </div>

                  {/* Simulated GPS Coordinate Card */}
                  <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-5 h-5 text-secondary shrink-0" />
                      <div>
                        <div className="text-xs font-bold text-on-surface">Auto-Detected District Coordinates</div>
                        <div className="text-[11px] text-on-surface-variant">23.3441° N, 85.3096° E (Jharkhand Plateau Hub)</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-primary bg-primary-fixed/60 px-2.5 py-1 rounded-full">
                      Verified
                    </span>
                  </div>

                  <div className="flex justify-between pt-4">
                    <Button type="button" variant="ghost" size="md" onClick={handleBack} icon={ArrowLeft}>
                      Back
                    </Button>
                    <Button type="button" variant="primary" size="md" onClick={handleNext} iconRight={ArrowRight}>
                      Next: Evidence & Photos
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 3: Evidence */}
              {step === 3 && (
                <div className="space-y-6 animate-fade-in">
                  <h2 className="font-headline text-lg font-bold text-primary border-b border-surface-variant pb-3">
                    3. Supporting Evidence & Attachments
                  </h2>

                  {/* Evidence & Photo Upload Component */}
                  <ImageUpload
                    label="Upload Field Photographs or PDF Reports"
                    description="Add visual documentation to help university engineers understand site conditions. Supported formats: JPG, PNG, PDF (Max 15MB)."
                    accept="image/jpeg,image/png,image/webp,image/gif,application/pdf"
                    maxSizeMB={15}
                    initialPreview={formData.images[0]?.url || (typeof formData.images[0] === 'string' ? formData.images[0] : null)}
                    onFileChange={(file, previewUrl) => {
                      setFormData((prev) => ({
                        ...prev,
                        images: [
                          {
                            name: file.name,
                            size: file.size,
                            type: file.type,
                            url: previewUrl
                          }
                        ]
                      }));
                    }}
                    onUpload={(file, previewUrl) => {
                      setFormData((prev) => ({
                        ...prev,
                        images: [
                          {
                            name: file.name,
                            size: file.size,
                            type: file.type,
                            url: previewUrl
                          }
                        ]
                      }));
                    }}
                    onRemove={() => {
                      setFormData((prev) => ({
                        ...prev,
                        images: []
                      }));
                    }}
                  />

                  {formData.images.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-primary-fixed/40 border border-primary/30 text-xs text-primary flex items-center justify-between">
                      <span className="font-semibold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        {formData.images.length} Evidence attachment confirmed for submission
                      </span>
                      <span className="text-[11px] text-primary/80">
                        {formData.images[0].name}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between pt-4">
                    <Button type="button" variant="ghost" size="md" onClick={handleBack} icon={ArrowLeft}>
                      Back
                    </Button>
                    <Button type="button" variant="primary" size="md" onClick={handleNext} iconRight={ArrowRight}>
                      Next: Review & Confirm
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 4: Review & Submit */}
              {step === 4 && (
                <div className="space-y-6 animate-fade-in">
                  <h2 className="font-headline text-lg font-bold text-primary border-b border-surface-variant pb-3">
                    4. Review & Confirm Submission
                  </h2>

                  {/* Summary Bento Box */}
                  <div className="p-5 rounded-xl bg-surface-container-low border border-outline-variant/30 space-y-3 text-xs">
                    <div>
                      <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block">
                        Title:
                      </span>
                      <span className="font-bold text-on-surface text-sm">{formData.title}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-outline-variant/20">
                      <div>
                        <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block">
                          District & Block:
                        </span>
                        <span className="font-semibold text-primary">
                          {formData.district}, {formData.block || 'Main Area'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block">
                          Urgency Level:
                        </span>
                        <span className="font-semibold text-error uppercase">{formData.urgency}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-outline-variant/20">
                      <div>
                        <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block">
                          Estimated Cost:
                        </span>
                        <span className="font-semibold text-secondary">
                          {formData.estimatedCost || 'Not specified'}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block">
                          Estimated Duration:
                        </span>
                        <span className="font-semibold text-secondary">
                          {formData.estimatedDuration || 'Not specified'}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-outline-variant/20">
                      <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">
                        People Affected Scale:
                      </span>
                      <span className="font-semibold text-primary">
                        {formData.peopleAffected === '100' ? '100 (Village Community)' : formData.peopleAffected}
                      </span>
                    </div>

                    <div className="pt-2 border-t border-outline-variant/20">
                      <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">
                        Problem Summary:
                      </span>
                      <p className="text-on-surface-variant leading-relaxed line-clamp-3">
                        {formData.description}
                      </p>
                    </div>

                    {formData.images.length > 0 && (
                      <div className="pt-2 border-t border-outline-variant/20">
                        <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1.5">
                          Attached Evidence ({formData.images.length}):
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {formData.images.map((img, idx) => {
                            const src = typeof img === 'string' ? img : img?.url;
                            const name = img?.name || 'Evidence Image';
                            return (
                              <div key={idx} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-surface-container border border-outline-variant/30 text-xs shadow-xs">
                                {src ? (
                                  <img src={src} alt={name} className="w-12 h-12 rounded-lg object-cover border border-outline-variant/40 shrink-0" />
                                ) : (
                                  <FileText className="w-6 h-6 text-secondary shrink-0" />
                                )}
                                <div className="min-w-0">
                                  <span className="truncate max-w-[180px] font-bold text-on-surface block">{name}</span>
                                  <span className="text-[10px] text-primary font-medium">Ready to Submit</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                    {/* Simulated AI Duplicate Check Experience (Part 4) */}
                    {(() => {
                      const duplicateCheck = (typeof checkDuplicateChallenge === 'function')
                        ? checkDuplicateChallenge(formData.title, formData.description, formData.district)
                        : { found: false, similarity: 0, existingChallenge: null };

                      if (duplicateCheck.found && duplicateCheck.existingChallenge) {
                        return (
                          <div className="space-y-3">
                            <DuplicateChallengeCard
                              existingChallenge={duplicateCheck.existingChallenge}
                              similarity={duplicateCheck.similarity}
                              onCollaborate={() => {
                                alert(`Collaboration inquiry sent to ${duplicateCheck.existingChallenge.submittedBy} for challenge #${duplicateCheck.existingChallenge.id}`);
                              }}
                              onSubmitAnyway={() => {
                                handleSubmit(null, { duplicate_of: duplicateCheck.existingChallenge });
                              }}
                            />
                          </div>
                        );
                      }
                      return (
                        <div className="p-4 rounded-xl bg-primary-fixed/40 border border-primary/30 text-xs text-primary flex items-center justify-between">
                          <span className="font-bold flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary" />
                            ✓ No significant duplicate found
                          </span>
                          <span className="text-[11px] text-primary/80 font-medium">
                            AI Confidence: 94%
                          </span>
                        </div>
                      );
                    })()}

                    <div className="p-4 rounded-xl bg-secondary-fixed/30 border border-secondary-fixed text-xs text-on-secondary-fixed-variant leading-relaxed">
                      By submitting, your issue will be assigned a permanent state tracking identifier (e.g. JH-2025-XXXX) and routed to the District Innovation Committee.
                    </div>

                    {/* UI States: Error & Success Banners */}
                    {submitError && (
                      <div className="p-4 rounded-xl bg-error-container/40 border border-error/30 text-error text-xs font-semibold flex items-center gap-2 animate-fade-in">
                        <AlertTriangle className="w-4 h-4 shrink-0 text-error" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    {submitSuccess && (
                      <div className="p-4 rounded-xl bg-primary-fixed/50 border border-primary/30 text-primary text-xs font-semibold flex items-center gap-2 animate-fade-in">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-primary" />
                        <span>Challenge submitted successfully.</span>
                      </div>
                    )}

                    <div className="flex justify-between pt-4">
                      <Button type="button" variant="ghost" size="md" onClick={handleBack} icon={ArrowLeft} disabled={loading || submitSuccess}>
                        Back
                      </Button>
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        onClick={handleSubmit}
                        loading={loading}
                        disabled={loading || submitSuccess}
                        iconRight={CheckCircle2}
                      >
                        {loading ? 'Submitting...' : 'Publish Challenge'}
                      </Button>
                    </div>
                  </div>
                )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
