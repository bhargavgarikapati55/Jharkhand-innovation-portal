import React from 'react';
import { Users, MapPin, IndianRupee, CheckCircle2, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * ImpactSummaryCard Component
 * 
 * Displays key societal innovation outcomes across Jharkhand:
 * - People Benefited: 24,500
 * - Districts Covered: 8
 * - Investment: ₹42 Lakhs
 * - Projects Completed: 7
 */
export default function ImpactSummaryCard({
  peopleBenefited = "24,500+",
  districtsCovered = "8",
  investment = "₹42 Lakhs",
  projectsCompleted = "7",
  showAction = true,
  title = "Statewide Ground Impact Outcomes",
  subtitle = "Quantified grassroots results delivered by university innovators & rural pilot deployments",
  className = ""
}) {
  const metrics = [
    {
      label: "People Benefited",
      value: peopleBenefited,
      icon: Users,
      color: "text-primary",
      bg: "bg-primary/10",
      description: "Villagers with improved services"
    },
    {
      label: "Districts Covered",
      value: districtsCovered,
      icon: MapPin,
      color: "text-secondary",
      bg: "bg-secondary/10",
      description: "Active pilot deployments"
    },
    {
      label: "State Investment",
      value: investment,
      icon: IndianRupee,
      color: "text-tertiary-container",
      bg: "bg-tertiary/10",
      description: "Disbursed incubation grants"
    },
    {
      label: "Projects Completed",
      value: projectsCompleted,
      icon: CheckCircle2,
      color: "text-primary-container",
      bg: "bg-primary/15",
      description: "Field validated innovations"
    }
  ];

  return (
    <div className={`glass-card rounded-3xl p-6 sm:p-8 border border-outline-variant/30 relative overflow-hidden ${className}`}>
      {/* Decorative ambient lighting */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed/50 border border-secondary-fixed text-secondary text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Real-World Public Impact</span>
          </div>
          <h3 className="font-headline text-xl sm:text-2xl font-extrabold text-on-surface tracking-tight">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-xl mt-1 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {showAction && (
          <Link
            to="/impact"
            className="inline-flex items-center gap-2 text-xs font-bold text-secondary hover:underline shrink-0 px-4 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors"
          >
            <span>Explore Full Impact Report</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 hover:border-primary/40 transition-all group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`w-9 h-9 rounded-xl ${m.bg} ${m.color} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="font-headline text-xl sm:text-2xl font-black text-on-surface tracking-tight">
                {m.value}
              </div>
              <div className="text-xs font-bold text-on-surface mt-0.5">
                {m.label}
              </div>
              <div className="text-[11px] text-on-surface-variant/80 mt-0.5 leading-snug">
                {m.description}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
