import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ExternalLink, GitMerge, Users, PlusCircle, ArrowRight } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';

/**
 * DuplicateChallengeCard Component
 * 
 * Displays warning and actions when an existing similar challenge is detected:
 * - Existing challenge title
 * - Similarity percentage
 * - Short summary
 * - District & Status
 * - Actions: [View Existing Challenge], [Collaborate], [Submit as New Challenge]
 */
export default function DuplicateChallengeCard({
  existingChallenge,
  similarity = 88,
  onCollaborate,
  onSubmitAnyway,
  className = ""
}) {
  if (!existingChallenge) return null;

  const isHighMatch = similarity >= 75;

  return (
    <div className={`rounded-2xl p-5 sm:p-6 border ${
      isHighMatch
        ? 'bg-amber-500/10 border-amber-500/40'
        : 'bg-secondary-fixed/30 border-secondary-fixed'
    } ${className}`}>
      <div className="flex items-start gap-3.5 mb-4">
        <div className={`p-2.5 rounded-xl shrink-0 ${
          isHighMatch ? 'bg-amber-500 text-white' : 'bg-secondary text-white'
        }`}>
          <AlertTriangle className="w-5 h-5" />
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h4 className="font-headline text-base font-bold text-on-surface">
              ⚠ Similar Challenge Found
            </h4>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
              isHighMatch
                ? 'bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-500/30'
                : 'bg-secondary/20 text-secondary border border-secondary/30'
            }`}>
              {similarity}% Similarity Match
            </span>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Our AI engine noticed high semantic and geographic alignment with an existing problem already registered on the state portal. You can collaborate with the original submitter or still publish your own.
          </p>
        </div>
      </div>

      {/* Matched Challenge Preview Card */}
      <div className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 space-y-2 mb-4">
        <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
          <span className="font-mono font-bold text-secondary flex items-center gap-1.5">
            <GitMerge className="w-3.5 h-3.5" />
            <span>ID: {existingChallenge.id}</span>
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium text-on-surface-variant">
              District: <strong className="text-on-surface">{existingChallenge.district}</strong>
            </span>
            <Badge variant="primary" size="sm">
              {existingChallenge.statusLabel || existingChallenge.status}
            </Badge>
          </div>
        </div>

        <h5 className="font-headline text-sm font-bold text-on-surface">
          {existingChallenge.title}
        </h5>

        <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
          {existingChallenge.shortDescription || existingChallenge.fullDescription || existingChallenge.description}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap gap-2">
          <Link
            to={`/challenges/${existingChallenge.id}`}
            target="_blank"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-secondary bg-surface-container hover:bg-surface-container-high transition-colors border border-outline-variant/30"
          >
            <span>View Existing Challenge</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onCollaborate}
            icon={Users}
            className="text-xs"
          >
            Collaborate
          </Button>
        </div>

        <Button
          type="button"
          variant="primary"
          size="sm"
          onClick={onSubmitAnyway}
          iconRight={ArrowRight}
          className="text-xs whitespace-nowrap"
        >
          Submit as New Challenge
        </Button>
      </div>
    </div>
  );
}
