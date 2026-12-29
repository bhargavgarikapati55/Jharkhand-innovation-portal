import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePortal } from '../../context/PortalContext';
import Sidebar from '../../components/layout/Sidebar';
import StatCard from '../../components/common/StatCard';
import ChallengeCard from '../../components/challenges/ChallengeCard';
import Button from '../../components/common/Button';
import { 
  FolderGit2, Lightbulb, ThumbsUp, Bell, PlusCircle, 
  ArrowRight, ShieldCheck, MapPin, Sparkles
} from 'lucide-react';

export default function UserDashboardPage() {
  const { currentUser } = useAuth();
  const { challenges, solutions, notifications, bookmarks } = usePortal();

  // User's own challenges
  const myChallenges = challenges.filter(
    (c) => c.submittedBy === currentUser?.name || currentUser?.role === 'admin'
  );

  // User's bookmarked challenges
  const bookmarkedChallenges = challenges.filter((c) => bookmarks.includes(c.id));

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Dashboard Canvas */}
        <div className="flex-1 w-full space-y-8">
          {/* Welcome Banner */}
          <div className="emerald-gradient text-on-primary rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold mb-2">
                <ShieldCheck className="w-3.5 h-3.5 text-secondary-fixed" />
                <span>Verified Account • {currentUser?.district} District Hub</span>
              </div>
              <h1 className="font-headline text-2xl sm:text-3xl font-extrabold tracking-tight">
                Welcome back, {currentUser?.name}!
              </h1>
              <p className="text-xs sm:text-sm text-primary-fixed mt-1 opacity-90 max-w-md">
                Manage your submitted societal problems, track evaluator reviews, and collaborate with academic research labs.
              </p>
            </div>

            <div className="flex gap-3 shrink-0">
              <Link to="/submit-challenge">
                <Button variant="outline" size="sm" className="bg-white text-primary border-white hover:bg-white/90">
                  <PlusCircle className="w-4 h-4 mr-1.5" />
                  Report a Problem
                </Button>
              </Link>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard
              icon={FolderGit2}
              value={myChallenges.length}
              label="My Challenges"
              iconColor="text-primary"
            />
            <StatCard
              icon={Lightbulb}
              value={currentUser?.solutionsCount || solutions.length}
              label="Solutions"
              iconColor="text-secondary"
            />
            <StatCard
              icon={ThumbsUp}
              value={currentUser?.upvotesCount || 240}
              label="Total Upvotes"
              iconColor="text-tertiary-container"
            />
            <StatCard
              icon={Bell}
              value={notifications.filter((n) => n.unread).length}
              label="Unread Alerts"
              iconColor="text-error"
            />
          </div>

          {/* Active Challenges Tracking */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-lg font-bold text-on-surface">
                My Active Challenges ({myChallenges.length})
              </h3>
              <Link to="/my-challenges" className="text-xs font-bold text-secondary hover:underline">
                View All
              </Link>
            </div>

            {myChallenges.length === 0 ? (
              <div className="glass-card rounded-2xl p-8 text-center border border-dashed border-outline-variant/60">
                <FolderGit2 className="w-8 h-8 text-on-surface-variant mx-auto mb-2" />
                <h4 className="font-headline text-sm font-bold text-on-surface mb-1">
                  You haven't submitted any challenges yet
                </h4>
                <p className="text-xs text-on-surface-variant max-w-sm mx-auto mb-4">
                  Identify a problem in your neighborhood and let Jharkhand’s researchers build a solution.
                </p>
                <Link to="/submit-challenge">
                  <Button variant="primary" size="sm" icon={PlusCircle}>
                    Submit Your First Challenge
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myChallenges.slice(0, 2).map((c) => (
                  <ChallengeCard key={c.id} challenge={c} />
                ))}
              </div>
            )}
          </div>

          {/* Bookmarked / Saved Innovations */}
          <div className="space-y-4 pt-4 border-t border-outline-variant/30">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-lg font-bold text-on-surface">
                Saved & Bookmarked Challenges ({bookmarkedChallenges.length})
              </h3>
              <Link to="/challenges" className="text-xs font-bold text-secondary hover:underline">
                Explore More
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookmarkedChallenges.map((c) => (
                <ChallengeCard key={c.id} challenge={c} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
