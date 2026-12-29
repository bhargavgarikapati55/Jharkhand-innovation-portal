import React from 'react';
import { Link } from 'react-router-dom';
import { usePortal } from '../../context/PortalContext';
import heroImg from '../../assets/hero-illustration.png';
import ChallengeCard from '../../components/challenges/ChallengeCard';
import SolutionCard from '../../components/solutions/SolutionCard';
import StatCard from '../../components/common/StatCard';
import { INNOVATION_CATEGORIES } from '../../data/districts';
import { PARTNER_UNIVERSITIES } from '../../data/universities';
import { 
  ArrowRight, PlusCircle, Search, Lightbulb, School, 
  Handshake, Users, ClipboardCheck, Cpu, Sparkles, Sprout, 
  Droplets, HeartPulse, Trees, Recycle, Landmark, ShieldCheck, Compass
} from 'lucide-react';

export default function HomePage() {
  const { challenges, solutions } = usePortal();

  // Featured lists
  const featuredChallenges = challenges.slice(0, 3);
  const featuredSolutions = solutions.slice(0, 2);

  const iconMap = {
    agri_tech: Sprout,
    water_sanitation: Droplets,
    healthcare: HeartPulse,
    education: School,
    renewable_energy: Sparkles,
    forest_tribal: Trees,
    waste_management: Recycle,
    smart_governance: Landmark
  };

  const processSteps = [
    { num: "1", title: "Ideation", desc: "Citizens or departments submit real societal pain-points." },
    { num: "2", title: "Review", desc: "Expert state appraisal committee assesses impact and urgency." },
    { num: "3", title: "AI Lab Matching", desc: "Algorithm matches problem to university labs and faculty." },
    { num: "4", title: "Incubation & Grant", desc: "Seed funding allocated to prototype solutions." },
    { num: "5", title: "Field Pilot", desc: "Deploy in pilot villages with active citizen feedback." },
    { num: "6", title: "Statewide Scale", desc: "Integrated into government schemes across all 24 districts." }
  ];

  return (
    <div className="flex flex-col gap-20 overflow-hidden">
      {/* Hero Section strictly reproducing Stitch desktop & mobile */}
      <section className="relative min-h-[85vh] flex items-center justify-center hero-gradient px-margin-mobile md:px-margin-desktop py-12 md:py-20">
        <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10 relative">
          {/* Left Text Block */}
          <div className="flex flex-col gap-6 max-w-2xl text-center lg:text-left items-center lg:items-start">
            {/* Gov-Tech Initiative Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-secondary-fixed/60 border border-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
              </span>
              <span>Gov-Tech Societal Initiative</span>
            </div>

            {/* Headline */}
            <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-on-surface font-extrabold tracking-tight leading-[1.15]">
              Turn Local Challenges into{' '}
              <span className="text-primary relative inline-block">
                Powerful Solutions
                <svg
                  className="absolute w-full h-3 -bottom-1 left-0 text-secondary-container opacity-60"
                  preserveAspectRatio="none"
                  viewBox="0 0 100 10"
                >
                  <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="4"></path>
                </svg>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-on-surface-variant max-w-xl leading-relaxed">
              A collaborative innovation platform connecting citizens, universities, industry, startups, and government to solve real-world societal challenges across Jharkhand.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full sm:w-auto justify-center lg:justify-start">
              <Link
                to="/choose-role"
                className="bg-primary text-on-primary font-headline text-sm font-semibold px-7 py-3.5 rounded-xl hover:bg-primary-container transition-all shadow-md flex items-center justify-center gap-2 hover:shadow-lg hover:-translate-y-0.5 min-h-[48px]"
              >
                <span>Choose Your Role</span>
                <Compass className="w-4 h-4" />
              </Link>
              <Link
                to="/submit-challenge"
                className="bg-surface-container text-on-surface font-headline text-sm font-semibold px-7 py-3.5 rounded-xl hover:bg-surface-container-high transition-all flex items-center justify-center gap-2 border border-outline-variant/40 min-h-[48px]"
              >
                <span>Report a Problem</span>
                <PlusCircle className="w-4 h-4" />
              </Link>
              <Link
                to="/challenges"
                className="bg-white text-secondary border-2 border-secondary font-headline text-sm font-semibold px-6 py-3.5 rounded-xl hover:bg-secondary-fixed/40 transition-all flex items-center justify-center gap-2 min-h-[48px]"
              >
                <span>Explore Challenges</span>
                <Search className="w-4 h-4" />
              </Link>
            </div>

            {/* Key trust bullets */}
            <div className="pt-2 flex items-center gap-6 text-xs text-on-surface-variant font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>Verified Gov Appraisal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <School className="w-4 h-4 text-secondary" />
                <span>Premier Tech Mentorship</span>
              </div>
            </div>
          </div>

          {/* Right 3D Visual Box */}
          <div className="relative w-full h-[360px] sm:h-[450px] lg:h-[520px] rounded-3xl overflow-hidden shadow-2xl glass-card flex items-center justify-center bg-surface-container-lowest border border-outline-variant/30">
            <img
              src={heroImg}
              alt="Government and Citizen Societal Innovation Illustration"
              className="object-cover w-full h-full opacity-95 transition-transform duration-700 hover:scale-105"
            />

            {/* Floating AI Matching Badge from Stitch design */}
            <div className="absolute top-6 right-6 bg-surface-container-lowest/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-outline-variant/30 flex items-center gap-3 animate-bounce" style={{ animationDuration: '3.5s' }}>
              <div className="h-10 w-10 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <div className="font-headline text-xs font-bold text-on-surface">AI Matching Engine</div>
                <div className="text-[11px] text-primary font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Active across 45 Labs
                </div>
              </div>
            </div>

            {/* Bottom floating badge */}
            <div className="absolute bottom-6 left-6 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-lg border border-outline-variant/30 flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-primary" />
              <span className="text-xs font-bold text-on-surface">
                24 Districts Connected
              </span>
            </div>
          </div>
        </div>

        {/* Ambient background glows */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary-fixed/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-0 w-80 h-80 bg-secondary-fixed/30 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Stats Counter Section strictly from Stitch */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full -mt-10 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          <StatCard
            icon={ClipboardCheck}
            value="12.4k+"
            label="Challenges"
            iconColor="text-secondary"
          />
          <StatCard
            icon={School}
            value="45"
            label="Universities"
            iconColor="text-primary"
          />
          <StatCard
            icon={Handshake}
            value="120+"
            label="Partners"
            iconColor="text-tertiary-container"
          />
          <StatCard
            icon={Lightbulb}
            value="650"
            label="Solutions"
            iconColor="text-secondary"
          />
          <StatCard
            icon={Users}
            value="250k+"
            label="Citizens"
            iconColor="text-primary"
            className="col-span-2 lg:col-span-1"
          />
        </div>
      </section>

      {/* Innovation Sectors Grid */}
      <section className="bg-surface-container-low py-16 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-secondary mb-2 block">
              Focus Domains
            </span>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-primary tracking-tight">
              Statewide Innovation Sectors
            </h2>
            <p className="text-sm text-on-surface-variant mt-2">
              Explore key focus areas prioritized by the Government of Jharkhand for rapid social transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INNOVATION_CATEGORIES.map((cat) => {
              const IconComponent = iconMap[cat.id] || Sparkles;
              return (
                <Link
                  key={cat.id}
                  to={`/challenges?category=${cat.id}`}
                  className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 shadow-sm hover:shadow-hover hover:-translate-y-1 hover:border-primary/40 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed/40 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-headline text-base font-bold text-on-surface group-hover:text-primary transition-colors mb-1.5">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                    Targeted technology solutions tailored for Jharkhand's local conditions.
                  </p>
                  <span className="text-xs font-bold text-secondary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Explore Problems <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Challenges Showcase */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary mb-1 block">
              Recent Submissions
            </span>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-on-surface tracking-tight">
              Urgent Societal Challenges
            </h2>
          </div>
          <Link
            to="/challenges"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary hover:underline"
          >
            <span>View All Challenges ({challenges.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredChallenges.map((challenge) => (
            <ChallengeCard key={challenge.id} challenge={challenge} />
          ))}
        </div>
      </section>

      {/* The 6-Step Innovation Process Timeline from Stitch mobile & desktop */}
      <section className="bg-surface-container-low py-16 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-primary mb-1 block">
              Lifecycle
            </span>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-primary tracking-tight">
              The 6-Step Innovation Process
            </h2>
            <p className="text-sm text-on-surface-variant mt-2">
              How a citizen's complaint transforms into a scalable, state-funded solution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-5 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow relative"
              >
                <div className="w-10 h-10 rounded-full bg-primary text-on-primary font-headline text-sm font-bold flex items-center justify-center mb-3 shadow-sm">
                  {step.num}
                </div>
                <h4 className="font-headline text-sm font-bold text-on-surface mb-1">
                  {step.title}
                </h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Solutions Spotlight */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-secondary mb-1 block">
              Academic & Startup Research
            </span>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-on-surface tracking-tight">
              Top Innovation Proposals
            </h2>
          </div>
          <Link
            to="/solutions"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary hover:underline"
          >
            <span>Explore All Proposals ({solutions.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredSolutions.map((solution) => (
            <SolutionCard key={solution.id} solution={solution} />
          ))}
        </div>
      </section>

      {/* Partner Universities Marquee / Grid */}
      <section className="bg-surface-container-low py-16 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">
            Academic Network
          </span>
          <h2 className="font-headline text-2xl md:text-3xl font-bold text-on-surface mb-4">
            Partner Universities & Research Labs
          </h2>
          <p className="text-sm text-on-surface-variant max-w-xl mx-auto mb-10">
            Over 45 premier institutions provide mentorship, lab validation, and grant incubation.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {PARTNER_UNIVERSITIES.slice(0, 4).map((univ) => (
              <div
                key={univ.id}
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-5 text-left shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-xs font-bold text-secondary mb-1">{univ.type}</div>
                <h4 className="font-headline text-sm font-bold text-primary mb-1 leading-snug">
                  {univ.name}
                </h4>
                <div className="text-xs text-on-surface-variant mb-3">{univ.location}</div>
                <div className="text-[11px] text-on-surface font-semibold bg-surface-container px-2.5 py-1 rounded-md inline-block">
                  {univ.activeInnovations} Active Innovations
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/universities"
              className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:text-primary-container"
            >
              <span>View All 45 Partner Universities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full mb-8">
        <div className="emerald-gradient text-on-primary rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-3">
              Ready to Solve a Problem in Your Community?
            </h2>
            <p className="text-sm sm:text-base text-primary-fixed leading-relaxed opacity-95">
              Submit your challenge today. Our AI matching engine will connect it with researchers, university incubators, and state funding bodies.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              to="/submit-challenge"
              className="bg-white text-primary font-headline text-sm font-bold px-7 py-3.5 rounded-xl hover:bg-surface-container-low transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Report a Problem</span>
              <PlusCircle className="w-4 h-4" />
            </Link>
            <Link
              to="/challenges"
              className="bg-transparent border-2 border-white text-white font-headline text-sm font-bold px-7 py-3.5 rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Challenges</span>
              <Search className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
