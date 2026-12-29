import React from 'react';
import { 
  TrendingUp, Award, Users, CheckCircle2, Download, 
  MapPin, Lightbulb, ShieldCheck, HeartPulse, Droplets, Sprout
} from 'lucide-react';
import Button from '../../components/common/Button';

export default function ImpactPage() {
  const caseStudies = [
    {
      title: "Point-of-Care Sickle Cell Diagnostic Kit in Ranchi & Khunti",
      partner: "AIIMS Deoghar & BIT Mesra",
      impact: "50,000+ tribal youth screened in 4 months at under ₹50 per test.",
      desc: "Previously, genetic screening required sending blood vials to central labs with weeks of delay. The on-device smartphone microfluidic strip reduced turnaround to 3 minutes.",
      category: "Healthcare",
      icon: HeartPulse
    },
    {
      title: "Low-Pressure Gravity Drip Irrigation for Plateau Slopes",
      partner: "Birsa Agricultural University (BAU)",
      impact: "1,400 smallholder farmer households achieved a second rabi crop.",
      desc: "By designing silt-tolerant micro-emitters tailored for shallow rainwater ponds (Dobhas), farmers in Palamu reduced diesel pumping costs by 80%.",
      category: "Agri-Tech",
      icon: Sprout
    },
    {
      title: "Decentralized Ceramic Bauxite Fluoride Filters in Tisri",
      partner: "IIT (ISM) Dhanbad",
      impact: "14 rural schools equipped with zero-electricity pure water filtration.",
      desc: "Fluoride contamination dropped from 6.8 mg/L to safe potable limits (< 0.9 mg/L), drastically reducing skeletal fluorosis symptoms in elementary children.",
      category: "Clean Water",
      icon: Droplets
    }
  ];

  const districtMetrics = [
    { district: "Ranchi", challenges: 1420, solutions: 84, grant: "₹2.8 Cr" },
    { district: "Dhanbad", challenges: 980, solutions: 62, grant: "₹1.9 Cr" },
    { district: "East Singhbhum", challenges: 890, solutions: 55, grant: "₹1.7 Cr" },
    { district: "Palamu", challenges: 760, solutions: 48, grant: "₹1.4 Cr" },
    { district: "Khunti", challenges: 640, solutions: 42, grant: "₹1.2 Cr" },
    { district: "Deoghar", challenges: 590, solutions: 39, grant: "₹1.1 Cr" }
  ];

  return (
    <div className="py-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/50 border border-primary-fixed text-primary text-xs font-semibold">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Measurable Socio-Economic Results</span>
        </div>
        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
          Statewide Impact & Case Studies
        </h1>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          Tracking the real-world transformation driven by citizen engagement and university research incubation across Jharkhand.
        </p>
      </div>

      {/* High-Level Impact Metrics Banner */}
      <div className="emerald-gradient text-on-primary rounded-3xl p-8 sm:p-12 shadow-xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <div className="font-headline text-3xl sm:text-4xl md:text-5xl font-extrabold mb-1">
              12,400+
            </div>
            <p className="text-xs sm:text-sm text-primary-fixed font-semibold uppercase tracking-wider">
              Challenges Registered
            </p>
          </div>
          <div>
            <div className="font-headline text-3xl sm:text-4xl md:text-5xl font-extrabold mb-1">
              182
            </div>
            <p className="text-xs sm:text-sm text-primary-fixed font-semibold uppercase tracking-wider">
              Pilots Deployed
            </p>
          </div>
          <div>
            <div className="font-headline text-3xl sm:text-4xl md:text-5xl font-extrabold mb-1">
              ₹14.5 Cr
            </div>
            <p className="text-xs sm:text-sm text-primary-fixed font-semibold uppercase tracking-wider">
              State Seed Grants
            </p>
          </div>
          <div>
            <div className="font-headline text-3xl sm:text-4xl md:text-5xl font-extrabold mb-1">
              2.4 Lakh
            </div>
            <p className="text-xs sm:text-sm text-primary-fixed font-semibold uppercase tracking-wider">
              Lives Positively Impacted
            </p>
          </div>
        </div>
      </div>

      {/* Case Studies */}
      <div>
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary mb-1 block">
            Success Stories
          </span>
          <h2 className="font-headline text-2xl font-bold text-on-surface">
            From Community Problem to Field Success
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((cs, idx) => {
            const Icon = cs.icon;
            return (
              <div
                key={idx}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between hover:shadow-hover hover:-translate-y-1 transition-all"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary-fixed/60 text-primary flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block mb-1">
                    {cs.category}
                  </span>
                  <h3 className="font-headline text-base font-bold text-on-surface mb-2 leading-snug">
                    {cs.title}
                  </h3>
                  <div className="text-xs text-primary font-bold mb-3">
                    Developed by: {cs.partner}
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                    {cs.desc}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs font-semibold text-primary">
                  Outcome: {cs.impact}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* District Innovation Index Table */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h3 className="font-headline text-lg font-bold text-primary">
              District Innovation Index
            </h3>
            <p className="text-xs text-on-surface-variant">
              Triage volume and seed grant allocation across top district nodal hubs.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            icon={Download}
            onClick={() => alert('Downloading Jharkhand Annual Innovation Report 2024-25...')}
          >
            Download State Report (PDF)
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-outline-variant/30 text-on-surface-variant uppercase tracking-wider font-semibold">
                <th className="py-3 px-4">District</th>
                <th className="py-3 px-4">Challenges Logged</th>
                <th className="py-3 px-4">Solutions Accepted</th>
                <th className="py-3 px-4">State Grant Allocated</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20">
              {districtMetrics.map((row) => (
                <tr key={row.district} className="hover:bg-surface-container-low transition-colors">
                  <td className="py-3.5 px-4 font-bold text-on-surface flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-secondary" />
                    <span>{row.district}</span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-on-surface">{row.challenges}</td>
                  <td className="py-3.5 px-4 font-semibold text-primary">{row.solutions}</td>
                  <td className="py-3.5 px-4 font-semibold text-secondary">{row.grant}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-primary-fixed/60 text-primary border border-primary-fixed">
                      Active Deployment
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
