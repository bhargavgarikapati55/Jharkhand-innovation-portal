import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, AlertTriangle, ChevronDown, ChevronUp, ExternalLink, GitMerge } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';

/**
 * AIDuplicateWarning Component
 * 
 * Reusable UI component for displaying AI duplicate warnings during challenge
 * creation, triage, or review.
 * 
 * MAPS DIRECTLY TO FUTURE SUPABASE FIELDS:
 * - ai_summary
 * - ai_keywords
 * - ai_confidence
 * - duplicate_of
 */
export default function AIDuplicateWarning({
  aiSummary = "High contextual similarity detected with an existing civic challenge in the same district.",
  aiKeywords = ["water contamination", "fluoride", "tube well", "filtration"],
  aiConfidence = 88,
  duplicateOf = {
    id: "JH-2024-8902A",
    title: "Improving Waste Management in Rural Areas & Water Quality",
    district: "Khunti",
    status: "In Progress"
  },
  onProceed,
  className = ""
}) {
  const [expanded, setExpanded] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);

  if (acknowledged) return null;

  const isHighConfidence = aiConfidence >= 75;

  return (
    <div
      className={`rounded-2xl p-5 border transition-all ${
        isHighConfidence
          ? 'bg-amber-500/10 border-amber-500/40 text-on-surface'
          : 'bg-secondary-fixed/30 border-secondary-fixed text-on-surface'
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className={`p-2 rounded-xl shrink-0 ${
              isHighConfidence
                ? 'bg-amber-500 text-white'
                : 'bg-secondary text-white'
            }`}
          >
            {isHighConfidence ? (
              <AlertTriangle className="w-5 h-5" />
            ) : (
              <Sparkles className="w-5 h-5" />
            )}
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="font-headline text-sm font-bold text-on-surface">
                AI Duplicate Detection Engine
              </span>
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  isHighConfidence
                    ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/30'
                    : 'bg-secondary/20 text-secondary border border-secondary/30'
                }`}
              >
                {aiConfidence}% Match Confidence
              </span>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed">
              {aiSummary}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant"
          aria-label="Toggle details"
        >
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Extracted AI Keywords */}
      <div className="flex items-center gap-1.5 flex-wrap mt-3 pt-3 border-t border-outline-variant/20">
        <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mr-1">
          Matched Keywords:
        </span>
        {aiKeywords.map((kw, i) => (
          <span
            key={i}
            className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-surface-container border border-outline-variant/30 text-on-surface"
          >
            #{kw}
          </span>
        ))}
      </div>

      {/* Expanded Match Details */}
      {expanded && duplicateOf && (
        <div className="mt-4 p-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30 text-xs space-y-2">
          <div className="flex justify-between items-center">
            <span className="font-bold text-primary flex items-center gap-1.5">
              <GitMerge className="w-3.5 h-3.5" />
              Possible Duplicate: {duplicateOf.id}
            </span>
            <span className="text-[11px] text-on-surface-variant font-medium">
              District: {duplicateOf.district}
            </span>
          </div>

          <div className="font-semibold text-on-surface text-xs">
            {duplicateOf.title}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20">
            <Link
              to={`/challenges/${duplicateOf.id}`}
              target="_blank"
              className="text-secondary font-bold hover:underline inline-flex items-center gap-1"
            >
              <span>Inspect Challenge Record</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setAcknowledged(true);
                  if (onProceed) onProceed();
                }}
              >
                Proceed Anyway
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
