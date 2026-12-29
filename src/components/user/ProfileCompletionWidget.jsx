import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle2, AlertCircle, ArrowRight, UserCheck, X } from 'lucide-react';
import Button from '../common/Button';

/**
 * ProfileCompletionWidget Component
 * 
 * Displays dynamic profile completion percentage and highlights missing fields
 * required for the user's selected role.
 */
export default function ProfileCompletionWidget({ className = "" }) {
  const { profileCompletion, role } = useAuth();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || !profileCompletion) return null;

  const { percentage, missingFields, isComplete } = profileCompletion;

  // Don't show clutter if 100% complete
  if (isComplete) {
    return (
      <div className={`p-3 rounded-2xl bg-primary-container/20 border border-primary/20 text-xs text-primary flex items-center justify-between ${className}`}>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
          <span className="font-semibold">
            Profile 100% Complete • Verified {role.toUpperCase()} Status Active
          </span>
        </div>
        <Link to="/profile" className="text-secondary hover:underline font-bold text-[11px]">
          Edit Profile
        </Link>
      </div>
    );
  }

  const isLow = percentage < 50;

  return (
    <div
      className={`glass-card rounded-2xl p-4 sm:p-5 border relative overflow-hidden transition-all ${
        isLow
          ? 'bg-tertiary-fixed/30 border-tertiary-fixed-dim/50'
          : 'bg-surface-container-low border-outline-variant/40'
      } ${className}`}
    >
      <button
        onClick={() => setDismissed(true)}
        className="absolute top-3 right-3 p-1 rounded-lg text-on-surface-variant hover:bg-surface-container"
        aria-label="Dismiss completion reminder"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center font-headline font-bold text-sm shadow-sm shrink-0">
            {percentage}%
          </div>
          <div>
            <h4 className="font-headline text-sm font-bold text-on-surface">
              Complete Your {role.charAt(0).toUpperCase() + role.slice(1)} Profile
            </h4>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Complete key profile details to unlock targeted university matching, grant recommendations, and peer collaborations.
            </p>
          </div>
        </div>

        <Link to="/profile" className="shrink-0">
          <Button variant="primary" size="sm" iconRight={ArrowRight}>
            Complete Now
          </Button>
        </Link>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden mb-3 border border-outline-variant/20">
        <div
          className="bg-primary h-full transition-all duration-500 rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Missing Fields Pill List */}
      {missingFields.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="text-[11px] font-bold text-on-surface-variant flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 text-secondary" />
            Missing Details:
          </span>
          {missingFields.map((field, idx) => (
            <span
              key={idx}
              className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white border border-outline-variant/40 text-on-surface shadow-xs"
            >
              + {field}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
