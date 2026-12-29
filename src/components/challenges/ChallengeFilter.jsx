import React from 'react';
import { INNOVATION_CATEGORIES, JHARKHAND_DISTRICTS } from '../../data/districts';
import { Filter, RotateCcw } from 'lucide-react';

export default function ChallengeFilter({
  selectedCategory,
  onSelectCategory,
  selectedDistrict,
  onSelectDistrict,
  selectedStatus,
  onSelectStatus,
  selectedUrgency,
  onSelectUrgency,
  sortBy,
  onSortChange,
  onReset
}) {
  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedDistrict !== 'all' ||
    selectedStatus !== 'all' ||
    selectedUrgency !== 'all' ||
    sortBy !== 'recent';

  return (
    <div className="glass-card rounded-2xl p-6 border border-outline-variant/30 mb-8 space-y-6">
      {/* Header with Reset */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary" />
          <h3 className="font-headline text-sm font-bold text-primary uppercase tracking-wider">
            Filter & Refine Challenges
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

      {/* Category Chips Bar */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2.5">
          Innovation Sector
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onSelectCategory('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === 'all'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            All Sectors
          </button>
          {INNOVATION_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dropdown Filters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-outline-variant/20">
        {/* District Selector */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
            District / Region
          </label>
          <select
            value={selectedDistrict}
            onChange={(e) => onSelectDistrict(e.target.value)}
            className="w-full text-xs font-medium bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2.5 text-on-surface focus:outline-none focus:border-secondary"
          >
            <option value="all">All 24 Districts</option>
            {JHARKHAND_DISTRICTS.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name} ({d.region})
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
            Status
          </label>
          <select
            value={selectedStatus}
            onChange={(e) => onSelectStatus(e.target.value)}
            className="w-full text-xs font-medium bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2.5 text-on-surface focus:outline-none focus:border-secondary"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="in_progress">In Progress</option>
            <option value="solved">Solved / Scaled</option>
          </select>
        </div>

        {/* Urgency Filter */}
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
            Urgency Level
          </label>
          <select
            value={selectedUrgency}
            onChange={(e) => onSelectUrgency(e.target.value)}
            className="w-full text-xs font-medium bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2.5 text-on-surface focus:outline-none focus:border-secondary"
          >
            <option value="all">Any Urgency</option>
            <option value="high">High Urgency</option>
            <option value="medium">Medium Urgency</option>
            <option value="low">Low Urgency</option>
          </select>
        </div>

        {/* Sort By */}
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
            <option value="upvotes">Most Supported</option>
            <option value="views">Most Viewed</option>
            <option value="solutions">Most Solutions</option>
          </select>
        </div>
      </div>
    </div>
  );
}
