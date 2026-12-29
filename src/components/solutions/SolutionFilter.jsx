import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';

export default function SolutionFilter({
  selectedStatus,
  onSelectStatus,
  selectedTRL,
  onSelectTRL,
  sortBy,
  onSortChange,
  onReset
}) {
  const hasActiveFilters = selectedStatus !== 'all' || selectedTRL !== 'all' || sortBy !== 'recent';

  return (
    <div className="glass-card rounded-2xl p-6 border border-outline-variant/30 mb-8 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-secondary" />
          <h3 className="font-headline text-sm font-bold text-primary uppercase tracking-wider">
            Filter Solutions & Proposals
          </h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 text-xs text-secondary hover:underline font-semibold"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Status Filter */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
            Maturity / Review Status
          </label>
          <select
            value={selectedStatus}
            onChange={(e) => onSelectStatus(e.target.value)}
            className="w-full text-xs font-medium bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2.5 text-on-surface focus:outline-none focus:border-secondary"
          >
            <option value="all">All Statuses</option>
            <option value="pilot_approved">Pilot Approved</option>
            <option value="shortlisted">Shortlisted for Grant</option>
            <option value="deployed">Deployed & Scaled</option>
            <option value="under_review">Under Evaluation</option>
          </select>
        </div>

        {/* Readiness TRL Filter */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
            Technology Readiness (TRL)
          </label>
          <select
            value={selectedTRL}
            onChange={(e) => onSelectTRL(e.target.value)}
            className="w-full text-xs font-medium bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2.5 text-on-surface focus:outline-none focus:border-secondary"
          >
            <option value="all">All Readiness Levels</option>
            <option value="TRL 4">TRL 4 - Lab Validated</option>
            <option value="TRL 5">TRL 5 - Component Validated</option>
            <option value="TRL 6">TRL 6 - Prototype Deployed</option>
            <option value="TRL 7">TRL 7 - Field Demonstrated</option>
            <option value="TRL 8">TRL 8 - Qualified System</option>
          </select>
        </div>

        {/* Sorting */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full text-xs font-medium bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2.5 text-on-surface focus:outline-none focus:border-secondary"
          >
            <option value="recent">Most Recent First</option>
            <option value="upvotes">Most Endorsed</option>
          </select>
        </div>
      </div>
    </div>
  );
}
