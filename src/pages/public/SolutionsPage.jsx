import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { usePortal } from '../../context/PortalContext';
import SolutionCard from '../../components/solutions/SolutionCard';
import SolutionFilter from '../../components/solutions/SolutionFilter';
import SearchBar from '../../components/common/SearchBar';
import EmptyState from '../../components/common/EmptyState';
import { PlusCircle, Lightbulb } from 'lucide-react';

export default function SolutionsPage() {
  const { solutions } = usePortal();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedTRL, setSelectedTRL] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const filteredSolutions = useMemo(() => {
    return solutions
      .filter((s) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = s.title.toLowerCase().includes(q);
          const matchInst = s.institution.toLowerCase().includes(q);
          const matchChallenge = s.challengeTitle?.toLowerCase().includes(q);
          const matchSummary = s.summary?.toLowerCase().includes(q);
          if (!matchTitle && !matchInst && !matchChallenge && !matchSummary) return false;
        }

        if (selectedStatus !== 'all' && s.status !== selectedStatus) {
          return false;
        }

        if (selectedTRL !== 'all' && !s.trl?.includes(selectedTRL)) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'upvotes') return b.upvotes - a.upvotes;
        return 0;
      });
  }, [solutions, searchQuery, selectedStatus, selectedTRL, sortBy]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedStatus('all');
    setSelectedTRL('all');
    setSortBy('recent');
  };

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed/50 border border-secondary-fixed text-secondary text-xs font-semibold mb-2">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>State Innovation Repository</span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
            Innovations & Solutions Catalog
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1.5 leading-relaxed">
            Discover peer-reviewed prototypes, field pilots, and scalable inventions developed by Jharkhand’s premier colleges, research scholars, and grassroots tinkerers.
          </p>
        </div>

        <Link
          to="/submit-solution"
          className="bg-secondary text-on-secondary text-xs sm:text-sm font-semibold px-6 py-3 rounded-xl hover:bg-secondary/90 transition-all shadow-md flex items-center gap-2 shrink-0 hover:shadow-lg"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Propose Innovation</span>
        </Link>
      </div>

      {/* Search Input */}
      <div className="mb-6">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by solution name, university (e.g. 'BIT Mesra', 'IIT Dhanbad'), or keywords..."
        />
      </div>

      {/* Filter Component */}
      <SolutionFilter
        selectedStatus={selectedStatus}
        onSelectStatus={setSelectedStatus}
        selectedTRL={selectedTRL}
        onSelectTRL={setSelectedTRL}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onReset={handleReset}
      />

      {/* Count Indicator */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-xs sm:text-sm font-bold text-on-surface">
          Showing <span className="text-secondary">{filteredSolutions.length}</span> innovation proposals
        </div>
      </div>

      {/* Grid */}
      {filteredSolutions.length === 0 ? (
        <EmptyState
          title="No solutions match your filters"
          description="Try broadening your status or technology readiness level criteria."
          actionLabel="Reset All Filters"
          onAction={handleReset}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSolutions.map((sol) => (
            <SolutionCard key={sol.id} solution={sol} />
          ))}
        </div>
      )}
    </div>
  );
}
