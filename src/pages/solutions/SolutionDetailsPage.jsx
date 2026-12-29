import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePortal } from '../../context/PortalContext';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import CostEstimateCard from '../../components/cost/CostEstimateCard';
import CommentSection from '../../components/solutions/CommentSection';
import { 
  Building2, Users, FileText, Download, ThumbsUp, 
  ArrowLeft, ArrowRight, CheckCircle2, Clock, Calendar, 
  IndianRupee, Target, Cpu, Sparkles, FolderGit2, Check, CircleDot
} from 'lucide-react';

export default function SolutionDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getSolutionById, toggleUpvoteSolution, upvotedSolutions, getChallengeById } = usePortal();

  const solution = getSolutionById(id);

  if (!solution) {
    return (
      <div className="py-20 px-4 text-center max-w-xl mx-auto">
        <h2 className="font-headline text-2xl font-bold text-primary mb-3">
          Solution Proposal Not Found
        </h2>
        <p className="text-sm text-on-surface-variant mb-6">
          The requested solution ID does not exist or has been modified.
        </p>
        <Link to="/solutions">
          <Button variant="primary" size="md">Back to Solutions</Button>
        </Link>
      </div>
    );
  }

  const linkedChallenge = getChallengeById(solution.challengeId);
  const isUpvoted = upvotedSolutions.includes(solution.id);

  // Visual 7-stage status timeline
  const stages = [
    { key: 'submitted', label: 'Submitted' },
    { key: 'under_review', label: 'Under Review' },
    { key: 'shortlisted', label: 'Shortlisted' },
    { key: 'accepted', label: 'Accepted' },
    { key: 'project_created', label: 'Project Created' },
    { key: 'implementation', label: 'Implementation' },
    { key: 'completed', label: 'Completed' }
  ];

  // Determine active stage index
  const getStageIndex = (status) => {
    switch (status) {
      case 'completed': return 6;
      case 'implementation': return 5;
      case 'project_created': return 4;
      case 'accepted': return 3;
      case 'shortlisted': return 2;
      case 'under_review': return 1;
      case 'submitted': return 0;
      default: return 1;
    }
  };

  const currentIndex = getStageIndex(solution.status);

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs font-bold text-on-surface-variant hover:text-primary mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Left 2 Columns: Specification */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header Card */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-outline-variant/30">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant border border-secondary-fixed-dim">
                  {solution.statusLabel || solution.status}
                </span>
                <span className="text-xs font-mono font-bold text-on-surface-variant bg-surface-container px-3 py-1 rounded-full">
                  ID: {solution.id}
                </span>
              </div>
              <div className="text-xs font-medium text-on-surface-variant flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-secondary" />
                <span>Submitted: <strong>{solution.submittedDate}</strong></span>
              </div>
            </div>

            <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface leading-tight mb-4">
              {solution.title}
            </h1>

            {/* Linked Challenge Box */}
            <div className="mb-6 p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] uppercase font-bold text-secondary tracking-wider block">
                  Addressed Societal Challenge
                </span>
                <span className="text-sm font-headline font-bold text-primary">
                  {solution.challengeTitle}
                </span>
              </div>
              <Link
                to={`/challenges/${solution.challengeId}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:underline shrink-0"
              >
                <span>View Challenge Problem</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Submitter and Academic Details */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-on-surface-variant pb-6 border-b border-outline-variant/30">
              <span className="flex items-center gap-1.5 font-bold text-primary">
                <Building2 className="w-4 h-4 text-secondary" />
                <span>{solution.institution || 'University Innovation Lab'}</span>
              </span>
              <span>•</span>
              <span className="font-medium text-on-surface">
                By: <strong>{solution.leadAuthor || solution.submittedBy}</strong>
              </span>
              <span>•</span>
              <span className="text-on-surface-variant">
                Team: {Array.isArray(solution.teamMembers) ? solution.teamMembers.join(', ') : solution.teamMembers}
              </span>
            </div>

            {/* Description */}
            <div className="mt-6 space-y-2">
              <h3 className="font-headline text-sm font-bold text-primary uppercase tracking-wider">
                Solution Description
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed whitespace-pre-line">
                {solution.summary || solution.description}
              </p>
            </div>

            {/* Technology & Approach */}
            {(solution.technicalApproach || solution.technologyApproach) && (
              <div className="mt-6 pt-6 border-t border-outline-variant/30 space-y-2">
                <h3 className="font-headline text-sm font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-secondary" />
                  <span>Technology & Engineering Approach</span>
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed whitespace-pre-line">
                  {solution.technicalApproach || solution.technologyApproach}
                </p>
              </div>
            )}

            {/* Expected Impact */}
            {solution.expectedImpact && (
              <div className="mt-6 p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 flex items-start gap-3">
                <Target className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-on-surface">Expected Societal Impact:</div>
                  <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                    {solution.expectedImpact}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* PART 6: VISUAL STATUS TIMELINE */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-outline-variant/30 space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="font-headline text-base font-bold text-on-surface">
                  Solution Review & Implementation Timeline
                </h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  State innovation pipeline lifecycle from submission to field pilot completion.
                </p>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                Active: {stages[currentIndex]?.label}
              </span>
            </div>

            {/* Desktop Timeline Flow */}
            <div className="hidden sm:flex items-center justify-between relative py-4">
              {/* Horizontal Connecting Line */}
              <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-outline-variant/30 -translate-y-1/2 z-0" />
              <div
                className="absolute top-1/2 left-4 h-0.5 bg-primary -translate-y-1/2 z-0 transition-all duration-500"
                style={{ width: `${(currentIndex / (stages.length - 1)) * 92}%` }}
              />

              {stages.map((stage, idx) => {
                const isCompleted = idx < currentIndex;
                const isCurrent = idx === currentIndex;
                return (
                  <div key={stage.key} className="flex flex-col items-center relative z-10 group">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        isCompleted
                          ? 'bg-primary text-on-primary shadow-sm'
                          : isCurrent
                          ? 'bg-secondary text-white ring-4 ring-secondary/20 scale-110 shadow-md'
                          : 'bg-surface-container border border-outline-variant/60 text-on-surface-variant'
                      }`}
                    >
                      {isCompleted ? <Check className="w-4 h-4" /> : idx + 1}
                    </div>
                    <span
                      className={`text-[11px] font-bold mt-2 text-center max-w-[70px] ${
                        isCurrent ? 'text-secondary' : isCompleted ? 'text-on-surface' : 'text-on-surface-variant/60'
                      }`}
                    >
                      {stage.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Mobile Vertical Timeline */}
            <div className="sm:hidden space-y-3 relative pl-6 border-l-2 border-outline-variant/40">
              {stages.map((stage, idx) => {
                const isCompleted = idx < currentIndex;
                const isCurrent = idx === currentIndex;
                return (
                  <div key={stage.key} className="relative pb-2">
                    <div
                      className={`absolute -left-[31px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        isCompleted
                          ? 'bg-primary text-on-primary'
                          : isCurrent
                          ? 'bg-secondary text-white ring-2 ring-secondary/30'
                          : 'bg-surface-container border border-outline-variant/60 text-on-surface-variant'
                      }`}
                    >
                      {isCompleted ? <Check className="w-3 h-3" /> : idx + 1}
                    </div>
                    <div className="text-xs font-bold text-on-surface">
                      {stage.label} {isCurrent && <span className="text-secondary font-semibold">(Current)</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Documents Section */}
          {solution.attachments && solution.attachments.length > 0 && (
            <div className="glass-card rounded-2xl p-6 border border-outline-variant/30 space-y-3">
              <h3 className="font-headline text-sm font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4 text-secondary" />
                <span>Supporting Technical Documents</span>
              </h3>
              <div className="space-y-2">
                {solution.attachments.map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/20 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-primary shrink-0" />
                      <span className="font-semibold text-on-surface">{doc.name}</span>
                      <span className="text-[11px] text-on-surface-variant">({doc.size || 'PDF'})</span>
                    </div>
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); alert(`Downloading ${doc.name}`); }}
                      className="text-secondary font-bold hover:underline inline-flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Evaluator Notes & Discussion */}
          <CommentSection
            solutionId={solution.id}
            comments={solution.comments || []}
          />
        </div>

        {/* Right Column: Cost, Project Preview & Actions */}
        <div className="space-y-6">
          {/* Cost & Duration Card */}
          <CostEstimateCard
            cost={solution.estimatedCost}
            duration={solution.estimatedDuration || '4 months'}
            confidence="High"
            title="Estimated Implementation Cost"
            subtitle="Author budget appraisal for prototype fabrication and village demonstration."
          />

          {/* Action Box */}
          <div className="glass-card rounded-2xl p-6 space-y-4 border border-outline-variant/30">
            <h3 className="font-headline text-sm font-bold text-primary uppercase tracking-wider">
              Endorsement & Actions
            </h3>

            <Button
              variant={isUpvoted ? 'primary' : 'outline'}
              size="lg"
              onClick={() => toggleUpvoteSolution(solution.id)}
              icon={ThumbsUp}
              className="w-full text-xs"
            >
              {isUpvoted ? 'Endorsed Solution' : 'Endorse Solution'} ({solution.upvotes || 0})
            </Button>

            {solution.relatedProject && (
              <div className="p-4 rounded-xl bg-primary-fixed/40 border border-primary/30 space-y-2">
                <div className="text-[11px] font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                  <FolderGit2 className="w-4 h-4" />
                  <span>Linked Implementation Project</span>
                </div>
                <div className="text-xs font-bold text-on-surface">
                  {solution.relatedProject.title}
                </div>
                <div className="text-[11px] text-on-surface-variant">
                  Project ID: <strong>{solution.relatedProject.id}</strong>
                </div>
              </div>
            )}

            <div className="text-[11px] text-on-surface-variant/80 text-center leading-relaxed">
              Reviewed by Department Evaluators under Jharkhand Research Incubation Guidelines.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
