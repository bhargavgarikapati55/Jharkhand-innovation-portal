import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ThumbsUp, Lightbulb, Bookmark, ArrowRight, Clock, Users, IndianRupee } from 'lucide-react';
import Badge from '../common/Badge';
import { usePortal } from '../../context/PortalContext';

export default function ChallengeCard({ challenge }) {
  const { toggleUpvoteChallenge, upvotedChallenges = [], toggleBookmark, bookmarks = [] } = usePortal();

  const challengeId = challenge?.id || challenge?.trackingId || challenge?.challenge_id || challenge?.uuid || challenge?._id;
  const isUpvoted = challengeId && upvotedChallenges.includes(challengeId);
  const isBookmarked = challengeId && bookmarks.includes(challengeId);

  const urgencyVariants = {
    high: 'danger',
    medium: 'warning',
    low: 'default'
  };

  // Extract or format estimated implementation cost
  const costDisplay = challenge?.estimatedCostLabel || 
    (challenge?.estimatedCostMin && challenge?.estimatedCostMax 
      ? `₹${challenge.estimatedCostMin} – ₹${challenge.estimatedCostMax}` 
      : challenge?.estimatedCost || '₹3L – ₹5L');

  // Format solution count
  const solutionsCount = challenge?.solutionsCount ?? (challenge?.solutions ? challenge.solutions.length : 0);
  const solutionsText = `${solutionsCount} Solution${solutionsCount === 1 ? '' : 's'} Received`;

  // People affected
  const peopleAffected = challenge?.affectedPopulation || challenge?.peopleAffected || 'Community-wide';

  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-hover hover:border-primary/40 transition-all duration-300 group">
      <div>
        {/* Top Badges & Actions */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Badge variant="secondary" size="sm">
              {challenge?.categoryLabel || challenge?.category}
            </Badge>
            <Badge variant={urgencyVariants[challenge?.urgency] || 'default'} size="sm">
              {challenge?.urgencyLabel || (challenge?.urgency ? `${challenge.urgency.toUpperCase()} Priority` : 'High Priority')}
            </Badge>
          </div>

          <button
            onClick={() => challengeId && toggleBookmark(challengeId)}
            className={`p-1.5 rounded-lg transition-colors ${
              isBookmarked
                ? 'text-primary bg-primary-fixed/40'
                : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
            }`}
            title={isBookmarked ? 'Remove from saved' : 'Save challenge'}
            aria-label="Bookmark challenge"
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Title */}
        <Link to={`/challenges/${challengeId}`}>
          <h3 className="font-headline text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-2 leading-snug mb-2">
            {challenge?.title}
          </h3>
        </Link>

        {/* Location & Meta */}
        <div className="flex items-center gap-3 text-xs text-on-surface-variant mb-2.5 font-medium flex-wrap">
          <span className="flex items-center gap-1 text-secondary">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate max-w-[130px]">{challenge.district}, JH</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5 shrink-0 text-tertiary" />
            <span>{peopleAffected}</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{challenge.submittedDate}</span>
          </span>
        </div>

        {/* Short Description */}
        <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3 mb-3">
          {challenge.shortDescription || challenge.description}
        </p>

        {/* Implementation Cost Meta Badge */}
        <div className="mb-3 px-3 py-1.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs flex items-center justify-between">
          <span className="text-[10px] uppercase font-bold text-on-surface-variant">Est. Implementation Cost:</span>
          <span className="font-headline font-bold text-primary text-xs">{costDisplay}</span>
        </div>

        {/* AI Suggested Lab Chip */}
        {challenge.aiSuggestions?.recommendedUniversities?.[0] && (
          <div className="mb-4 px-3 py-1.5 rounded-lg bg-secondary-fixed/40 border border-secondary-fixed text-[11px] text-on-secondary-fixed-variant flex items-center gap-1.5">
            <span className="font-bold text-secondary">AI Match:</span>
            <span className="truncate">{challenge.aiSuggestions.recommendedUniversities[0]}</span>
          </div>
        )}
      </div>

      {/* Footer Metrics & Actions */}
      <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2">
          {/* Upvote / Support Button */}
          <button
            onClick={() => challengeId && toggleUpvoteChallenge(challengeId)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
              isUpvoted
                ? 'bg-primary text-on-primary shadow-sm'
                : 'bg-surface-container text-on-surface-variant hover:text-primary hover:bg-surface-container-high'
            }`}
            title="Support this challenge"
          >
            <ThumbsUp className={`w-3.5 h-3.5 ${isUpvoted ? 'fill-current' : ''}`} />
            <span>{challenge?.upvotes || 0}</span>
          </button>

          {/* Solution count: "12 Solutions Received" */}
          <div className="flex items-center gap-1 text-xs text-on-surface-variant px-2 py-1">
            <Lightbulb className="w-3.5 h-3.5 text-secondary shrink-0" />
            <span className="font-medium">{solutionsText}</span>
          </div>
        </div>

        {/* View Challenge Link */}
        <Link
          to={`/challenges/${challengeId}`}
          className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-container transition-colors group-hover:translate-x-0.5"
        >
          <span>View Challenge</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
