import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { usePortal } from '../../context/PortalContext';
import { useAuth } from '../../context/AuthContext';
import ChallengeCard from '../../components/challenges/ChallengeCard';
import ChallengeFilter from '../../components/challenges/ChallengeFilter';
import SearchBar from '../../components/common/SearchBar';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { PlusCircle, Compass, RotateCcw, AlertCircle } from 'lucide-react';

export default function ChallengesPage() {
  const { challenges, getPublicChallenges, challengesLoading, challengesError, refreshChallenges } = usePortal();
  const { currentUser } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedDistrict, setSelectedDistrict] = useState(searchParams.get('district') || 'all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedUrgency, setSelectedUrgency] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Filter & sort logic according to public visibility rules
  const filteredChallenges = useMemo(() => {
    // 1. Apply public visibility (exclude rejected, include approved/active/solved/closed, and submitter's under_review)
    const baseList = getPublicChallenges ? getPublicChallenges(currentUser) : challenges.filter(c => c.status !== 'rejected');

    return baseList
      .filter((c) => {
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = c.title?.toLowerCase().includes(q);
          const matchDesc = c.fullDescription?.toLowerCase().includes(q) || c.shortDescription?.toLowerCase().includes(q);
          const matchDistrict = c.district?.toLowerCase().includes(q);
          const matchCat = c.categoryLabel?.toLowerCase().includes(q) || c.category?.toLowerCase().includes(q);
          const matchSubCat = c.subcategory?.toLowerCase().includes(q);
          const matchKeywords = Array.isArray(c.ai_keywords) && c.ai_keywords.some(k => k.toLowerCase().includes(q));
          if (!matchTitle && !matchDesc && !matchDistrict && !matchCat && !matchSubCat && !matchKeywords) return false;
        }

        // Category filter
        if (selectedCategory !== 'all') {
          if (c.category !== selectedCategory && c.categoryLabel?.toLowerCase() !== selectedCategory.toLowerCase()) {
            return false;
          }
        }

        // District filter
        if (selectedDistrict !== 'all') {
          if (c.district?.toLowerCase() !== selectedDistrict.toLowerCase()) {
            return false;
          }
        }

        // Status filter
        if (selectedStatus !== 'all') {
          if (c.status !== selectedStatus) {
            return false;
          }
        }

        // Priority (Urgency) filter
        if (selectedUrgency !== 'all') {
          if (c.urgency !== selectedUrgency) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'priority') {
          const rank = { high: 3, medium: 2, low: 1 };
          return (rank[b.urgency] || 1) - (rank[a.urgency] || 1);
        }
        if (sortBy === 'upvotes') return (b.upvotes || 0) - (a.upvotes || 0);
        if (sortBy === 'views') return (b.views || 0) - (a.views || 0);
        if (sortBy === 'solutions') return (b.solutionsCount || 0) - (a.solutionsCount || 0);
        // Default 'newest' (by date or ID descending)
        return String(b.id || '').localeCompare(String(a.id || ''));
      });
  }, [challenges, getPublicChallenges, currentUser, searchQuery, selectedCategory, selectedDistrict, selectedStatus, selectedUrgency, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedDistrict('all');
    setSelectedStatus('all');
    setSelectedUrgency('all');
    setSortBy('newest');
    setSearchParams({});
  };

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      {/* Page Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/50 border border-primary-fixed text-primary text-xs font-semibold mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Statewide Public Problem Discovery</span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
            Societal Challenges across Jharkhand
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1.5 leading-relaxed">
            Discover real-world civic problems logged across all 24 districts of Jharkhand. Filter by district, sector, or priority and propose high-impact technical solutions.
          </p>
        </div>

        <Link
          to="/submit-challenge"
          className="bg-primary text-on-primary text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl hover:bg-primary-container transition-all shadow-md flex items-center gap-2 shrink-0 hover:shadow-lg"
        >
          <PlusCircle className="w-4 h-4" />
          <span>
            {currentUser?.role === 'industry'
              ? 'Post Industry Problem'
              : currentUser?.role === 'government'
              ? 'Create Societal Challenge'
              : 'Report a Problem'}
          </span>
        </Link>
      </div>

      {/* Global Search Bar */}
      <div className="mb-6">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by keywords (e.g. 'waste', 'micro-irrigation', 'fluoride', 'Khunti', 'Bokaro', 'Ol Chiki')..."
        />
      </div>

      {/* Filter Component */}
      <ChallengeFilter
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        selectedDistrict={selectedDistrict}
        onSelectDistrict={setSelectedDistrict}
        selectedStatus={selectedStatus}
        onSelectStatus={setSelectedStatus}
        selectedUrgency={selectedUrgency}
        onSelectUrgency={setSelectedUrgency}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onReset={handleResetFilters}
      />

      {/* Error Alert if Supabase request failed */}
      {challengesError && (
        <div className="mb-6 p-4 rounded-2xl bg-error-container/20 border border-error/40 text-xs text-error flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{challengesError}</span>
          </div>
          <Button variant="outline" size="sm" onClick={refreshChallenges} icon={RotateCcw}>
            Retry
          </Button>
        </div>
      )}

      {/* Results Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-xs sm:text-sm font-bold text-on-surface">
          Showing <span className="text-primary font-black">{challengesLoading ? '...' : filteredChallenges.length}</span> verified challenges
        </div>
        {searchQuery && (
          <div className="text-xs text-on-surface-variant">
            Filtered by query: "<span className="font-bold text-on-surface">{searchQuery}</span>"
          </div>
        )}
      </div>

      {/* Challenge Cards Grid */}
      {challengesLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div key={idx} className="glass-card rounded-3xl p-6 border border-outline-variant/30 space-y-4 animate-pulse">
              <div className="h-44 bg-surface-container-high rounded-2xl w-full" />
              <div className="flex justify-between items-center">
                <div className="h-4 w-20 bg-surface-container-high rounded-full" />
                <div className="h-4 w-16 bg-surface-container-high rounded-full" />
              </div>
              <div className="h-6 w-3/4 bg-surface-container-high rounded-lg" />
              <div className="h-4 w-full bg-surface-container-high rounded-lg" />
              <div className="h-4 w-2/3 bg-surface-container-high rounded-lg" />
            </div>
          ))}
        </div>
      ) : filteredChallenges.length === 0 ? (
        <EmptyState
          title="No challenges match your filters"
          description="Try selecting another district or sector, or reset your search filters to view all entries."
          actionLabel="Reset All Filters"
          onAction={handleResetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChallenges.map((challenge) => (
            <ChallengeCard key={challenge.id} challenge={challenge} />
          ))}
        </div>
      )}
    </div>
  );
}
