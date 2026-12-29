import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, Users, School, ShieldCheck, Award, Target, 
  Lightbulb, CheckCircle2, ArrowRight, Globe
} from 'lucide-react';
import Button from '../../components/common/Button';

export default function AboutPage() {
  const stakeholders = [
    { name: 'Department of Higher & Technical Education', role: 'Nodal Administrative Department' },
    { name: 'Jharkhand Innovation Council (JIC)', role: 'State Strategic Planning & Policy' },
    { name: 'Jharkhand State Livelihood Promotion Society (JSLPS)', role: 'Grassroots SHG Mobilization' },
    { name: 'Department of Planning & Development', role: 'State Seed Grant Funding Body' }
  ];

  const objectives = [
    'Bridge remote tribal & rural communities directly with premier engineering and agricultural colleges.',
    'Fast-track state grant disbursement for working prototypes via AI matching algorithms.',
    'Enable university research scholars to ground their academic dissertations in real-world local problems.',
    'Scale verified pilot models across all 24 districts through official government welfare missions.'
  ];

  return (
    <div className="py-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full space-y-16">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/50 border border-primary-fixed text-primary text-xs font-semibold">
          <Award className="w-3.5 h-3.5" />
          <span>Institutional Trust & Tech-Humanist Innovation</span>
        </div>
        <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary tracking-tight">
          About the Jharkhand Societal Innovation Portal
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          A pioneering Gov-Tech initiative designed to democratize problem-solving, turning the lived challenges of 38 million citizens into actionable research and sustainable enterprise.
        </p>
      </div>

      {/* Triple Helix Model Showcase */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 border border-outline-variant/30">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary mb-1 block">
            Conceptual Framework
          </span>
          <h2 className="font-headline text-2xl font-bold text-on-surface">
            The Triple Helix Collaboration Model
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant mt-2">
            Harmonizing grassroots citizens, academic incubators, and state machinery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/20 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-primary-fixed/60 text-primary flex items-center justify-center mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-headline text-base font-bold text-on-surface mb-2">
              1. The Citizenry
            </h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Village panchayats, women’s self-help groups, farmers, and youth pinpoint precise pain points in drinking water, forest produce, rural health, and agriculture.
            </p>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/20 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-secondary-fixed/60 text-secondary flex items-center justify-center mb-4">
              <School className="w-6 h-6" />
            </div>
            <h3 className="font-headline text-base font-bold text-on-surface mb-2">
              2. Academic Labs
            </h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Faculty mentors and student researchers at IIT (ISM) Dhanbad, BIT Mesra, NIT Jamshedpur, and BAU engineer low-cost, context-specific prototypes.
            </p>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/20 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-xl bg-tertiary-fixed/60 text-tertiary flex items-center justify-center mb-4">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="font-headline text-base font-bold text-on-surface mb-2">
              3. The Government
            </h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              District administrations review field feasibility, disburse state seed capital, and scale certified solutions into department procurement schemes.
            </p>
          </div>
        </div>
      </div>

      {/* Strategic Objectives */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-primary block">
            Our Mandate
          </span>
          <h2 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface leading-snug">
            Empowering Every District with Technology-Driven Solutions
          </h2>
          <div className="space-y-3">
            {objectives.map((obj, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed font-medium">
                  {obj}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link to="/submit-challenge">
              <Button variant="primary" size="md" iconRight={ArrowRight}>
                Submit a Local Challenge
              </Button>
            </Link>
          </div>
        </div>

        {/* Stakeholder Organizations Box */}
        <div className="bg-surface-container-low border border-outline-variant/30 rounded-3xl p-8 space-y-4">
          <h3 className="font-headline text-base font-bold text-primary mb-2">
            Key Institutional Stakeholders
          </h3>
          <div className="space-y-3">
            {stakeholders.map((s, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/30 flex items-start gap-3"
              >
                <Globe className="w-4 h-4 text-secondary shrink-0 mt-1" />
                <div>
                  <div className="text-xs font-bold text-on-surface">{s.name}</div>
                  <div className="text-[11px] text-on-surface-variant mt-0.5">{s.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
