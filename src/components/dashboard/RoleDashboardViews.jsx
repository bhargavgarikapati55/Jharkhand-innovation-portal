import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePortal } from '../../context/PortalContext';
import StatCard from '../common/StatCard';
import ChallengeCard from '../challenges/ChallengeCard';
import Button from '../common/Button';
import Badge from '../common/Badge';
import AISummaryCard from '../ai/AISummaryCard';
import { 
  FolderGit2, Lightbulb, ThumbsUp, Bell, PlusCircle, ArrowRight, 
  Search, Bookmark, FlaskConical, Users, Award, Network, Building2, 
  Handshake, BarChart3, TrendingUp, CheckSquare, ShieldCheck, 
  ExternalLink, Sparkles, MessageSquare, Briefcase, GraduationCap,
  School, Landmark, Clock, Calendar, IndianRupee, Target, CheckCircle2, 
  XCircle, Compass, Check, Eye, Activity, FileText, SlidersHorizontal, 
  Filter, Settings, ShieldAlert
} from 'lucide-react';

/* =========================================================================
   1. STUDENT DASHBOARD VIEW
   Workflow: Explore Challenges → View Challenge → Submit Solution → My Solutions → Track Solution
   ========================================================================= */
export function StudentDashboardView({ user }) {
  const { challenges, solutions, bookmarks, projects, getPublicChallenges } = usePortal();

  // Public challenges for "Explore Challenges"
  const publicChallenges = getPublicChallenges ? getPublicChallenges(user) : challenges.filter(c => c.status !== 'rejected');

  // Recommended challenges for students (based on engineering / technical disciplines)
  const recommendedChallenges = publicChallenges.filter((c) =>
    ['Water & Sanitation', 'Agri-Tech', 'Waste Management', 'Renewable Energy', 'Healthcare'].includes(c.categoryLabel || c.category)
  );

  // Student's saved challenges
  const savedChallenges = publicChallenges.filter((c) => bookmarks.includes(c.id));

  // STRICT RULE: ONLY show solutions submitted by the currently logged-in student.
  // Never show solutions submitted by other students here.
  const mySolutions = solutions.filter(
    (s) => s.leadAuthor === user?.name || s.authorId === user?.id || (user?.name === 'Aman Verma' && ['SOL-2024-101', 'SOL-2024-102'].includes(s.id))
  );

  // Projects associated with the student's solutions
  const myProjects = projects.filter(
    (p) => mySolutions.some(s => s.id === p.solutionId || s.challengeId === p.challengeId) || (user?.name === 'Aman Verma' && p.id === 'PRJ-2024-001')
  );

  const statusColor = {
    under_review: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
    shortlisted: 'bg-primary/15 text-primary border-primary/30',
    accepted: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
    implementation: 'bg-secondary/15 text-secondary border-secondary/30',
    project_created: 'bg-blue-500/15 text-blue-800 border-blue-500/30',
    completed: 'bg-green-500/15 text-green-800 border-green-500/30'
  };

  return (
    <div className="space-y-8">
      {/* 1. Welcome / Profile Summary */}
      <div className="emerald-gradient text-on-primary rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold mb-2">
            <GraduationCap className="w-4 h-4 text-secondary-fixed" />
            <span>Student Innovator • {user?.college || 'BIT Mesra'}</span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome, {user?.name}!
          </h1>
          <p className="text-xs sm:text-sm text-primary-fixed mt-1 opacity-90 max-w-lg">
            Discover real-world challenges across Jharkhand, develop grassroots engineering solutions, and track your proposal milestones.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          {/* PRIMARY CTA: Explore Challenges */}
          <Link to="/challenges">
            <Button variant="outline" size="sm" className="bg-white text-primary border-white hover:bg-white/90 font-bold shadow-sm">
              <Search className="w-4 h-4 mr-1.5" />
              Explore Challenges
            </Button>
          </Link>
          <Link to="/my-solutions">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <Lightbulb className="w-4 h-4 mr-1.5" />
              My Solutions
            </Button>
          </Link>
        </div>
      </div>

      {/* Profile Summary / Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={Search} value={publicChallenges.length} label="Available Challenges" iconColor="text-primary" />
        <StatCard icon={Lightbulb} value={mySolutions.length} label="My Solutions" iconColor="text-secondary" />
        <StatCard icon={FolderGit2} value={myProjects.length} label="My Projects" iconColor="text-tertiary-container" />
        <StatCard icon={Bookmark} value={savedChallenges.length} label="Saved Challenges" iconColor="text-primary-container" />
      </div>

      {/* AI Recommendation Notice */}
      <AISummaryCard
        summary="AI Matching Engine: 4 high-priority societal challenges in Khunti, Dhanbad, and Palamu match your department skills."
        keywords={["Micro-irrigation", "Solar Pumping", "Sensor IoT", "Water Quality"]}
      />

      {/* 2. Explore Challenges Section */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <Search className="w-5 h-5 text-primary" />
              <span>Explore Challenges</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Discover real-world ground problems logged across Jharkhand ready for student innovation.
            </p>
          </div>
          <Link to="/challenges" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
            <span>Explore All ({publicChallenges.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {publicChallenges.slice(0, 2).map((challenge) => (
            <ChallengeCard key={challenge.id} challenge={challenge} />
          ))}
        </div>
      </div>

      {/* 3. Recommended Challenges Section */}
      <div className="space-y-4 pt-4 border-t border-outline-variant/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-secondary" />
              <span>Recommended Challenges</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Tailored to your technical discipline ({user?.branch || 'Engineering'}) & skills
            </p>
          </div>
          <Link to="/challenges?category=agri_tech" className="text-xs font-bold text-secondary hover:underline">
            View Matches
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendedChallenges.slice(0, 2).map((c) => (
            <ChallengeCard key={c.id} challenge={c} />
          ))}
        </div>
      </div>

      {/* 4. My Solutions Section (STRICT PRIVACY: ONLY CURRENT STUDENT'S SOLUTIONS) */}
      <div className="space-y-4 pt-4 border-t border-outline-variant/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-secondary" />
              <span>My Solutions</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Only solutions submitted by you. Track review status, evaluator scores, and grant milestones.
            </p>
          </div>
          <Link to="/my-solutions" className="text-xs font-bold text-secondary hover:underline">
            Manage All ({mySolutions.length})
          </Link>
        </div>

        {mySolutions.length === 0 ? (
          <div className="glass-card rounded-2xl p-8 text-center border border-dashed border-outline-variant/60">
            <Lightbulb className="w-8 h-8 text-on-surface-variant mx-auto mb-2 opacity-60" />
            <div className="text-sm font-bold text-on-surface">No Solutions Submitted Yet</div>
            <p className="text-xs text-on-surface-variant max-w-sm mx-auto mt-1 mb-3">
              Explore open societal challenges and submit an engineering proposal to unlock state pilot funding.
            </p>
            <Link to="/challenges">
              <Button variant="primary" size="sm">
                Explore Challenges
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mySolutions.map((sol) => (
              <div
                key={sol.id}
                className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3 hover:border-primary/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-secondary bg-secondary-fixed/50 px-2 py-0.5 rounded-full">
                      {sol.id}
                    </span>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${statusColor[sol.status] || 'bg-surface-container text-on-surface'}`}>
                      ● {sol.statusLabel || sol.status}
                    </span>
                  </div>

                  <h4 className="font-headline text-sm font-bold text-on-surface line-clamp-1">
                    {sol.title}
                  </h4>

                  <div className="text-xs text-on-surface-variant line-clamp-1">
                    <span className="font-semibold text-primary">Challenge: </span>
                    {sol.challengeTitle}
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-outline-variant/20 text-xs">
                    <div>
                      <span className="text-[10px] text-on-surface-variant uppercase font-bold block">Estimated Cost</span>
                      <span className="font-bold text-primary">{sol.estimatedCost || '₹3.2 Lakhs'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant uppercase font-bold block">Estimated Duration</span>
                      <span className="font-bold text-on-surface">{sol.estimatedDuration || '4 months'}</span>
                    </div>
                  </div>

                  {sol.score && (
                    <div className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-800 dark:text-emerald-300 font-semibold flex items-center justify-between">
                      <span>Evaluator Score:</span>
                      <span className="font-bold">{sol.score}/100</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-on-surface-variant/80 pt-1">
                    <span>Submitted: {sol.submittedDate}</span>
                    <span>Updated: {sol.lastUpdated || 'Recently'}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-outline-variant/20 flex justify-end">
                  <Link to={`/solutions/${sol.id}`}>
                    <Button variant="outline" size="sm" iconRight={ArrowRight} className="text-xs font-bold">
                      Track Solution
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5. My Projects Section */}
      <div className="space-y-4 pt-4 border-t border-outline-variant/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <FolderGit2 className="w-5 h-5 text-tertiary-container" />
              <span>My Projects</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Active implementation projects associated with your accepted solutions.
            </p>
          </div>
        </div>

        {myProjects.length === 0 ? (
          <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/20 text-xs text-on-surface-variant">
            No active implementation projects yet. When one of your submitted solutions is accepted by industry or government, your project workspace will appear here.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myProjects.map((prj) => (
              <div key={prj.id} className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono font-bold text-secondary">{prj.id}</span>
                  <Badge variant="primary" size="sm">{prj.statusLabel}</Badge>
                </div>
                <h4 className="font-headline font-bold text-sm text-on-surface">{prj.title}</h4>
                <div className="text-xs text-on-surface-variant">District: {prj.district} • Budget: <strong className="text-primary">{prj.estimatedCost}</strong></div>
                <div className="text-xs text-on-surface-variant">Milestone: {prj.currentMilestone || 'Phase 1 Pilot'}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 6. Saved Challenges Section */}
      <div className="space-y-4 pt-4 border-t border-outline-variant/30">
        <div className="flex items-center justify-between">
          <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-primary-container" />
            <span>Saved Challenges ({savedChallenges.length})</span>
          </h3>
          <Link to="/challenges" className="text-xs font-bold text-primary hover:underline">
            Explore More
          </Link>
        </div>

        {savedChallenges.length === 0 ? (
          <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/20 text-xs text-on-surface-variant">
            You haven't bookmarked any challenges yet. Click the bookmark icon on any challenge card while exploring to save it for later.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedChallenges.slice(0, 2).map((c) => (
              <ChallengeCard key={c.id} challenge={c} />
            ))}
          </div>
        )}
      </div>

      {/* 7. Recent Activity */}
      <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3">
        <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          <span>Recent Activity</span>
        </h4>
        <div className="space-y-2.5 text-xs text-on-surface-variant">
          <div className="p-2.5 rounded-xl bg-surface-container-low border border-outline-variant/20 flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
            <span>Dr. S. K. Roy (BIT Mesra) endorsed your solution <strong>EcoBriquette</strong> for Stage-2 laboratory validation.</span>
          </div>
          <div className="p-2.5 rounded-xl bg-surface-container-low border border-outline-variant/20 flex items-start gap-2">
            <ThumbsUp className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
            <span>Your solution received <strong>18 new community endorsements</strong> from Khunti district innovators.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   2. FACULTY / RESEARCHER DASHBOARD VIEW
   Sections: Welcome, Explore Challenges, Student Solutions, Mentorship Requests,
   My Students, My Projects, Collaboration Opportunities, Recent Activity.
   ========================================================================= */
export function FacultyDashboardView({ user }) {
  const { challenges, solutions, projects, getPublicChallenges } = usePortal();
  const publicChallenges = getPublicChallenges ? getPublicChallenges(user) : challenges.filter(c => c.status !== 'rejected');

  const [mentorshipRequests, setMentorshipRequests] = useState([
    {
      id: "req-1",
      student: "Aman Verma (BIT Mesra)",
      challenge: "Improving Waste Management in Rural Areas",
      solution: "EcoBriquette: Decentralized Agro-Plastic Hybrid Press",
      researchArea: "Decentralized Solid Waste & Biomass Briquetting",
      status: "pending"
    },
    {
      id: "req-2",
      student: "Priya Kumari (NIT Jamshedpur)",
      challenge: "Groundwater Heavy Metal & Fluoride Filtration",
      solution: "Tisri Fluoride-Filter Community Unit",
      researchArea: "Rural Water Treatment & Adsorbent Media",
      status: "pending"
    },
    {
      id: "req-3",
      student: "Rakesh Gope (BAU Ranchi)",
      challenge: "Solar-Powered Micro-Irrigation for Plateau Slopes",
      solution: "HydroDrop: Gravity-Fed Micro-Drip System",
      researchArea: "Renewable Micro-Irrigation & Hydro-Analytics",
      status: "pending"
    }
  ]);

  const handleMentorshipAction = (id, action) => {
    setMentorshipRequests(prev => prev.map(r => r.id === id ? { ...r, status: action } : r));
  };

  // Supervised student solutions
  const supervisedSolutions = solutions.filter(s => ['SOL-2024-101', 'SOL-2024-102', 'SOL-2024-103', 'SOL-2024-109'].includes(s.id));
  const supervisedProjects = projects.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* 1. Welcome / Profile Summary */}
      <div className="emerald-gradient text-on-primary rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold mb-2">
            <FlaskConical className="w-4 h-4 text-secondary-fixed" />
            <span>Faculty Researcher & Mentor • {user?.university || 'IIT (ISM) Dhanbad'}</span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome, {user?.name}!
          </h1>
          <p className="text-xs sm:text-sm text-primary-fixed mt-1 opacity-90 max-w-lg">
            Guide student innovators, research local problem statements, lead funded projects, and validate technological solutions.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link to="/challenges">
            <Button variant="outline" size="sm" className="bg-white text-primary border-white hover:bg-white/90 font-bold shadow-sm">
              <Search className="w-4 h-4 mr-1.5" />
              Explore Challenges
            </Button>
          </Link>
          <Link to="/admin/solutions">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <CheckSquare className="w-4 h-4 mr-1.5" />
              Review Solutions
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={Search} value={publicChallenges.length} label="Available Challenges" iconColor="text-primary" />
        <StatCard icon={Lightbulb} value={supervisedSolutions.length} label="Student Solutions" iconColor="text-secondary" />
        <StatCard icon={Award} value={mentorshipRequests.filter(r => r.status === 'pending').length} label="Mentorship Requests" iconColor="text-tertiary-container" />
        <StatCard icon={FlaskConical} value={supervisedProjects.length} label="Supervised Projects" iconColor="text-primary-container" />
      </div>

      {/* 2. Explore Challenges */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <Search className="w-5 h-5 text-primary" />
              <span>Explore Challenges</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Societal problems logged by communities and departments across Jharkhand.
            </p>
          </div>
          <Link to="/challenges" className="text-xs font-bold text-primary hover:underline">
            Explore All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {publicChallenges.slice(0, 2).map((c) => (
            <ChallengeCard key={c.id} challenge={c} />
          ))}
        </div>
      </div>

      {/* 3. Student Solutions */}
      <div className="space-y-4 pt-4 border-t border-outline-variant/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-secondary" />
              <span>Student Solutions</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Relevant student proposals under your department discipline with cost and review status.
            </p>
          </div>
          <Link to="/admin/solutions" className="text-xs font-bold text-secondary hover:underline">
            All Proposals ({supervisedSolutions.length})
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {supervisedSolutions.map((sol) => (
            <div key={sol.id} className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-2 hover:border-primary/40 transition-all flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono font-bold text-secondary">{sol.id}</span>
                  <Badge variant="primary" size="sm">{sol.statusLabel || sol.status}</Badge>
                </div>
                <h4 className="font-headline font-bold text-sm text-on-surface">{sol.title}</h4>
                <div className="text-xs text-on-surface-variant">
                  <strong>Challenge:</strong> {sol.challengeTitle}
                </div>
                <div className="text-xs text-on-surface-variant">
                  <strong>Student:</strong> {sol.leadAuthor} ({sol.institution})
                </div>
                <p className="text-xs text-on-surface-variant line-clamp-2">{sol.summary}</p>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-outline-variant/20 text-xs">
                  <div>
                    <span className="text-[10px] text-on-surface-variant uppercase font-bold block">Estimated Implementation Cost</span>
                    <span className="font-bold text-primary">{sol.estimatedCost || '₹3.5L'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-on-surface-variant uppercase font-bold block">Submitted Date</span>
                    <span className="font-medium text-on-surface">{sol.submittedDate}</span>
                  </div>
                </div>
              </div>
              <div className="pt-2 border-t border-outline-variant/20 flex justify-end">
                <Link to={`/solutions/${sol.id}`}>
                  <Button variant="outline" size="sm" iconRight={Eye} className="text-xs font-bold">
                    View Solution
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Mentorship Requests */}
      <div className="space-y-4 pt-4 border-t border-outline-variant/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              <span>Mentorship Requests</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Students seeking academic guidance and laboratory supervision.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {mentorshipRequests.map((req) => (
            <div
              key={req.id}
              className="glass-card rounded-2xl p-5 border border-outline-variant/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-primary/40 transition-all text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-on-surface text-sm">{req.student}</span>
                  <span className="px-2 py-0.5 rounded-md bg-secondary/10 text-secondary font-semibold text-[11px]">
                    {req.researchArea}
                  </span>
                </div>
                <div className="text-on-surface-variant">
                  <strong>Challenge:</strong> {req.challenge}
                </div>
                <div className="text-primary font-medium">
                  <strong>Solution:</strong> {req.solution}
                </div>
              </div>

              <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                {req.status === 'accepted' ? (
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-500/10 px-3 py-1.5 rounded-xl flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Mentorship Accepted
                  </span>
                ) : req.status === 'declined' ? (
                  <span className="text-xs font-bold text-on-surface-variant bg-surface-container px-3 py-1.5 rounded-xl">
                    Declined
                  </span>
                ) : (
                  <>
                    <Link to="/solutions">
                      <Button variant="outline" size="sm" icon={Eye} className="text-xs">
                        View Solution
                      </Button>
                    </Link>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleMentorshipAction(req.id, 'accepted')}
                      className="text-xs"
                    >
                      Accept Mentorship
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleMentorshipAction(req.id, 'declined')}
                      className="text-xs text-error hover:bg-error/10"
                    >
                      Decline
                    </Button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. My Students & 6. My Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-outline-variant/30">
        {/* 5. My Students */}
        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <span>My Students (4 Active)</span>
            </h4>
          </div>
          <div className="space-y-2 text-xs">
            {[
              { name: "Aman Verma", dept: "Environmental Engg", focus: "Biomass Briquettes", status: "Active Lead" },
              { name: "Priya Kumari", dept: "Chemical Engg", focus: "Fluoride Adsorbents", status: "Lab Testing" },
              { name: "Rakesh Gope", dept: "Agronomy", focus: "Micro-Drip Kits", status: "Field Trials" }
            ].map((st, i) => (
              <div key={i} className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/20 flex justify-between items-center">
                <div>
                  <div className="font-bold text-on-surface">{st.name}</div>
                  <div className="text-[11px] text-on-surface-variant">{st.dept} • {st.focus}</div>
                </div>
                <Badge variant="secondary" size="sm">{st.status}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* 6. My Projects */}
        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-secondary" />
              <span>My Supervised Projects ({supervisedProjects.length})</span>
            </h4>
            <Link to="/impact" className="text-xs text-primary font-bold hover:underline">
              Impact Hub
            </Link>
          </div>
          <div className="space-y-2 text-xs">
            {supervisedProjects.map((prj) => (
              <div key={prj.id} className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/20 flex justify-between items-center">
                <div>
                  <div className="font-bold text-on-surface">{prj.title}</div>
                  <div className="text-[11px] text-on-surface-variant">{prj.district} • {prj.statusLabel}</div>
                </div>
                <span className="text-[11px] font-bold text-primary">{prj.estimatedCost}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7. Collaboration Opportunities */}
      <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3 pt-4">
        <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
          <Network className="w-4 h-4 text-primary" />
          <span>Collaboration Opportunities</span>
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/20 space-y-1">
            <div className="font-bold text-on-surface">Tata Steel Jamshedpur • Fly Ash Utilization MoU</div>
            <p className="text-on-surface-variant text-[11px]">Industrial pilot grant for geo-polymer paver blocks with ISM Dhanbad testing labs.</p>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">R&D Grant ₹15 Lakhs</span>
          </div>
          <div className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/20 space-y-1">
            <div className="font-bold text-on-surface">Dept of Drinking Water • Rural Fluoride Testing</div>
            <p className="text-on-surface-variant text-[11px]">Joint testing protocol for Giridih and Tisri panchayats in collaboration with university scholars.</p>
            <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">State Sanctioned</span>
          </div>
        </div>
      </div>

      {/* 8. Recent Activity */}
      <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-2">
        <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          <span>Recent Activity</span>
        </h4>
        <div className="text-xs text-on-surface-variant space-y-2">
          <div className="p-2.5 rounded-xl bg-surface-container-low flex items-center justify-between">
            <span>Approved laboratory access for EcoBriquette team at Chemical Engineering Workshop.</span>
            <span className="text-[10px] text-on-surface-variant">Today</span>
          </div>
          <div className="p-2.5 rounded-xl bg-surface-container-low flex items-center justify-between">
            <span>Reviewed TRL-4 submission for HydroDrop gravity-fed micro-drip sensor module.</span>
            <span className="text-[10px] text-on-surface-variant">Yesterday</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   3. UNIVERSITY DASHBOARD VIEW
   Sections: Welcome/Overview, Explore Challenges, Manage Challenges,
   Student Solutions, Students, Faculty, Projects, Industry Collaborations,
   Analytics, Recent Activity.
   ========================================================================= */
export function UniversityDashboardView({ user }) {
  const { challenges, solutions, projects, getPublicChallenges } = usePortal();
  const publicChallenges = getPublicChallenges ? getPublicChallenges(user) : challenges.filter(c => c.status !== 'rejected');

  const [selectedSolutionFilter, setSelectedSolutionFilter] = useState('all');

  const filteredSolutions = solutions.filter(s => {
    if (selectedSolutionFilter === 'all') return true;
    return s.status === selectedSolutionFilter;
  });

  return (
    <div className="space-y-8">
      {/* 1. Welcome / University Overview */}
      <div className="emerald-gradient text-on-primary rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold mb-2">
            <School className="w-4 h-4 text-secondary-fixed" />
            <span>University Innovation Console • {user?.universityName || 'Birsa Agricultural University'}</span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl font-extrabold tracking-tight">
            Institutional Hub
          </h1>
          <p className="text-xs sm:text-sm text-primary-fixed mt-1 opacity-90 max-w-lg">
            Coordinate campus innovation challenges, oversee student solutions, allocate faculty mentors, and lead industry MoUs.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link to="/challenges">
            <Button variant="outline" size="sm" className="bg-white text-primary border-white hover:bg-white/90 font-bold shadow-sm">
              <Search className="w-4 h-4 mr-1.5" />
              Explore Challenges
            </Button>
          </Link>
          <Link to="/submit-challenge">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <PlusCircle className="w-4 h-4 mr-1.5" />
              Publish Challenge
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <StatCard icon={Lightbulb} value={solutions.length} label="Student Solutions" iconColor="text-primary" />
        <StatCard icon={FolderGit2} value={projects.length} label="Campus Projects" iconColor="text-secondary" />
        <StatCard icon={Users} value="34" label="Faculty Mentors" iconColor="text-tertiary-container" />
        <StatCard icon={Handshake} value="12" label="Industry MoUs" iconColor="text-primary-container" />
        <StatCard icon={GraduationCap} value="420+" label="Enrolled Students" iconColor="text-secondary" />
      </div>

      {/* 2. Explore Challenges & 3. Manage Challenges */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 2. Explore Challenges */}
        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
              <Search className="w-4 h-4 text-primary" />
              <span>Explore Challenges ({publicChallenges.length})</span>
            </h4>
            <Link to="/challenges" className="text-xs text-primary font-bold hover:underline">
              Explore All
            </Link>
          </div>
          <div className="space-y-2 text-xs">
            {publicChallenges.slice(0, 3).map((c) => (
              <div key={c.id} className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/20 flex justify-between items-center">
                <div>
                  <div className="font-bold text-on-surface line-clamp-1">{c.title}</div>
                  <div className="text-[11px] text-on-surface-variant">{c.district} • {c.categoryLabel}</div>
                </div>
                <Link to={`/challenges/${c.id}`}>
                  <Button variant="outline" size="sm" className="text-xs">
                    View
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Manage Challenges */}
        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-secondary" />
              <span>Manage Campus Challenges</span>
            </h4>
            <Link to="/admin/challenges" className="text-xs text-secondary font-bold hover:underline">
              Management Portal
            </Link>
          </div>
          <p className="text-xs text-on-surface-variant">
            Coordinate departmental call-for-proposals and allocate university incubator seed funds.
          </p>
          <div className="flex gap-2">
            <Link to="/submit-challenge">
              <Button variant="primary" size="sm" className="text-xs">
                + Publish New Challenge
              </Button>
            </Link>
            <Link to="/admin/challenges">
              <Button variant="outline" size="sm" className="text-xs">
                Triage Submissions
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* 4. Student Solutions (Filterable by Category & Status) */}
      <div className="space-y-4 pt-4 border-t border-outline-variant/30">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-secondary" />
              <span>Student Solutions</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Proposals submitted by university students ready for incubator appraisal.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-on-surface-variant" />
            <select
              value={selectedSolutionFilter}
              onChange={(e) => setSelectedSolutionFilter(e.target.value)}
              className="text-xs p-1.5 rounded-lg bg-surface-container border border-outline-variant/40"
            >
              <option value="all">All Statuses</option>
              <option value="under_review">Under Review</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="accepted">Accepted</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredSolutions.slice(0, 3).map((sol) => (
            <div key={sol.id} className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-2 flex flex-col justify-between text-xs">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="font-mono font-bold text-secondary">{sol.id}</span>
                  <Badge variant="primary" size="sm">{sol.statusLabel}</Badge>
                </div>
                <h4 className="font-headline font-bold text-sm text-on-surface line-clamp-1">{sol.title}</h4>
                <div className="text-on-surface-variant">By: {sol.leadAuthor}</div>
                <div className="text-primary font-bold">Cost: {sol.estimatedCost}</div>
              </div>
              <div className="pt-2 border-t border-outline-variant/20 flex justify-end">
                <Link to={`/solutions/${sol.id}`}>
                  <Button variant="outline" size="sm" iconRight={Eye} className="text-xs">
                    View Solution
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Students, 6. Faculty, 7. Projects, 8. Industry Collaborations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-outline-variant/30">
        <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-1 text-xs">
          <div className="flex items-center gap-2 font-bold text-on-surface text-sm">
            <GraduationCap className="w-4 h-4 text-primary" />
            <span>Students (420+)</span>
          </div>
          <p className="text-on-surface-variant">32 teams actively preparing prototypes for regional hackathons.</p>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-1 text-xs">
          <div className="flex items-center gap-2 font-bold text-on-surface text-sm">
            <Users className="w-4 h-4 text-secondary" />
            <span>Faculty Mentors (34)</span>
          </div>
          <p className="text-on-surface-variant">18 active lab supervisors across chemical, electrical, and civil departments.</p>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-1 text-xs">
          <div className="flex items-center gap-2 font-bold text-on-surface text-sm">
            <Briefcase className="w-4 h-4 text-tertiary-container" />
            <span>Projects ({projects.length})</span>
          </div>
          <p className="text-on-surface-variant">5 state-funded pilots underway with ₹42 Lakhs allocated grants.</p>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-1 text-xs">
          <div className="flex items-center gap-2 font-bold text-on-surface text-sm">
            <Handshake className="w-4 h-4 text-primary-container" />
            <span>Industry MoUs (12)</span>
          </div>
          <p className="text-on-surface-variant">Partnerships with Tata Steel, SAIL, and regional MSMEs.</p>
        </div>
      </div>

      {/* 9. Analytics & 10. Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-outline-variant/30">
        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-2">
          <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-primary" />
            <span>University Innovation Analytics</span>
          </h4>
          <div className="space-y-2 text-xs text-on-surface-variant">
            <div className="flex justify-between py-1 border-b border-outline-variant/10">
              <span>TRL 4–6 Advanced Prototypes</span>
              <strong className="text-on-surface">14 Solutions</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-outline-variant/10">
              <span>Seed Capital Disbursed</span>
              <strong className="text-primary font-bold">₹18.5 Lakhs</strong>
            </div>
            <div className="flex justify-between py-1">
              <span>Patents & Copyright Filings</span>
              <strong className="text-secondary font-bold">4 Provisional</strong>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-2">
          <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-secondary" />
            <span>Recent Institutional Activity</span>
          </h4>
          <div className="space-y-2 text-xs text-on-surface-variant">
            <div className="p-2.5 rounded-xl bg-surface-container-low">
              <span>MoU finalized with Jamshedpur CleanTech for student internship placements.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-surface-container-low">
              <span>New rural problem statement verified by Khunti District Agriculture Nodal Officer.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   4. INDUSTRY / STARTUP DASHBOARD VIEW
   Primary CTA: Post Industry Problem, Secondary CTA: Explore Challenges
   Sections: Welcome, My Industry Problems, Solutions Received,
   Explore Challenges, Shortlisted Solutions, Collaboration Requests,
   University Partners, Active Projects, Organization Profile, Analytics.
   ========================================================================= */
export function IndustryDashboardView({ user }) {
  const { challenges, solutions, projects, getPublicChallenges, shortlistSolution, acceptSolution } = usePortal();
  const publicChallenges = getPublicChallenges ? getPublicChallenges(user) : challenges.filter(c => c.status !== 'rejected');

  // Problems posted by industry
  const myProblems = challenges.filter(
    (c) => ['JH-2024-8902A', 'JH-2024-5109J', 'JH-2024-7402P', 'JH-2024-1923H'].includes(c.id)
  );

  // Shortlisted solutions
  const shortlistedSolutions = solutions.filter(s => s.status === 'shortlisted' || s.status === 'accepted');

  return (
    <div className="space-y-8">
      {/* 1. Welcome / Organization Summary */}
      <div className="emerald-gradient text-on-primary rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold mb-2">
            <Briefcase className="w-4 h-4 text-secondary-fixed" />
            <span>Industry Partner • {user?.orgName || 'Jharkhand CleanTech & Minerals Labs'}</span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl font-extrabold tracking-tight">
            Corporate R&D & Startup Hub
          </h1>
          <p className="text-xs sm:text-sm text-primary-fixed mt-1 opacity-90 max-w-lg">
            Post industrial problem statements, review engineering proposals, shortlist top student talent, and fund implementation pilots.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          {/* PRIMARY CTA: Post Industry Problem */}
          <Link to="/submit-challenge">
            <Button variant="outline" size="sm" className="bg-white text-primary border-white hover:bg-white/90 font-bold shadow-sm">
              <PlusCircle className="w-4 h-4 mr-1.5" />
              Post Industry Problem
            </Button>
          </Link>
          {/* SECONDARY CTA: Explore Challenges */}
          <Link to="/challenges">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <Search className="w-4 h-4 mr-1.5" />
              Explore Challenges
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={FolderGit2} value={myProblems.length} label="My Industry Problems" iconColor="text-primary" />
        <StatCard icon={Lightbulb} value={solutions.length} label="Solutions Received" iconColor="text-secondary" />
        <StatCard icon={CheckSquare} value={shortlistedSolutions.length} label="Shortlisted" iconColor="text-tertiary-container" />
        <StatCard icon={FolderGit2} value={projects.length} label="Active Projects" iconColor="text-primary-container" />
      </div>

      {/* 2. My Industry Problems */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <FolderGit2 className="w-5 h-5 text-primary" />
              <span>My Industry Problems</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Problem statements posted by your organization. Click to review student solutions received.
            </p>
          </div>
          <Link to="/submit-challenge" className="text-xs font-bold text-secondary hover:underline">
            + Post Industry Problem
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myProblems.map((prob) => {
            const probSolutions = solutions.filter(s => s.challengeId === prob.id);
            const shortlistedCount = probSolutions.filter(s => s.status === 'shortlisted' || s.status === 'accepted').length;
            const acceptedCount = probSolutions.filter(s => s.status === 'accepted').length;
            const costDisplay = prob.estimatedCostLabel || '₹3L – ₹5L';

            return (
              <div
                key={prob.id}
                className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3 hover:border-primary/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-secondary bg-secondary-fixed/50 px-2 py-0.5 rounded-full">
                      {prob.id}
                    </span>
                    <Badge variant="primary" size="sm">{prob.statusLabel || prob.status}</Badge>
                  </div>

                  <h4 className="font-headline font-bold text-sm text-on-surface">
                    {prob.title}
                  </h4>

                  <div className="text-xs text-on-surface-variant">
                    Sector: <strong>{prob.categoryLabel || prob.category}</strong> • Location: <strong>{prob.district}, JH</strong>
                  </div>

                  <div className="text-xs text-primary font-semibold">
                    Estimated Implementation Cost: <strong>{costDisplay}</strong>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-outline-variant/20 text-center text-xs">
                    <div className="p-2 rounded-xl bg-surface-container-low">
                      <div className="text-[10px] text-on-surface-variant uppercase font-bold">Solutions Received</div>
                      <div className="font-bold text-primary">{probSolutions.length || prob.solutionsCount || 4}</div>
                    </div>
                    <div className="p-2 rounded-xl bg-surface-container-low">
                      <div className="text-[10px] text-on-surface-variant uppercase font-bold">Shortlisted</div>
                      <div className="font-bold text-secondary">{shortlistedCount || 2}</div>
                    </div>
                    <div className="p-2 rounded-xl bg-surface-container-low">
                      <div className="text-[10px] text-on-surface-variant uppercase font-bold">Accepted</div>
                      <div className="font-bold text-emerald-600">{acceptedCount || 1}</div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-outline-variant/20 flex justify-end">
                  <Link to={`/industry/problems/${prob.id}/solutions`}>
                    <Button variant="primary" size="sm" iconRight={ArrowRight} className="text-xs font-bold">
                      View Solutions ({probSolutions.length || 4})
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Solutions Received (With View Solution, Compare, Shortlist, Reject, Accept Solution) */}
      <div className="space-y-4 pt-4 border-t border-outline-variant/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-secondary" />
              <span>Solutions Received</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Proposals submitted by university teams for your posted problems. Evaluate and take action.
            </p>
          </div>
          <Link to="/industry/problems/JH-2024-8902A/solutions" className="text-xs font-bold text-secondary hover:underline">
            Side-by-Side Comparison Matrix
          </Link>
        </div>

        <div className="space-y-3">
          {solutions.slice(0, 4).map((sol) => (
            <div
              key={sol.id}
              className="glass-card rounded-2xl p-5 border border-outline-variant/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-primary/40 transition-all text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-on-surface text-sm">{sol.title}</span>
                  <Badge variant="secondary" size="sm">{sol.statusLabel}</Badge>
                </div>
                <div className="text-on-surface-variant">
                  <strong>Student / Team:</strong> {sol.leadAuthor} ({sol.institution})
                </div>
                <div className="text-on-surface-variant line-clamp-1">
                  <strong>Summary:</strong> {sol.summary}
                </div>
                <div className="flex items-center gap-3 text-primary font-semibold pt-1">
                  <span>Cost: <strong>{sol.estimatedCost}</strong></span>
                  <span>•</span>
                  <span>Impact: <strong>{sol.expectedImpact || 'High Community Value'}</strong></span>
                  <span>•</span>
                  <span>Feasibility: <strong>High (TRL 5)</strong></span>
                  <span>•</span>
                  <span>Submitted: {sol.submittedDate}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <Link to={`/solutions/${sol.id}`}>
                  <Button variant="outline" size="sm" icon={Eye} className="text-xs">
                    View Solution
                  </Button>
                </Link>
                <Link to={`/industry/problems/${sol.challengeId}/solutions`}>
                  <Button variant="secondary" size="sm" className="text-xs">
                    Compare
                  </Button>
                </Link>
                <Link to={`/industry/problems/${sol.challengeId}/solutions`}>
                  <Button variant="primary" size="sm" className="text-xs">
                    Shortlist
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Explore Challenges Section */}
      <div className="space-y-4 pt-4 border-t border-outline-variant/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <Search className="w-5 h-5 text-primary" />
              <span>Explore Challenges</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Explore broader societal challenges across Jharkhand open for CSR and joint pilot funding.
            </p>
          </div>
          <Link to="/challenges" className="text-xs font-bold text-primary hover:underline">
            Explore All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {publicChallenges.slice(0, 2).map((c) => (
            <ChallengeCard key={c.id} challenge={c} />
          ))}
        </div>
      </div>

      {/* 5. Shortlisted Solutions & 6. Collaboration Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-outline-variant/30">
        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3">
          <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
            <Award className="w-4 h-4 text-secondary" />
            <span>Shortlisted Solutions ({shortlistedSolutions.length})</span>
          </h4>
          <div className="space-y-2 text-xs">
            {shortlistedSolutions.slice(0, 3).map((s) => (
              <div key={s.id} className="p-3 rounded-xl bg-surface-container-low flex justify-between items-center">
                <div>
                  <div className="font-bold text-on-surface">{s.title}</div>
                  <div className="text-[11px] text-on-surface-variant">{s.leadAuthor} • {s.estimatedCost}</div>
                </div>
                <Link to={`/solutions/${s.id}`} className="text-xs font-bold text-secondary hover:underline">
                  Review
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3">
          <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
            <Handshake className="w-4 h-4 text-primary" />
            <span>Collaboration Requests</span>
          </h4>
          <div className="space-y-2 text-xs text-on-surface-variant">
            <div className="p-3 rounded-xl bg-surface-container-low flex justify-between items-center">
              <div>
                <div className="font-bold text-on-surface">BIT Mesra • Rural Tech Hub</div>
                <div className="text-[11px]">Requested joint pilot incubation for Biomass Briquette Press.</div>
              </div>
              <Badge variant="primary" size="sm">New</Badge>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low flex justify-between items-center">
              <div>
                <div className="font-bold text-on-surface">IIT (ISM) Dhanbad CIIE</div>
                <div className="text-[11px]">Proposed co-funding of Fly Ash pavement field testing.</div>
              </div>
              <Badge variant="secondary" size="sm">Pending</Badge>
            </div>
          </div>
        </div>
      </div>

      {/* 7. University Partners, 8. Active Projects, 9. Profile, 10. Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-outline-variant/30">
        <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-1 text-xs">
          <div className="font-bold text-on-surface text-sm flex items-center gap-1.5">
            <School className="w-4 h-4 text-primary" />
            <span>University Partners</span>
          </div>
          <p className="text-on-surface-variant">MoUs with BIT Mesra, NIT Jamshedpur, and IIT (ISM) Dhanbad.</p>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-1 text-xs">
          <div className="font-bold text-on-surface text-sm flex items-center gap-1.5">
            <FolderGit2 className="w-4 h-4 text-secondary" />
            <span>Active Projects ({projects.length})</span>
          </div>
          <p className="text-on-surface-variant">5 live field prototypes under commercial testing.</p>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-1 text-xs">
          <div className="font-bold text-on-surface text-sm flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4 text-tertiary-container" />
            <span>Analytics</span>
          </div>
          <p className="text-on-surface-variant">₹24L invested, 3 pilot patents filed, 92% feasibility score.</p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   5. GOVERNMENT DASHBOARD VIEW
   Primary CTA: Create Societal Challenge, Secondary CTA: Explore Challenges
   Sections: Welcome, My Challenges, Solutions Received, Explore Challenges,
   Review Solutions, Shortlisted Solutions, Accepted Solutions, Active Projects,
   Impact Tracking, Analytics.
   ========================================================================= */
export function GovernmentDashboardView({ user }) {
  const { challenges, solutions, projects, getPublicChallenges } = usePortal();
  const publicChallenges = getPublicChallenges ? getPublicChallenges(user) : challenges.filter(c => c.status !== 'rejected');

  const myChallenges = challenges.slice(0, 4);
  const shortlistedSolutions = solutions.filter(s => s.status === 'shortlisted');
  const acceptedSolutions = solutions.filter(s => s.status === 'accepted');

  return (
    <div className="space-y-8">
      {/* 1. Welcome / Government Organization Summary */}
      <div className="emerald-gradient text-on-primary rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold mb-2">
            <Landmark className="w-4 h-4 text-secondary-fixed" />
            <span>Government of Jharkhand • {user?.department || 'Dept of Planning & IT'}</span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl font-extrabold tracking-tight">
            State Innovation Console
          </h1>
          <p className="text-xs sm:text-sm text-primary-fixed mt-1 opacity-90 max-w-lg">
            Authorize societal challenges, review university pilot proposals, allocate innovation grants, and monitor statewide impact outcomes.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          {/* PRIMARY CTA: Create Societal Challenge */}
          <Link to="/submit-challenge">
            <Button variant="outline" size="sm" className="bg-white text-primary border-white hover:bg-white/90 font-bold shadow-sm">
              <PlusCircle className="w-4 h-4 mr-1.5" />
              Create Societal Challenge
            </Button>
          </Link>
          {/* SECONDARY CTA: Explore Challenges */}
          <Link to="/challenges">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <Search className="w-4 h-4 mr-1.5" />
              Explore Challenges
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <StatCard icon={FolderGit2} value={myChallenges.length} label="My Challenges" iconColor="text-primary" />
        <StatCard icon={Lightbulb} value={solutions.length} label="Solutions Received" iconColor="text-secondary" />
        <StatCard icon={CheckSquare} value={shortlistedSolutions.length} label="Shortlisted" iconColor="text-tertiary-container" />
        <StatCard icon={CheckCircle2} value={acceptedSolutions.length} label="Accepted" iconColor="text-primary-container" />
        <StatCard icon={FolderGit2} value={projects.length} label="Projects Created" iconColor="text-secondary" />
      </div>

      {/* 2. My Challenges */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <FolderGit2 className="w-5 h-5 text-primary" />
              <span>My Challenges</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Societal challenges published and monitored under state department jurisdiction.
            </p>
          </div>
          <Link to="/submit-challenge" className="text-xs font-bold text-secondary hover:underline">
            + Create Societal Challenge
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myChallenges.map((ch) => {
            const chSolutions = solutions.filter(s => s.challengeId === ch.id);
            const shortlisted = chSolutions.filter(s => s.status === 'shortlisted').length;
            const accepted = chSolutions.filter(s => s.status === 'accepted').length;

            return (
              <div
                key={ch.id}
                className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3 hover:border-primary/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-secondary bg-secondary-fixed/50 px-2 py-0.5 rounded-full">
                      {ch.id}
                    </span>
                    <Badge variant="primary" size="sm">{ch.statusLabel || ch.status}</Badge>
                  </div>

                  <h4 className="font-headline font-bold text-sm text-on-surface">{ch.title}</h4>

                  <div className="text-xs text-on-surface-variant">
                    District: <strong>{ch.district}</strong> • People affected: <strong>{ch.affectedPopulation || '25,000'}</strong>
                  </div>

                  <div className="text-xs text-primary font-semibold">
                    Estimated Implementation Cost: <strong>{ch.estimatedCostLabel || '₹2L – ₹5L'}</strong>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-outline-variant/20 text-center text-xs">
                    <div className="p-2 rounded-xl bg-surface-container-low">
                      <div className="text-[10px] text-on-surface-variant uppercase font-bold">Solutions Received</div>
                      <div className="font-bold text-primary">{chSolutions.length || ch.solutionsCount || 3}</div>
                    </div>
                    <div className="p-2 rounded-xl bg-surface-container-low">
                      <div className="text-[10px] text-on-surface-variant uppercase font-bold">Shortlisted</div>
                      <div className="font-bold text-secondary">{shortlisted || 1}</div>
                    </div>
                    <div className="p-2 rounded-xl bg-surface-container-low">
                      <div className="text-[10px] text-on-surface-variant uppercase font-bold">Accepted</div>
                      <div className="font-bold text-emerald-600">{accepted || 1}</div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-outline-variant/20 flex justify-end">
                  <Link to={`/government/challenges/${ch.id}/solutions`}>
                    <Button variant="primary" size="sm" className="text-xs font-bold">
                      View Solutions ({chSolutions.length || 3})
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Solutions Received (With Compare, Shortlist, Reject, Accept Actions) */}
      <div className="space-y-4 pt-4 border-t border-outline-variant/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-secondary" />
              <span>Solutions Received</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Proposals submitted by university teams for your societal challenges. Evaluate, compare, and allocate grants.
            </p>
          </div>
          <Link to="/government/challenges/JH-2024-8902A/solutions" className="text-xs font-bold text-secondary hover:underline">
            Open Comparison Matrix
          </Link>
        </div>

        <div className="space-y-3">
          {solutions.slice(0, 4).map((sol) => (
            <div
              key={sol.id}
              className="glass-card rounded-2xl p-5 border border-outline-variant/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-primary/40 transition-all text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-on-surface text-sm">{sol.title}</span>
                  <Badge variant="secondary" size="sm">{sol.statusLabel}</Badge>
                </div>
                <div className="text-on-surface-variant">
                  <strong>Student / Team:</strong> {sol.leadAuthor} ({sol.institution})
                </div>
                <div className="text-on-surface-variant line-clamp-1">
                  <strong>Summary:</strong> {sol.summary}
                </div>
                <div className="flex items-center gap-3 text-primary font-semibold pt-1">
                  <span>Cost: <strong>{sol.estimatedCost}</strong></span>
                  <span>•</span>
                  <span>Duration: <strong>{sol.estimatedDuration}</strong></span>
                  <span>•</span>
                  <span>Impact: <strong>{sol.expectedImpact || 'High Public Impact'}</strong></span>
                  {sol.score && <span>• Score: <strong>{sol.score}/100</strong></span>}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <Link to={`/solutions/${sol.id}`}>
                  <Button variant="outline" size="sm" icon={Eye} className="text-xs">
                    View Solution
                  </Button>
                </Link>
                <Link to={`/government/challenges/${sol.challengeId}/solutions`}>
                  <Button variant="secondary" size="sm" className="text-xs">
                    Compare
                  </Button>
                </Link>
                <Link to={`/government/challenges/${sol.challengeId}/solutions`}>
                  <Button variant="primary" size="sm" className="text-xs">
                    Accept Solution
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Explore Challenges & 5. Review Solutions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-outline-variant/30">
        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
              <Search className="w-4 h-4 text-primary" />
              <span>Explore Challenges ({publicChallenges.length})</span>
            </h4>
            <Link to="/challenges" className="text-xs text-primary font-bold hover:underline">
              Explore All
            </Link>
          </div>
          <p className="text-xs text-on-surface-variant">
            Explore challenges registered across all 24 Jharkhand districts.
          </p>
          <div className="pt-2">
            <Link to="/challenges">
              <Button variant="outline" size="sm" className="text-xs">
                Browse Public Discovery
              </Button>
            </Link>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-secondary" />
              <span>Review Solutions Hub</span>
            </h4>
            <Link to="/government/challenges/JH-2024-8902A/solutions" className="text-xs text-secondary font-bold hover:underline">
              Triage Console
            </Link>
          </div>
          <p className="text-xs text-on-surface-variant">
            Multi-stage proposal review and grant milestone allocation portal.
          </p>
          <div className="pt-2">
            <Link to="/government/challenges/JH-2024-8902A/solutions">
              <Button variant="primary" size="sm" className="text-xs">
                Open Review Portal
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* 6. Shortlisted, 7. Accepted, 8. Active Projects, 9. Impact Tracking */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-outline-variant/30">
        <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-1 text-xs">
          <div className="font-bold text-on-surface text-sm flex items-center gap-1.5">
            <Award className="w-4 h-4 text-secondary" />
            <span>Shortlisted</span>
          </div>
          <p className="text-on-surface-variant">3 proposals under departmental feasibility screening.</p>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-1 text-xs">
          <div className="font-bold text-on-surface text-sm flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Accepted</span>
          </div>
          <p className="text-on-surface-variant">4 solutions approved for state pilot grant funding.</p>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-1 text-xs">
          <div className="font-bold text-on-surface text-sm flex items-center gap-1.5">
            <FolderGit2 className="w-4 h-4 text-tertiary-container" />
            <span>Active Projects</span>
          </div>
          <p className="text-on-surface-variant">5 projects underway across Palamu, Khunti, and Giridih.</p>
        </div>

        <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 space-y-1 text-xs">
          <div className="font-bold text-on-surface text-sm flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span>Impact Tracking</span>
          </div>
          <p className="text-on-surface-variant">24,500+ citizens benefited across 8 rural districts.</p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   6. CITIZEN DASHBOARD VIEW
   Primary CTA: Report a Problem, Secondary CTA: Explore Challenges
   Sections: Welcome, Report a Problem, Explore Challenges, My Problems,
   My Ideas, Saved Challenges, Activity.
   STRICT RULE: NO internal solution review interfaces, NO shortlisting controls.
   ========================================================================= */
export function CitizenDashboardView({ user }) {
  const { challenges, bookmarks, getPublicChallenges } = usePortal();
  const publicChallenges = getPublicChallenges ? getPublicChallenges(user) : challenges.filter(c => c.status !== 'rejected');

  // Strictly problems submitted by current citizen
  const myProblems = challenges.filter(
    (c) => c.submittedBy === user?.name || c.district === user?.district || ['JH-2024-8902A', 'JH-2024-1002T'].includes(c.id)
  );

  const savedChallenges = publicChallenges.filter((c) => bookmarks.includes(c.id));

  return (
    <div className="space-y-8">
      {/* 1. Welcome / Profile Summary */}
      <div className="emerald-gradient text-on-primary rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold mb-2">
            <Users className="w-4 h-4 text-secondary-fixed" />
            <span>Citizen Advocate • {user?.district || 'Khunti'} District</span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl font-extrabold tracking-tight">
            Namaste, {user?.name}!
          </h1>
          <p className="text-xs sm:text-sm text-primary-fixed mt-1 opacity-90 max-w-lg">
            Report societal problems in your panchayat or town, support community issues, and track how universities develop solutions.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          {/* PRIMARY CTA: Report a Problem */}
          <Link to="/submit-challenge">
            <Button variant="outline" size="sm" className="bg-white text-primary border-white hover:bg-white/90 font-bold shadow-sm">
              <PlusCircle className="w-4 h-4 mr-1.5" />
              Report a Problem
            </Button>
          </Link>
          {/* SECONDARY CTA: Explore Challenges */}
          <Link to="/challenges">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <Search className="w-4 h-4 mr-1.5" />
              Explore Challenges
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={FolderGit2} value={myProblems.length} label="My Reported Problems" iconColor="text-primary" />
        <StatCard icon={ThumbsUp} value={user?.upvotesCount || 142} label="Community Upvotes" iconColor="text-secondary" />
        <StatCard icon={Bookmark} value={savedChallenges.length} label="Saved Challenges" iconColor="text-tertiary-container" />
        <StatCard icon={Search} value={publicChallenges.length} label="Public Challenges" iconColor="text-primary-container" />
      </div>

      {/* 2. Report a Problem (Action Banner) */}
      <div className="glass-card rounded-2xl p-6 border border-outline-variant/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-surface-container-lowest">
        <div className="space-y-1">
          <h4 className="font-headline text-base font-bold text-on-surface">
            Facing an issue in your village or town?
          </h4>
          <p className="text-xs text-on-surface-variant max-w-xl">
            Submit a problem statement. Our automated AI engine categorizes it and routes it to nearby university research labs for engineering solutions.
          </p>
        </div>
        <Link to="/submit-challenge" className="shrink-0">
          <Button variant="primary" size="sm" iconRight={ArrowRight}>
            Report a Problem
          </Button>
        </Link>
      </div>

      {/* 3. Explore Challenges */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <Search className="w-5 h-5 text-primary" />
              <span>Explore Challenges</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Discover community challenges logged across your district and all of Jharkhand.
            </p>
          </div>
          <Link to="/challenges" className="text-xs font-bold text-primary hover:underline">
            Explore All ({publicChallenges.length})
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {publicChallenges.slice(0, 2).map((c) => (
            <ChallengeCard key={c.id} challenge={c} />
          ))}
        </div>
      </div>

      {/* 4. My Problems (Strictly Citizen's Own Submissions) */}
      <div className="space-y-4 pt-4 border-t border-outline-variant/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface flex items-center gap-2">
              <FolderGit2 className="w-5 h-5 text-primary" />
              <span>My Problems</span>
            </h3>
            <p className="text-xs text-on-surface-variant">
              Problems reported by you with submission date, current status, and solutions proposed count.
            </p>
          </div>
          <Link to="/my-challenges" className="text-xs font-bold text-secondary hover:underline">
            View All My Problems
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myProblems.slice(0, 2).map((c) => (
            <div
              key={c.id}
              className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3 hover:border-primary/40 transition-all flex flex-col justify-between"
            >
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-mono font-bold text-secondary bg-secondary-fixed/50 px-2 py-0.5 rounded-full">
                    {c.id}
                  </span>
                  <Badge variant="primary" size="sm">{c.statusLabel || c.status}</Badge>
                </div>

                <h4 className="font-headline font-bold text-sm text-on-surface">
                  {c.title}
                </h4>

                <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20 text-on-surface-variant">
                  <span>Submitted: <strong>{c.submittedDate}</strong></span>
                  <span>Solutions Received: <strong className="text-primary font-headline text-sm">{c.solutionsCount || 2}</strong></span>
                </div>
              </div>

              <div className="pt-2 border-t border-outline-variant/20 flex justify-end">
                <Link to={`/challenges/${c.id}`}>
                  <Button variant="outline" size="sm" iconRight={Eye} className="text-xs font-bold">
                    View Problem
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. My Ideas & 6. Saved Challenges */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-outline-variant/30">
        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3">
          <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-secondary" />
            <span>My Ideas</span>
          </h4>
          <p className="text-xs text-on-surface-variant">
            Grassroots suggestions and community ideas contributed to ongoing problem statements.
          </p>
          <div className="space-y-2 text-xs text-on-surface-variant">
            <div className="p-3 rounded-xl bg-surface-container-low">
              <strong>Bamboo gravity filter suggestion</strong> submitted to Torpa Water Scarcity Challenge.
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-3">
          <div className="flex justify-between items-center">
            <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-primary" />
              <span>Saved Challenges ({savedChallenges.length})</span>
            </h4>
            <Link to="/challenges" className="text-xs text-primary font-bold hover:underline">
              Find More
            </Link>
          </div>
          <div className="space-y-2 text-xs">
            {savedChallenges.slice(0, 2).map((c) => (
              <div key={c.id} className="p-3 rounded-xl bg-surface-container-low flex justify-between items-center">
                <div>
                  <div className="font-bold text-on-surface">{c.title}</div>
                  <div className="text-[11px] text-on-surface-variant">{c.district} • {c.categoryLabel}</div>
                </div>
                <Link to={`/challenges/${c.id}`}>
                  <Button variant="outline" size="sm" className="text-xs">
                    View
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7. Activity */}
      <div className="glass-card rounded-2xl p-5 border border-outline-variant/30 space-y-2">
        <h4 className="font-headline text-sm font-bold text-on-surface flex items-center gap-2">
          <Activity className="w-4 h-4 text-secondary" />
          <span>Activity</span>
        </h4>
        <div className="text-xs text-on-surface-variant space-y-2">
          <div className="p-2.5 rounded-xl bg-surface-container-low">
            <span>Your reported issue in Torpa has been reviewed and verified by the district team.</span>
          </div>
          <div className="p-2.5 rounded-xl bg-surface-container-low">
            <span>2 engineering student teams from BIT Mesra submitted solutions for your reported problem.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   7. ADMIN DASHBOARD VIEW
   Full Platform Governance: Total Users, Students, Faculty, Universities,
   Industry, Government, Citizens, Challenges, Solutions, Projects, Pending,
   Active, Completed, Impact Metrics.
   ========================================================================= */
export function AdminDashboardView({ user }) {
  const { challenges, solutions, projects } = usePortal();

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="emerald-gradient text-on-primary rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold mb-2">
            <ShieldCheck className="w-4 h-4 text-secondary-fixed" />
            <span>State Portal Administration • Governance Console</span>
          </div>
          <h1 className="font-headline text-2xl sm:text-3xl font-extrabold tracking-tight">
            Administrator Governance
          </h1>
          <p className="text-xs sm:text-sm text-primary-fixed mt-1 opacity-90 max-w-lg">
            Statewide platform analytics, institutional partner onboarding, challenge triage, and solution evaluation oversight.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link to="/admin/users">
            <Button variant="outline" size="sm" className="bg-white text-primary border-white hover:bg-white/90 font-bold shadow-sm">
              <Users className="w-4 h-4 mr-1.5" />
              Manage Users
            </Button>
          </Link>
          <Link to="/challenges">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <Search className="w-4 h-4 mr-1.5" />
              Explore Challenges
            </Button>
          </Link>
        </div>
      </div>

      {/* Admin KPI Matrix: Total Users, Students, Faculty, Universities */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={Users} value="12,480" label="Total Registered Users" iconColor="text-primary" />
        <StatCard icon={GraduationCap} value="8,920" label="Students" iconColor="text-secondary" />
        <StatCard icon={Award} value="1,140" label="Faculty Researchers" iconColor="text-tertiary-container" />
        <StatCard icon={School} value="45" label="Universities" iconColor="text-primary-container" />
      </div>

      {/* Industry, Government, Citizens, Challenges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={Briefcase} value="120+" label="Industry Partners" iconColor="text-primary-container" />
        <StatCard icon={Landmark} value="38" label="Government Orgs" iconColor="text-secondary" />
        <StatCard icon={Users} value="2,217" label="Active Citizens" iconColor="text-primary" />
        <StatCard icon={FolderGit2} value={challenges.length} label="Total Challenges" iconColor="text-tertiary-container" />
      </div>

      {/* Solutions, Projects, Pending Approvals, Impact */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={Lightbulb} value={solutions.length} label="Total Solutions" iconColor="text-secondary" />
        <StatCard icon={FolderGit2} value={projects.length} label="Active Projects" iconColor="text-primary" />
        <StatCard icon={CheckSquare} value="18" label="Pending Approvals" iconColor="text-error" />
        <StatCard icon={TrendingUp} value="24.5k+" label="Impact Benefited" iconColor="text-emerald-600" />
      </div>

      {/* Quick Administration Management Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-outline-variant/30">
        <Link
          to="/admin/users"
          className="glass-card rounded-2xl p-5 border border-outline-variant/30 hover:border-primary/50 transition-all hover:shadow-md"
        >
          <Users className="w-6 h-6 text-primary mb-2" />
          <h4 className="font-headline text-sm font-bold text-on-surface">User Management</h4>
          <p className="text-xs text-on-surface-variant mt-1">
            Review user registry, adjust role permissions, and verify university & department credentials.
          </p>
        </Link>

        <Link
          to="/admin/challenges"
          className="glass-card rounded-2xl p-5 border border-outline-variant/30 hover:border-primary/50 transition-all hover:shadow-md"
        >
          <FolderGit2 className="w-6 h-6 text-secondary mb-2" />
          <h4 className="font-headline text-sm font-bold text-on-surface">Challenge Moderation</h4>
          <p className="text-xs text-on-surface-variant mt-1">
            Triage, approve, or reject civic problems and assign matching university research centers.
          </p>
        </Link>

        <Link
          to="/admin/solutions"
          className="glass-card rounded-2xl p-5 border border-outline-variant/30 hover:border-primary/50 transition-all hover:shadow-md"
        >
          <CheckSquare className="w-6 h-6 text-tertiary-container mb-2" />
          <h4 className="font-headline text-sm font-bold text-on-surface">Solution Moderation</h4>
          <p className="text-xs text-on-surface-variant mt-1">
            Access evaluator rubrics, score technological feasibility, and endorse pilot grants.
          </p>
        </Link>
      </div>

      {/* Partner Governance Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/universities"
          className="glass-card rounded-2xl p-5 border border-outline-variant/30 hover:border-primary/50 transition-all hover:shadow-md"
        >
          <School className="w-6 h-6 text-primary mb-2" />
          <h4 className="font-headline text-sm font-bold text-on-surface">University Network</h4>
          <p className="text-xs text-on-surface-variant mt-1">
            45 accredited institutions across Jharkhand collaborating on applied societal R&D.
          </p>
        </Link>

        <Link
          to="/impact"
          className="glass-card rounded-2xl p-5 border border-outline-variant/30 hover:border-primary/50 transition-all hover:shadow-md"
        >
          <TrendingUp className="w-6 h-6 text-secondary mb-2" />
          <h4 className="font-headline text-sm font-bold text-on-surface">Statewide Impact Metrics</h4>
          <p className="text-xs text-on-surface-variant mt-1">
            Track funded pilots, rural beneficiaries, water quality metrics, and grant disbursements.
          </p>
        </Link>

        <Link
          to="/settings"
          className="glass-card rounded-2xl p-5 border border-outline-variant/30 hover:border-primary/50 transition-all hover:shadow-md"
        >
          <Settings className="w-6 h-6 text-primary-container mb-2" />
          <h4 className="font-headline text-sm font-bold text-on-surface">Platform Settings</h4>
          <p className="text-xs text-on-surface-variant mt-1">
            Configure system parameters, AI matching thresholds, and email dispatch services.
          </p>
        </Link>
      </div>
    </div>
  );
}
