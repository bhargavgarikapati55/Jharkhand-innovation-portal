import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePortal } from '../../context/PortalContext';
import { solutionService } from '../../services/solutionService';
import Sidebar from '../../components/layout/Sidebar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { 
  Lightbulb, PlusCircle, Eye, ThumbsUp, Sparkles, Building2, 
  Clock, IndianRupee, ArrowRight, FolderGit2, CheckCircle2, AlertCircle, 
  Check, XCircle, RotateCcw, Target, Calendar
} from 'lucide-react';

export default function MySolutionsPage() {
  const { currentUser, isDemoMode } = useAuth();
  const { solutions: contextSolutions } = usePortal();
  
  const [studentSolutions, setStudentSolutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [trackingSolution, setTrackingSolution] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [associatedProject, setAssociatedProject] = useState(null);

  const fetchSolutions = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      if (currentUser?.id && !currentUser.id.startsWith('demo-')) {
        // Production: Query Supabase public.solutions where submitted_by = current authenticated user ID
        const data = await solutionService.getStudentSolutions(currentUser.id);
        setStudentSolutions(data);
      } else {
        // Demo Mode / Fallback: Filter solutions submitted by this student persona only
        const studentSubmissions = contextSolutions.filter(
          (s) => s.submitted_by === currentUser?.id || s.leadAuthor === currentUser?.name
        );
        setStudentSolutions(studentSubmissions);
      }
    } catch (err) {
      console.error('Error fetching student solutions:', err);
      setError('Unable to load your solutions from the database. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }, [currentUser, contextSolutions]);

  useEffect(() => {
    fetchSolutions();
  }, [fetchSolutions]);

  // When opening tracker modal, load reviewer feedback and project link
  const handleOpenTracker = async (sol) => {
    setTrackingSolution(sol);
    setReviewsLoading(true);
    setReviews([]);
    setAssociatedProject(null);

    try {
      const [reviewData, projectData] = await Promise.all([
        solutionService.getSolutionReviews(sol.id),
        ['implementation', 'completed', 'project_created'].includes(sol.status)
          ? solutionService.getAssociatedProject(sol.id)
          : Promise.resolve(null)
      ]);

      setReviews(reviewData || []);
      setAssociatedProject(projectData || sol.relatedProject || null);
    } catch (err) {
      console.warn('Could not load extra tracker details:', err);
    } finally {
      setReviewsLoading(false);
    }
  };

  const stages = [
    { key: 'submitted', label: 'Submitted' },
    { key: 'under_review', label: 'Under Review' },
    { key: 'shortlisted', label: 'Shortlisted' },
    { key: 'accepted', label: 'Accepted' },
    { key: 'implementation', label: 'Implementation' },
    { key: 'completed', label: 'Completed' }
  ];

  const getStageIndex = (status) => {
    switch (status) {
      case 'completed': return 5;
      case 'implementation':
      case 'project_created': return 4;
      case 'accepted': return 3;
      case 'shortlisted': return 2;
      case 'under_review': return 1;
      case 'submitted': return 0;
      default: return 0;
    }
  };

  const statusBadgeVariant = {
    submitted: 'neutral',
    under_review: 'warning',
    shortlisted: 'primary',
    accepted: 'success',
    implementation: 'primary',
    project_created: 'secondary',
    completed: 'success',
    rejected: 'danger',
    withdrawn: 'neutral'
  };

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

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <Sidebar />

        <div className="flex-1 w-full space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed/50 text-secondary text-xs font-semibold mb-2">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Student Innovation Portfolio</span>
              </div>
              <h1 className="font-headline text-2xl sm:text-3xl font-bold text-primary">
                My Submitted Solutions
              </h1>
              <p className="text-xs sm:text-sm text-on-surface-variant">
                Track status progression, evaluator review feedback, and project implementation updates.
              </p>
            </div>
            <Link to="/submit-solution">
              <Button variant="primary" size="md" icon={PlusCircle}>
                Submit New Solution
              </Button>
            </Link>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="p-4 rounded-2xl bg-error-container/20 border border-error/40 text-xs text-error flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
              <Button variant="outline" size="sm" onClick={fetchSolutions} icon={RotateCcw}>
                Retry
              </Button>
            </div>
          )}

          {/* Solutions List */}
          <div className="space-y-4">
            {loading ? (
              /* Loading Skeletons */
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="glass-card rounded-3xl p-6 border border-outline-variant/30 animate-pulse space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="h-5 w-32 bg-surface-container-high rounded-full" />
                      <div className="h-4 w-24 bg-surface-container-high rounded-full" />
                    </div>
                    <div className="h-6 w-3/4 bg-surface-container-high rounded-lg" />
                    <div className="h-4 w-1/2 bg-surface-container-high rounded-lg" />
                    <div className="h-16 w-full bg-surface-container-low rounded-2xl" />
                  </div>
                ))}
              </div>
            ) : studentSolutions.length === 0 ? (
              /* Empty State */
              <div className="glass-card rounded-2xl p-10 text-center border border-dashed border-outline-variant/60">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                  <Lightbulb className="w-7 h-7" />
                </div>
                <h3 className="font-headline text-base font-bold text-on-surface mb-1">
                  No solutions submitted yet
                </h3>
                <p className="text-xs text-on-surface-variant max-w-sm mx-auto mb-5 leading-relaxed">
                  Explore open societal challenges across Jharkhand's districts and submit technical innovations to receive evaluator feedback and pilot grants.
                </p>
                <div className="flex items-center justify-center gap-3">
                  <Link to="/challenges">
                    <Button variant="primary" size="md">
                      Explore Challenges
                    </Button>
                  </Link>
                  <Link to="/submit-solution">
                    <Button variant="outline" size="md" icon={PlusCircle}>
                      Submit Solution
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              /* Solution Cards List */
              studentSolutions.map((sol) => {
                const stageIndex = getStageIndex(sol.status);
                const costDisplay = sol.estimatedCost || (typeof sol.estimated_cost === 'number' ? `₹${(sol.estimated_cost / 100000).toFixed(1)} Lakhs` : '₹3.2 Lakhs');
                const durationDisplay = sol.estimatedDuration || sol.estimated_duration || '4 months';
                const impactDisplay = sol.expectedImpact || sol.expected_impact || 'Direct societal benefit across target district';

                return (
                  <div
                    key={sol.id}
                    className="glass-card rounded-3xl p-6 border border-outline-variant/30 space-y-4 hover:border-primary/40 transition-all shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-secondary bg-secondary-fixed/50 px-2.5 py-0.5 rounded-full">
                          SOL-{String(sol.id).slice(0, 8)}
                        </span>
                        <Badge variant={statusBadgeVariant[sol.status] || 'neutral'} size="sm">
                          {statusLabels[sol.status] || sol.status}
                        </Badge>
                        {sol.technology && (
                          <span className="text-[11px] text-on-surface-variant font-medium bg-surface-container px-2 py-0.5 rounded-md">
                            {sol.technology}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-on-surface-variant flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Submitted: <strong>{sol.submittedDate || 'Recently'}</strong></span>
                      </div>
                    </div>

                    <div>
                      <Link to={`/solutions/${sol.id}`}>
                        <h3 className="font-headline text-base sm:text-lg font-bold text-on-surface hover:text-secondary transition-colors">
                          {sol.title}
                        </h3>
                      </Link>
                      <div className="text-xs text-on-surface-variant mt-1.5 flex items-center gap-1.5 flex-wrap">
                        <span className="font-semibold text-primary">Challenge:</span>
                        <Link to={`/challenges/${sol.challenge_id || sol.challengeId}`} className="hover:underline font-medium text-on-surface">
                          {sol.challengeTitle || 'Jharkhand Societal Challenge'}
                        </Link>
                      </div>
                    </div>

                    <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                      {sol.description || sol.summary}
                    </p>

                    {/* Metadata Grid: Cost, Duration, Expected Impact */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/20 text-xs">
                      <div>
                        <div className="text-[10px] uppercase font-bold text-on-surface-variant">Estimated Cost</div>
                        <div className="font-bold text-primary flex items-center gap-1 mt-0.5">
                          <IndianRupee className="w-3.5 h-3.5" />
                          <span>{costDisplay}</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold text-on-surface-variant">Estimated Duration</div>
                        <div className="font-bold text-on-surface flex items-center gap-1 mt-0.5">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{durationDisplay}</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] uppercase font-bold text-on-surface-variant">Expected Impact</div>
                        <div className="font-bold text-secondary flex items-center gap-1 mt-0.5 truncate">
                          <Target className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{impactDisplay}</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Mini Timeline Bar & Actions */}
                    <div className="pt-2 border-t border-outline-variant/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                        <Clock className="w-4 h-4 text-secondary shrink-0" />
                        <span>Status: <strong className="text-on-surface">{statusLabels[sol.status] || sol.status}</strong></span>
                        {sol.lastUpdated && (
                          <span className="text-[11px] text-on-surface-variant/70">
                            • Updated {sol.lastUpdated}
                          </span>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleOpenTracker(sol)}
                          icon={Clock}
                          className="text-xs"
                        >
                          Track Progress
                        </Button>
                        <Link to={`/solutions/${sol.id}`}>
                          <Button variant="primary" size="sm" iconRight={Eye} className="text-xs">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Progress Tracker Modal */}
      {trackingSolution && (
        <Modal
          isOpen={Boolean(trackingSolution)}
          onClose={() => setTrackingSolution(null)}
          title={`Progress Tracker: ${trackingSolution.title}`}
          size="lg"
        >
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-secondary bg-secondary-fixed/50 px-2 py-0.5 rounded-full">
                  SOL-{String(trackingSolution.id).slice(0, 8)}
                </span>
                <Badge variant={statusBadgeVariant[trackingSolution.status] || 'neutral'} size="sm">
                  {statusLabels[trackingSolution.status] || trackingSolution.status}
                </Badge>
              </div>
              <p className="text-xs text-on-surface-variant">
                Associated Challenge: <strong>{trackingSolution.challengeTitle || 'Societal Problem'}</strong>
              </p>
              <div className="text-[11px] text-on-surface-variant mt-1">
                Submitted: {trackingSolution.submittedDate || 'Recently'} • Last Updated: {trackingSolution.lastUpdated || 'Recently'}
              </div>
            </div>

            {/* If Rejected or Withdrawn */}
            {trackingSolution.status === 'rejected' && (
              <div className="p-4 rounded-2xl bg-error-container/20 border border-error/30 text-xs text-error flex items-start gap-2.5">
                <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Proposal Not Accepted for Implementation</div>
                  <div className="mt-0.5 leading-relaxed">
                    This solution proposal did not meet the feasibility or impact threshold during state technical committee review. Review comments below provide guidance for revised submissions.
                  </div>
                </div>
              </div>
            )}

            {trackingSolution.status === 'withdrawn' && (
              <div className="p-4 rounded-2xl bg-surface-container border border-outline-variant/30 text-xs text-on-surface-variant flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Submission Withdrawn</div>
                  <div className="mt-0.5 leading-relaxed">
                    This solution submission was withdrawn by the author.
                  </div>
                </div>
              </div>
            )}

            {/* Vertical Milestone Progress Tracker */}
            {trackingSolution.status !== 'rejected' && trackingSolution.status !== 'withdrawn' && (
              <div className="space-y-4 relative pl-6 border-l-2 border-outline-variant/40">
                {stages.map((stage, idx) => {
                  const stageIndex = getStageIndex(trackingSolution.status);
                  const isCompleted = idx < stageIndex;
                  const isCurrent = idx === stageIndex;

                  return (
                    <div key={stage.key} className="relative pb-2">
                      <div
                        className={`absolute -left-[31px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isCompleted
                            ? 'bg-primary text-on-primary'
                            : isCurrent
                            ? 'bg-secondary text-white ring-4 ring-secondary/20'
                            : 'bg-surface-container border border-outline-variant/60 text-on-surface-variant'
                        }`}
                      >
                        {isCompleted ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-bold ${isCurrent ? 'text-secondary' : isCompleted ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                          {stage.label}
                        </span>
                        {isCurrent && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant">
                            Current Stage
                          </span>
                        )}
                        {isCompleted && (
                          <span className="text-[10px] text-primary font-semibold">Completed</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Associated Project Link (Task 7) */}
            {associatedProject && (
              <div className="p-4 rounded-2xl bg-primary-fixed/30 border border-primary/30 text-xs">
                <div className="font-bold text-primary flex items-center gap-1.5 mb-1">
                  <FolderGit2 className="w-4 h-4" />
                  <span>Associated Implementation Project</span>
                </div>
                <div className="font-semibold text-on-surface">{associatedProject.title || 'Pilot Implementation'}</div>
                <div className="text-[11px] text-on-surface-variant mt-0.5 flex items-center gap-2">
                  <span>Project ID: {associatedProject.id}</span>
                  {associatedProject.status && (
                    <span>• Status: <strong className="uppercase">{associatedProject.status}</strong></span>
                  )}
                </div>
              </div>
            )}

            {/* Reviewer Feedback Section (Task 7) */}
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-primary">
                Evaluator Reviews & Feedback
              </div>
              {reviewsLoading ? (
                <div className="p-3 text-xs text-on-surface-variant animate-pulse">
                  Checking for review records...
                </div>
              ) : reviews.length === 0 ? (
                <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/20 text-xs text-on-surface-variant">
                  No evaluator reviews logged yet. Evaluators will review and score your proposal soon.
                </div>
              ) : (
                reviews.map((rev) => (
                  <div key={rev.id} className="p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-primary">{rev.reviewer} ({rev.reviewerRole})</span>
                      <span className="text-[10px] text-on-surface-variant">{rev.date}</span>
                    </div>
                    {rev.rating && (
                      <div className="text-[11px] text-secondary font-semibold">
                        Rating: {rev.rating} / 5.0
                      </div>
                    )}
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      "{rev.comment || 'Evaluation recorded.'}"
                    </p>
                    {rev.recommendation && (
                      <div className="text-[11px] text-primary font-medium mt-1">
                        Recommendation: <strong>{rev.recommendation}</strong>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="primary" size="sm" onClick={() => setTrackingSolution(null)}>
                Close Tracker
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
