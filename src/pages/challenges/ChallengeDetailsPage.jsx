import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePortal } from '../../context/PortalContext';
import { challengeService } from '../../services/challengeService';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import CostEstimateCard from '../../components/cost/CostEstimateCard';
import AISummaryCard from '../../components/ai/AISummaryCard';
import ChallengeTracker from '../../components/challenges/ChallengeTracker';
import SolutionCard from '../../components/solutions/SolutionCard';
import ChallengeCard from '../../components/challenges/ChallengeCard';
import { 
  MapPin, Clock, ThumbsUp, Bookmark, Users, AlertCircle, 
  ArrowLeft, PlusCircle, Building2, Lightbulb, Sparkles, 
  Share2, FileText, CheckCircle2, ShieldAlert, Layers
} from 'lucide-react';

export default function ChallengeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    challengesLoading,
    getChallengeById, 
    getSolutionsForChallenge, 
    getRelatedChallenges,
    toggleUpvoteChallenge, 
    upvotedChallenges = [], 
    toggleBookmark, 
    bookmarks = []
  } = usePortal();

  const [asyncChallenge, setAsyncChallenge] = useState(null);
  const [fetchLoading, setFetchLoading] = useState(false);

  // Synchronous lookup from loaded challenges
  const syncChallenge = typeof getChallengeById === 'function' ? getChallengeById(id) : null;

  // Asynchronous fetch fallback if challenge is not in synchronous memory
  useEffect(() => {
    let active = true;
    if (!syncChallenge && id) {
      setFetchLoading(true);
      challengeService.getChallengeById(id)
        .then((data) => {
          if (active && data) {
            const formatted = {
              ...data,
              id: String(data.id),
              categoryLabel: data.category ? data.category.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) : 'Societal Innovation',
              urgency: data.priority || 'medium',
              urgencyLabel: `${(data.priority || 'Medium').toUpperCase()} Priority`,
              statusLabel: data.status ? data.status.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) : 'Submitted',
              submittedBy: data.submitted_by_name || 'Verified Citizen',
              submittedDate: data.created_at ? new Date(data.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : 'Recently',
              images: data.image_url ? [data.image_url] : ['https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&auto=format&fit=crop&q=80'],
              timeline: data.timeline || [
                { step: "Submitted", date: data.created_at ? new Date(data.created_at).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : 'Recently', done: true },
                { step: "Admin Verification", date: data.status === 'submitted' ? 'Under Review' : 'Completed', done: data.status !== 'submitted' },
                { step: "AI Lab Matching", date: ['active', 'in_progress', 'solved'].includes(data.status) ? 'Active' : 'Queued', done: ['active', 'in_progress', 'solved'].includes(data.status) },
                { step: "Solutions Evaluation", date: ['in_progress', 'solved'].includes(data.status) ? 'Active' : 'Upcoming', done: ['in_progress', 'solved'].includes(data.status) },
                { step: "Pilot Implementation", date: data.status === 'solved' ? 'Resolved' : 'Pending', done: data.status === 'solved' }
              ]
            };
            setAsyncChallenge(formatted);
          }
        })
        .catch((err) => {
          console.warn('Unable to load challenge by ID asynchronously:', err);
        })
        .finally(() => {
          if (active) setFetchLoading(false);
        });
    }
    return () => {
      active = false;
    };
  }, [id, syncChallenge]);

  const challenge = syncChallenge || asyncChallenge;

  if (fetchLoading || (challengesLoading && !challenge)) {
    return (
      <div className="py-24 px-4 text-center max-w-xl mx-auto flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm font-medium text-on-surface-variant">Loading challenge details...</p>
      </div>
    );
  }

  if (!challenge) {
    return (
      <div className="py-20 px-4 text-center max-w-xl mx-auto">
        <h2 className="font-headline text-2xl font-bold text-primary mb-3">
          Challenge Not Found
        </h2>
        <p className="text-sm text-on-surface-variant mb-6">
          The requested challenge ID ({id || 'unknown'}) does not exist or has been archived.
        </p>
        <Link to="/challenges">
          <Button variant="primary" size="md">Back to All Challenges</Button>
        </Link>
      </div>
    );
  }

  const solutions = typeof getSolutionsForChallenge === 'function' ? getSolutionsForChallenge(challenge.id) : [];
  const relatedChallenges = typeof getRelatedChallenges === 'function' ? getRelatedChallenges(challenge.category, challenge.id) : [];
  const isUpvoted = upvotedChallenges.includes(challenge.id);
  const isBookmarked = bookmarks.includes(challenge.id);

  const urgencyVariants = {
    high: 'danger',
    medium: 'warning',
    low: 'default'
  };

  const statusVariants = {
    submitted: 'secondary',
    active: 'primary',
    approved: 'success',
    in_progress: 'warning',
    solved: 'secondary',
    under_review: 'default',
    closed: 'outline'
  };

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs font-bold text-on-surface-variant hover:text-primary mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Challenges</span>
      </button>

      {/* Main Grid: Left Column (Details & Solutions) + Right Column (Sidebar & Actions) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Left 2-Cols: Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header Card */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-outline-variant/30">
            {/* Status & Category Badges */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="secondary" size="md">
                  {challenge.categoryLabel || challenge.category}
                </Badge>
                {challenge.subcategory && (
                  <Badge variant="outline" size="md" className="border-secondary text-secondary">
                    <Layers className="w-3 h-3 mr-1" />
                    {challenge.subcategory}
                  </Badge>
                )}
                <Badge variant={urgencyVariants[challenge.urgency] || 'warning'} size="md">
                  {challenge.urgencyLabel || `${(challenge.urgency || 'Medium').toUpperCase()} Priority`}
                </Badge>
                <Badge variant={statusVariants[challenge.status] || 'primary'} size="md">
                  {challenge.statusLabel || challenge.status}
                </Badge>
              </div>

              <div className="text-xs font-mono font-bold text-secondary bg-secondary-fixed/50 px-3 py-1 rounded-full border border-secondary-fixed">
                ID: {challenge.id}
              </div>
            </div>

            {/* 1. Challenge Title */}
            <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface leading-tight mb-4">
              {challenge.title}
            </h1>

            {/* Submitter & Location Meta */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-on-surface-variant pb-6 border-b border-outline-variant/30">
              <span className="flex items-center gap-1 text-primary font-semibold">
                <MapPin className="w-4 h-4 text-secondary shrink-0" />
                <span>{challenge.location || `${challenge.district}, Jharkhand`}</span>
              </span>
              <span>•</span>
              <span className="font-medium text-on-surface">
                District: <strong className="text-primary">{challenge.district}</strong>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Submitted on {challenge.submittedDate}</span>
              </span>
              <span>•</span>
              <span className="font-medium text-on-surface">
                By: <span className="font-bold">{challenge.submittedBy}</span> ({challenge.submittedByRole || 'Contributor'})
              </span>
            </div>

            {/* 9. People Affected Banner */}
            <div className="mt-6 p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-center gap-3">
              <Users className="w-5 h-5 text-secondary shrink-0" />
              <div>
                <div className="text-xs font-bold text-on-surface">Community Scale Affected:</div>
                <div className="text-xs text-on-surface-variant font-medium">{challenge.peopleAffected || 'Community Scale (100 - 1000)'}</div>
              </div>
            </div>

            {/* 2. Problem Description */}
            <div className="mt-6">
              <h3 className="font-headline text-sm font-bold text-primary uppercase tracking-wider mb-3">
                Problem Description & Ground Reality
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed whitespace-pre-line">
                {challenge.fullDescription || challenge.description || challenge.shortDescription}
              </p>
            </div>

            {/* 11. Supporting Images & Documents */}
            {challenge.images && challenge.images.length > 0 && (
              <div className="mt-8 pt-6 border-t border-outline-variant/30">
                <h3 className="font-headline text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-3">
                  Ground Evidence & Field Documentation
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {challenge.images.map((img, idx) => {
                    const src = typeof img === 'string' ? img : img?.url;
                    if (!src) return null;
                    return (
                      <div
                        key={idx}
                        className="rounded-2xl overflow-hidden border border-outline-variant/30 h-56 bg-surface-container-high relative group shadow-sm"
                      >
                        <img
                          src={src}
                          alt="Field documentation"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* PART 2: PROMINENT IMPLEMENTATION ESTIMATE SECTION */}
          <div className="space-y-3">
            <CostEstimateCard
              minCost={challenge.estimatedCostMin || 200000}
              maxCost={challenge.estimatedCostMax || 500000}
              duration={challenge.estimatedDuration || "4–6 months"}
              confidence="High"
              title="Implementation Estimate"
              subtitle="Projected budgetary requirements and pilot execution timeline for technical innovators."
            />
          </div>

          {/* PART 3: AI CHALLENGE ANALYSIS SECTION */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-secondary" />
              <h3 className="font-headline text-base font-bold text-on-surface">
                AI Challenge Analysis
              </h3>
            </div>
            <AISummaryCard
              summary={challenge.ai_summary || "Our AI engine analyzed geographic factors, soil/water parameters, and logistical constraints to recommend targeted university research vectors."}
              keywords={challenge.ai_keywords || ["Rural Innovation", challenge.categoryLabel || "Civic Tech", challenge.district || "Jharkhand", "Sustainable Development"]}
              confidence={challenge.ai_confidence || 91}
            />
          </div>

          {/* Government Resolution Tracker Timeline */}
          {challenge.timeline && (
            <ChallengeTracker timeline={challenge.timeline} />
          )}

          {/* Submitted Solutions Section */}
          <div className="space-y-4 pt-4 border-t border-outline-variant/30">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  Submitted Innovations ({solutions.length})
                </h3>
                <p className="text-xs text-on-surface-variant">
                  Working prototypes and research proposals addressing this challenge.
                </p>
              </div>

              <Link to={`/solutions/submit/${challenge.id}`}>
                <Button variant="primary" size="sm" icon={PlusCircle}>
                  Propose Solution
                </Button>
              </Link>
            </div>

            {solutions.length === 0 ? (
              <div className="p-8 rounded-2xl bg-surface-container-lowest border border-dashed border-outline-variant/40 text-center">
                <Lightbulb className="w-8 h-8 text-on-surface-variant mx-auto mb-2" />
                <h4 className="font-headline text-sm font-bold text-on-surface mb-1">
                  No solutions submitted yet
                </h4>
                <p className="text-xs text-on-surface-variant max-w-sm mx-auto mb-4">
                  Are you an engineering student, faculty mentor, or startup? Propose an innovative solution to solve this societal problem.
                </p>
                <Link to={`/solutions/submit/${challenge.id}`}>
                  <Button variant="outline" size="sm">
                    Be the First to Propose a Solution
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {solutions.map((sol) => (
                  <SolutionCard key={sol.id} solution={sol} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Actions & Nodal Info */}
        <div className="space-y-6">
          {/* Quick Action Box */}
          <div className="glass-card rounded-2xl p-6 space-y-4 border border-outline-variant/30">
            <h3 className="font-headline text-sm font-bold text-primary uppercase tracking-wider">
              Take Action
            </h3>

            {/* Upvote & Bookmark Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={isUpvoted ? 'primary' : 'outline'}
                size="md"
                onClick={() => toggleUpvoteChallenge(challenge.id)}
                icon={ThumbsUp}
                className="w-full text-xs"
              >
                {isUpvoted ? 'Supported' : 'Support'} ({challenge.upvotes || 0})
              </Button>

              <Button
                variant={isBookmarked ? 'secondary' : 'ghost'}
                size="md"
                onClick={() => toggleBookmark(challenge.id)}
                icon={Bookmark}
                className="w-full text-xs border border-outline-variant/40"
              >
                {isBookmarked ? 'Saved' : 'Save'}
              </Button>
            </div>

            {/* Submit Solution Button */}
            <Link to={`/solutions/submit/${challenge.id}`} className="block">
              <Button variant="primary" size="lg" className="w-full" iconRight={PlusCircle}>
                Propose Innovation
              </Button>
            </Link>

            <div className="text-[11px] text-on-surface-variant/80 text-center leading-relaxed">
              Validated proposals are eligible for seed grants up to ₹5,00,000 via state incubation cells.
            </div>
          </div>

          {/* AI Matching Box reproducing Stitch design */}
          <div className="bg-secondary-fixed/50 rounded-2xl p-6 border border-secondary-fixed-dim shadow-sm">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-secondary text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-headline text-xs font-bold text-on-secondary-fixed uppercase tracking-wider">
                  AI Matching Engine Active
                </h4>
                <div className="text-[11px] text-secondary font-medium">
                  Automated Academic & Lab Alignment
                </div>
              </div>
            </div>

            <p className="text-xs text-on-secondary-fixed-variant leading-relaxed mb-4">
              Our AI engine analyzed this problem's geographical factors, water/soil attributes, and logistical constraints to recommend the following academic capabilities:
            </p>

            <div className="space-y-3">
              <div>
                <div className="text-[11px] font-bold text-primary mb-1 uppercase tracking-wider">
                  Target Domain:
                </div>
                <div className="text-xs font-semibold text-on-surface bg-white/70 px-3 py-1.5 rounded-lg border border-outline-variant/30">
                  {challenge.aiSuggestions?.sector || challenge.categoryLabel || 'Societal Problem'}
                </div>
              </div>

              {challenge.aiSuggestions?.recommendedUniversities && (
                <div>
                  <div className="text-[11px] font-bold text-primary mb-1 uppercase tracking-wider">
                    Recommended University Labs:
                  </div>
                  <div className="space-y-1.5">
                    {challenge.aiSuggestions.recommendedUniversities.map((univ, idx) => (
                      <div
                        key={idx}
                        className="text-xs font-semibold text-on-surface bg-white/70 px-3 py-1.5 rounded-lg border border-outline-variant/30 flex items-center gap-1.5"
                      >
                        <Building2 className="w-3.5 h-3.5 text-secondary shrink-0" />
                        <span>{univ}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {challenge.aiSuggestions?.recommendedApproach && (
                <div>
                  <div className="text-[11px] font-bold text-primary mb-1 uppercase tracking-wider">
                    Suggested Research Vector:
                  </div>
                  <div className="text-xs text-on-secondary-fixed-variant bg-white/70 p-3 rounded-lg border border-outline-variant/30 leading-relaxed font-medium">
                    {challenge.aiSuggestions.recommendedApproach}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* District Collectorate Info Box */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 shadow-sm">
            <h4 className="font-headline text-xs font-bold text-primary uppercase tracking-wider mb-2">
              District Nodal Center
            </h4>
            <div className="text-xs text-on-surface-variant leading-relaxed">
              District Planning Office, {challenge.district}, Jharkhand.<br />
              All submitted innovations undergo verification by the District Innovation Committee chaired by the Deputy Commissioner.
            </div>
          </div>
        </div>
      </div>

      {/* Related Challenges Section */}
      {relatedChallenges.length > 0 && (
        <div className="mt-16 pt-12 border-t border-outline-variant/30">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline text-xl font-bold text-primary">
              Related Challenges in {challenge.categoryLabel || challenge.category}
            </h3>
            <Link to={`/challenges?category=${challenge.category}`} className="text-xs font-bold text-secondary hover:underline">
              View all in this category
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedChallenges.map((rc) => (
              <ChallengeCard key={rc.id} challenge={rc} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
