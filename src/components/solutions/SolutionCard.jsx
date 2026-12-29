import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ThumbsUp, MessageSquare, ArrowRight, Building2, User } from 'lucide-react';
import Badge from '../common/Badge';
import { usePortal } from '../../context/PortalContext';

export default function SolutionCard({ solution }) {
  const { toggleUpvoteSolution, upvotedSolutions } = usePortal();
  const isUpvoted = upvotedSolutions.includes(solution.id);

  const statusVariants = {
    pilot_approved: 'success',
    shortlisted: 'primary',
    deployed: 'secondary',
    under_review: 'warning'
  };

  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-hover hover:border-secondary/40 transition-all duration-300 group">
      <div>
        {/* Top Header & Status */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge variant={statusVariants[solution.status] || 'default'} size="sm">
            {solution.statusLabel}
          </Badge>
          <span className="text-[11px] font-bold text-secondary bg-secondary-fixed/50 px-2.5 py-0.5 rounded-full border border-secondary-fixed">
            {solution.trl?.split('-')[0]?.trim() || 'TRL'}
          </span>
        </div>

        {/* Title */}
        <Link to={`/solutions/${solution.id}`}>
          <h3 className="font-headline text-base font-bold text-on-surface group-hover:text-secondary transition-colors line-clamp-2 leading-snug mb-2">
            {solution.title}
          </h3>
        </Link>

        {/* Challenge Link / Addressed */}
        <div className="mb-3 px-3 py-1.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-[11px] text-on-surface-variant">
          <span className="font-bold text-primary">Solves: </span>
          <span className="truncate">{solution.challengeTitle}</span>
        </div>

        {/* Institution & Author */}
        <div className="flex items-center gap-2 text-xs text-on-surface-variant font-medium mb-3">
          <Building2 className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="truncate font-semibold text-primary">{solution.institution}</span>
        </div>

        {/* Short Summary */}
        <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3 mb-4">
          {solution.summary}
        </p>
      </div>

      {/* Footer Metrics & Actions */}
      <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2">
          {/* Endorse / Upvote Button */}
          <button
            onClick={() => toggleUpvoteSolution(solution.id)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              isUpvoted
                ? 'bg-secondary text-on-secondary shadow-sm'
                : 'bg-surface-container text-on-surface-variant hover:text-secondary hover:bg-surface-container-high'
            }`}
            title="Endorse this innovation"
          >
            <ThumbsUp className={`w-3.5 h-3.5 ${isUpvoted ? 'fill-current' : ''}`} />
            <span>{solution.upvotes}</span>
          </button>

          {/* Comments count */}
          <div className="flex items-center gap-1 text-xs text-on-surface-variant px-2 py-1">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{solution.comments?.length || 0}</span>
          </div>
        </div>

        {/* View Details Link */}
        <Link
          to={`/solutions/${solution.id}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:text-on-secondary-fixed-variant transition-colors group-hover:translate-x-0.5"
        >
          <span>Read Proposal</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
