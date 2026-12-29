import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePortal } from '../../context/PortalContext';
import Sidebar from '../../components/layout/Sidebar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import CostEstimateCard, { formatINR } from '../../components/cost/CostEstimateCard';
import { 
  CheckSquare, ArrowLeft, Eye, CheckCircle2, XCircle, ThumbsUp, 
  Building2, Users, IndianRupee, Clock, Target, Sparkles, FolderGit2, 
  ArrowRight, Filter, Columns, ListFilter, AlertCircle
} from 'lucide-react';

export default function ReviewSolutionsPage() {
  const { id: problemId } = useParams();
  const navigate = useNavigate();
  const { currentUser, role } = useAuth();
  const { 
    challenges, 
    solutions, 
    shortlistSolution, 
    rejectSolution, 
    acceptSolution, 
    createProject,
    getChallengeById 
  } = usePortal();

  const [activeTab, setActiveTab] = useState('cards'); // 'cards' or 'compare'
  const [selectedChallengeId, setSelectedChallengeId] = useState(problemId || 'all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [projectPreviewSolution, setProjectPreviewSolution] = useState(null);
  const [rejectDialogSolution, setRejectDialogSolution] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  // Target challenge if specific problem ID passed
  const activeChallenge = problemId ? getChallengeById(problemId) : null;

  // Filter solutions
  const displayedSolutions = useMemo(() => {
    return solutions.filter((sol) => {
      if (problemId && sol.challengeId !== problemId) return false;
      if (!problemId && selectedChallengeId !== 'all' && sol.challengeId !== selectedChallengeId) return false;
      if (statusFilter !== 'all' && sol.status !== statusFilter) return false;
      return true;
    });
  }, [solutions, problemId, selectedChallengeId, statusFilter]);

  const handleAcceptClick = (sol) => {
    // 1. Mark as accepted in state
    acceptSolution(sol.id);
    // 2. Open Implementation Project Preview modal (Part 16)
    setProjectPreviewSolution(sol);
  };

  const handleConfirmCreateProject = () => {
    if (!projectPreviewSolution) return;

    createProject({
      challengeId: projectPreviewSolution.challengeId,
      challengeTitle: projectPreviewSolution.challengeTitle,
      solutionId: projectPreviewSolution.id,
      solutionTitle: projectPreviewSolution.title,
      district: activeChallenge?.district || 'Ranchi',
      estimatedCost: projectPreviewSolution.estimatedCost,
      estimatedCostNumber: projectPreviewSolution.estimatedCostNumber,
      estimatedDuration: projectPreviewSolution.estimatedDuration,
      team: `${projectPreviewSolution.leadAuthor || 'Student Lead'} (Student) + Faculty Mentor + ${currentUser?.name || 'Industry/Govt Partner'}`
    });

    setProjectPreviewSolution(null);
  };

  const handleConfirmReject = () => {
    if (!rejectDialogSolution) return;
    rejectSolution(rejectDialogSolution.id, rejectReason || 'Did not meet current operational requirements');
    setRejectDialogSolution(null);
    setRejectReason('');
  };

  const statusBadgeVariant = {
    under_review: 'warning',
    shortlisted: 'primary',
    accepted: 'success',
    project_created: 'secondary',
    implementation: 'primary',
    completed: 'success',
    rejected: 'danger'
  };

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <Sidebar />

        <div className="flex-1 w-full space-y-6">
          {/* Back & Breadcrumb */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>

          {/* Header Banner */}
          <div className="emerald-gradient text-on-primary rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold mb-2">
                <CheckSquare className="w-4 h-4 text-secondary-fixed" />
                <span>{role === 'government' ? 'State Proposal Appraisal' : 'Corporate R&D Evaluation'}</span>
              </div>
              <h1 className="font-headline text-2xl sm:text-3xl font-extrabold tracking-tight">
                Review & Compare Solutions
              </h1>
              <p className="text-xs sm:text-sm text-primary-fixed mt-1 opacity-90 max-w-xl leading-relaxed">
                {activeChallenge
                  ? `Reviewing innovations submitted for "${activeChallenge.title}"`
                  : 'Appraise student & researcher innovations, compare technical feasibility, and shortlist for pilot projects.'}
              </p>
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center bg-white/10 p-1 rounded-xl border border-white/20 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('cards')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'cards' ? 'bg-white text-primary shadow-sm' : 'text-white hover:bg-white/10'
                }`}
              >
                Cards View
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('compare')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'compare' ? 'bg-white text-primary shadow-sm' : 'text-white hover:bg-white/10'
                }`}
              >
                Compare Table
              </button>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="glass-card rounded-2xl p-4 border border-outline-variant/30 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3 flex-wrap">
              {!problemId && (
                <div className="flex items-center gap-2">
                  <span className="font-bold text-on-surface-variant">Problem:</span>
                  <select
                    value={selectedChallengeId}
                    onChange={(e) => setSelectedChallengeId(e.target.value)}
                    className="p-2 rounded-xl bg-surface-container-low border border-outline-variant/40 font-medium text-xs focus:outline-none focus:border-secondary"
                  >
                    <option value="all">All Challenges / Problems</option>
                    {challenges.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title} ({c.district})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex items-center gap-2">
                <span className="font-bold text-on-surface-variant">Status:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="p-2 rounded-xl bg-surface-container-low border border-outline-variant/40 font-medium text-xs focus:outline-none focus:border-secondary"
                >
                  <option value="all">All Statuses</option>
                  <option value="under_review">Under Review</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="accepted">Accepted</option>
                  <option value="project_created">Project Created</option>
                  <option value="implementation">Implementation</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div className="text-xs font-bold text-on-surface">
              Showing <span className="text-primary">{displayedSolutions.length}</span> proposals
            </div>
          </div>

          {/* MAIN VIEW: CARDS VIEW */}
          {activeTab === 'cards' && (
            <div className="space-y-4">
              {displayedSolutions.length === 0 ? (
                <div className="glass-card rounded-2xl p-10 text-center border border-dashed border-outline-variant/60">
                  <AlertCircle className="w-10 h-10 text-on-surface-variant mx-auto mb-3" />
                  <h3 className="font-headline text-base font-bold text-on-surface mb-1">
                    No solutions match the selected filters
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    Try switching status filter or selecting another challenge.
                  </p>
                </div>
              ) : (
                displayedSolutions.map((sol) => {
                  const isAccepted = sol.status === 'accepted' || sol.status === 'project_created';
                  const isShortlisted = sol.status === 'shortlisted';
                  const isRejected = sol.status === 'rejected';

                  return (
                    <div
                      key={sol.id}
                      className="glass-card rounded-3xl p-6 sm:p-7 border border-outline-variant/30 space-y-4 hover:border-primary/40 transition-all shadow-sm"
                    >
                      {/* Top Meta */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs font-bold text-secondary bg-secondary-fixed/50 px-2.5 py-0.5 rounded-full">
                            {sol.id}
                          </span>
                          <Badge variant={statusBadgeVariant[sol.status] || 'warning'} size="sm">
                            {sol.statusLabel || sol.status}
                          </Badge>
                          <span className="text-[11px] text-on-surface-variant font-medium">
                            {sol.trl}
                          </span>
                        </div>

                        <div className="text-xs text-on-surface-variant">
                          Submitted on {sol.submittedDate}
                        </div>
                      </div>

                      {/* Solution Title & Problem Name */}
                      <div>
                        <Link to={`/solutions/${sol.id}`}>
                          <h3 className="font-headline text-lg sm:text-xl font-bold text-on-surface hover:text-secondary transition-colors">
                            {sol.title}
                          </h3>
                        </Link>
                        <div className="text-xs text-on-surface-variant mt-1">
                          Problem: <strong className="text-primary">{sol.challengeTitle}</strong>
                        </div>
                      </div>

                      {/* Student & Team */}
                      <div className="flex items-center gap-2 text-xs text-on-surface-variant flex-wrap">
                        <span className="font-bold text-on-surface">Innovator / Team:</span>
                        <span>{sol.leadAuthor}</span>
                        <span>•</span>
                        <span className="text-primary font-semibold">{sol.institution}</span>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                        {sol.summary || sol.description}
                      </p>

                      {/* Cost, Duration & Expected Impact Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/20 text-xs">
                        <div>
                          <div className="text-[10px] uppercase font-bold text-on-surface-variant flex items-center gap-1">
                            <IndianRupee className="w-3 h-3 text-primary" />
                            <span>Estimated Cost</span>
                          </div>
                          <div className="font-headline font-bold text-sm text-primary mt-0.5">
                            {sol.estimatedCost}
                          </div>
                        </div>

                        <div>
                          <div className="text-[10px] uppercase font-bold text-on-surface-variant flex items-center gap-1">
                            <Clock className="w-3 h-3 text-secondary" />
                            <span>Estimated Duration</span>
                          </div>
                          <div className="font-headline font-bold text-sm text-on-surface mt-0.5">
                            {sol.estimatedDuration}
                          </div>
                        </div>

                        <div>
                          <div className="text-[10px] uppercase font-bold text-on-surface-variant flex items-center gap-1">
                            <Target className="w-3 h-3 text-tertiary" />
                            <span>Expected Impact</span>
                          </div>
                          <div className="font-medium text-on-surface mt-0.5 line-clamp-1">
                            {sol.expectedImpact || 'Community pilot deployment'}
                          </div>
                        </div>
                      </div>

                      {/* Notification if ready for project */}
                      {isAccepted && (
                        <div className="p-3 rounded-xl bg-primary-fixed/40 border border-primary/30 text-xs font-semibold text-primary flex items-center justify-between">
                          <span className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-primary" />
                            Ready to create implementation project
                          </span>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => setProjectPreviewSolution(sol)}
                            className="text-xs"
                          >
                            Open Project Preview
                          </Button>
                        </div>
                      )}

                      {/* Actions: View Solution, Shortlist, Reject, Accept */}
                      <div className="pt-3 border-t border-outline-variant/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                        <Link to={`/solutions/${sol.id}`}>
                          <Button variant="outline" size="sm" icon={Eye} className="text-xs w-full sm:w-auto">
                            View Solution
                          </Button>
                        </Link>

                        <div className="flex items-center gap-2 flex-wrap">
                          {!isRejected && !isAccepted && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setRejectDialogSolution(sol);
                              }}
                              icon={XCircle}
                              className="text-xs text-error hover:bg-error/10"
                            >
                              Reject
                            </Button>
                          )}

                          {!isShortlisted && !isAccepted && (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => shortlistSolution(sol.id)}
                              icon={CheckCircle2}
                              className="text-xs"
                            >
                              Shortlist
                            </Button>
                          )}

                          {!isAccepted && (
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => handleAcceptClick(sol)}
                              iconRight={Sparkles}
                              className="text-xs"
                            >
                              Accept
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* MAIN VIEW: COMPARE SOLUTIONS TABLE (Part 10 & 11) */}
          {activeTab === 'compare' && (
            <div className="glass-card rounded-3xl border border-outline-variant/30 overflow-hidden shadow-sm">
              <div className="p-5 border-b border-outline-variant/30 flex items-center justify-between">
                <div>
                  <h3 className="font-headline text-base font-bold text-on-surface">
                    Side-by-Side Solution Comparison Matrix
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    Compare technology approach, budget requirements, timelines, and impact metrics.
                  </p>
                </div>
              </div>

              {/* Horizontally scrollable comparison table for mobile & desktop */}
              <div className="overflow-x-auto w-full">
                <table className="w-full text-xs text-left">
                  <thead className="bg-surface-container-low text-on-surface-variant uppercase text-[10px] tracking-wider border-b border-outline-variant/30 font-bold">
                    <tr>
                      <th className="p-4 min-w-[200px]">Solution</th>
                      <th className="p-4 min-w-[140px]">Innovator / Team</th>
                      <th className="p-4 min-w-[120px]">Estimated Cost</th>
                      <th className="p-4 min-w-[110px]">Duration</th>
                      <th className="p-4 min-w-[220px]">Expected Impact</th>
                      <th className="p-4 min-w-[110px]">Status</th>
                      <th className="p-4 min-w-[180px] text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/20">
                    {displayedSolutions.map((sol) => (
                      <tr key={sol.id} className="hover:bg-surface-container-lowest transition-colors">
                        <td className="p-4 font-bold text-on-surface">
                          <Link to={`/solutions/${sol.id}`} className="hover:text-secondary hover:underline">
                            {sol.title}
                          </Link>
                          <div className="text-[10px] text-on-surface-variant font-mono font-normal mt-0.5">
                            {sol.id}
                          </div>
                        </td>
                        <td className="p-4 text-on-surface-variant">
                          <div className="font-semibold text-on-surface">{sol.leadAuthor}</div>
                          <div className="text-[11px] text-primary">{sol.institution}</div>
                        </td>
                        <td className="p-4 font-extrabold text-primary">
                          {sol.estimatedCost}
                        </td>
                        <td className="p-4 text-on-surface font-semibold">
                          {sol.estimatedDuration}
                        </td>
                        <td className="p-4 text-on-surface-variant max-w-xs leading-relaxed">
                          {sol.expectedImpact || sol.summary?.substring(0, 80) + '...'}
                        </td>
                        <td className="p-4">
                          <Badge variant={statusBadgeVariant[sol.status] || 'warning'} size="sm">
                            {sol.statusLabel || sol.status}
                          </Badge>
                        </td>
                        <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                          {sol.status !== 'shortlisted' && sol.status !== 'accepted' && (
                            <button
                              type="button"
                              onClick={() => shortlistSolution(sol.id)}
                              className="px-2.5 py-1 rounded-lg bg-secondary/10 text-secondary hover:bg-secondary/20 font-bold transition-colors text-[11px]"
                            >
                              Shortlist
                            </button>
                          )}
                          {sol.status !== 'accepted' && (
                            <button
                              type="button"
                              onClick={() => handleAcceptClick(sol)}
                              className="px-2.5 py-1 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-bold transition-colors text-[11px]"
                            >
                              Accept
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* PART 16: IMPLEMENTATION PROJECT PREVIEW MODAL */}
      {projectPreviewSolution && (
        <Modal
          isOpen={Boolean(projectPreviewSolution)}
          onClose={() => setProjectPreviewSolution(null)}
          title="Create Implementation Project"
          size="lg"
        >
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-secondary-fixed/30 border border-secondary-fixed text-xs text-on-secondary-fixed-variant leading-relaxed flex items-start gap-2.5">
              <Sparkles className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <strong>Project Implementation Blueprint:</strong> Review and sanction the prototype creation project. This will allocate state grant tranches and establish faculty/industry collaboration milestones.
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-3 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Challenge</span>
                <span className="font-bold text-primary text-sm">{projectPreviewSolution.challengeTitle}</span>
              </div>

              <div className="pt-2 border-t border-outline-variant/20">
                <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Selected Solution</span>
                <span className="font-bold text-on-surface text-sm">{projectPreviewSolution.title}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-outline-variant/20">
                <div>
                  <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Estimated Cost</span>
                  <span className="font-headline font-extrabold text-primary text-base">
                    {projectPreviewSolution.estimatedCost}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Estimated Duration</span>
                  <span className="font-headline font-extrabold text-on-surface text-base">
                    {projectPreviewSolution.estimatedDuration}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-outline-variant/20">
                <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Implementation Team Composition</span>
                <span className="font-semibold text-on-surface">
                  {projectPreviewSolution.leadAuthor} (Student Lead) + Faculty Mentor (IIT/BIT/BAU) + {currentUser?.name || 'Industry/Govt Sponsoring Partner'}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="ghost" size="md" onClick={() => setProjectPreviewSolution(null)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={handleConfirmCreateProject}
                iconRight={FolderGit2}
              >
                Create Project
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Reject Confirmation Modal */}
      {rejectDialogSolution && (
        <Modal
          isOpen={Boolean(rejectDialogSolution)}
          onClose={() => setRejectDialogSolution(null)}
          title="Reject Innovation Proposal"
          size="md"
        >
          <div className="space-y-4">
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Are you sure you want to reject <strong>{rejectDialogSolution.title}</strong>? Please provide constructive feedback for the student innovator.
            </p>

            <textarea
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g. Budget exceeds current pilot parameters; suggest reapplying with passive adsorption design..."
              className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-error"
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="ghost" size="sm" onClick={() => setRejectDialogSolution(null)}>
                Cancel
              </Button>
              <Button variant="danger" size="sm" onClick={handleConfirmReject}>
                Confirm Rejection
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
