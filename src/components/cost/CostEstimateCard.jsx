import React from 'react';
import { IndianRupee, Clock, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import Badge from '../common/Badge';

/**
 * Format a number or string as Indian Rupee (INR) currency.
 * e.g., 250000 -> ₹2,50,000
 */
export function formatINR(val) {
  if (val === undefined || val === null || val === '') return '₹0';
  if (typeof val === 'string' && val.trim().startsWith('₹')) return val;
  const num = typeof val === 'number' ? val : Number(String(val).replace(/[^0-9.]/g, ''));
  if (isNaN(num)) return typeof val === 'string' ? val : '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(num);
}

/**
 * CostEstimateCard Component
 * 
 * Reusable component for displaying implementation cost ranges, single costs,
 * duration, and confidence indicator with Indian Rupee formatting.
 */
export default function CostEstimateCard({
  minCost,
  maxCost,
  cost,
  duration = '4–6 months',
  confidence = 'High',
  title = 'Implementation Estimate',
  subtitle = 'Preliminary budget appraisal based on state incubation norms',
  variant = 'default', // 'default', 'compact', 'highlight'
  className = ''
}) {
  // Determine cost display string
  const hasRange = minCost !== undefined && maxCost !== undefined && minCost !== null && maxCost !== null;
  const costDisplay = hasRange
    ? `${formatINR(minCost)} – ${formatINR(maxCost)}`
    : cost ? formatINR(cost) : '₹2,00,000 – ₹5,00,000';

  const confidenceVariants = {
    High: 'success',
    Moderate: 'warning',
    Medium: 'warning',
    Estimate: 'default'
  };

  if (variant === 'compact') {
    return (
      <div className={`p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs flex flex-wrap items-center justify-between gap-3 ${className}`}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
            ₹
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold">Estimated Cost</div>
            <div className="font-headline font-bold text-on-surface">{costDisplay}</div>
          </div>
        </div>

        {duration && (
          <div className="flex items-center gap-1.5 text-on-surface-variant">
            <Clock className="w-3.5 h-3.5 text-secondary" />
            <span className="font-medium">{duration}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`glass-card rounded-2xl p-5 sm:p-6 border border-outline-variant/30 relative overflow-hidden ${className}`}>
      {/* Decorative subtle gradient edge */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-secondary uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{title}</span>
          </div>
          {subtitle && (
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {confidence && (
          <Badge variant={confidenceVariants[confidence] || 'primary'} size="sm">
            <ShieldCheck className="w-3 h-3 mr-1" />
            {confidence} Confidence
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-outline-variant/20">
        {/* Cost Metric */}
        <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/20">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant mb-1">
            <IndianRupee className="w-4 h-4 text-primary" />
            <span>Estimated Cost Range</span>
          </div>
          <div className="font-headline text-lg sm:text-xl font-extrabold text-primary">
            {costDisplay}
          </div>
          <div className="text-[11px] text-on-surface-variant/80 mt-0.5">
            Eligible for state R&D grants
          </div>
        </div>

        {/* Duration Metric */}
        <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/20">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant mb-1">
            <Clock className="w-4 h-4 text-secondary" />
            <span>Estimated Duration</span>
          </div>
          <div className="font-headline text-lg sm:text-xl font-extrabold text-on-surface">
            {duration}
          </div>
          <div className="text-[11px] text-on-surface-variant/80 mt-0.5">
            Bench prototype to field pilot
          </div>
        </div>
      </div>
    </div>
  );
}
