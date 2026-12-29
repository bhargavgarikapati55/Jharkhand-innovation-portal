import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/layout/Sidebar';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { usePortal } from '../../context/PortalContext';
import { 
  BarChart3, FolderGit2, Lightbulb, Users, Award, 
  ArrowRight, ShieldCheck, CheckCircle2, Clock, MapPin, Building2
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { challenges, solutions, updateChallengeStatus } = usePortal();

  const pendingChallenges = challenges.slice(0, 4);

  // Mock monthly trends for SVG chart
  const monthlyData = [
    { month: 'Jun', count: 420 },
    { month: 'Jul', count: 580 },
    { month: 'Aug', count: 710 },
    { month: 'Sep', count: 890 },
    { month: 'Oct', count: 1120 },
    { month: 'Nov', count: 1450 }
  ];

  const maxCount = 1500;

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <Sidebar />

        <div className="flex-1 w-full space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/60 text-primary text-xs font-bold mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>State Innovation Directorate • Executive Overview</span>
              </div>
              <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                Jharkhand Innovation Council Portal
              </h1>
              <p className="text-xs text-on-surface-variant">
                Statewide challenge triage, university lab assignments, and seed grant appraisals.
              </p>
            </div>

            <div className="flex gap-2">
              <Link to="/admin/challenges">
                <Button variant="primary" size="sm">Manage Challenges</Button>
              </Link>
              <Link to="/admin/solutions">
                <Button variant="outline" size="sm">Evaluate Solutions</Button>
              </Link>
            </div>
          </div>

          {/* High Level Key Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              icon={FolderGit2}
              value="12,410"
              label="Total Challenges"
              subtext="3,240 active triage"
              iconColor="text-primary"
            />
            <StatCard
              icon={Lightbulb}
              value="650"
              label="Solutions Proposed"
              subtext="182 approved pilots"
              iconColor="text-secondary"
            />
            <StatCard
              icon={Building2}
              value="45"
              label="University Labs"
              subtext="Across all 24 districts"
              iconColor="text-tertiary-container"
            />
            <StatCard
              icon={Award}
              value="₹14.5 Cr"
              label="Seed Capital"
              subtext="Disbursed 2024-25"
              iconColor="text-primary"
            />
          </div>

          {/* Visual Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Monthly Trend Bar Chart */}
            <div className="glass-card rounded-2xl p-6 border border-outline-variant/30">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-headline text-sm font-bold text-on-surface">
                    Monthly Challenge Inflow
                  </h3>
                  <span className="text-[11px] text-on-surface-variant">
                    Recent 6 months submission growth
                  </span>
                </div>
                <span className="text-xs font-bold text-primary bg-primary-fixed/60 px-2.5 py-1 rounded-full">
                  +34% MoM
                </span>
              </div>

              {/* Bar visualization */}
              <div className="flex items-end justify-between gap-3 h-44 pt-4 border-b border-outline-variant/30">
                {monthlyData.map((d) => {
                  const heightPercent = Math.round((d.count / maxCount) * 100);
                  return (
                    <div key={d.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                      <div className="text-[10px] font-bold text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                        {d.count}
                      </div>
                      <div
                        className="w-full max-w-[36px] bg-primary group-hover:bg-secondary rounded-t-lg transition-all duration-300"
                        style={{ height: `${heightPercent}%` }}
                      />
                      <span className="text-[11px] font-semibold text-on-surface-variant">
                        {d.month}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sector Breakdown */}
            <div className="glass-card rounded-2xl p-6 border border-outline-variant/30 space-y-4">
              <h3 className="font-headline text-sm font-bold text-on-surface">
                Sectoral Allocation & Triage Volume
              </h3>

              <div className="space-y-3 pt-2 text-xs">
                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-on-surface">Agri-Tech & Irrigation</span>
                    <span className="font-bold text-primary">35% (4,340)</span>
                  </div>
                  <div className="w-full bg-surface-container rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '35%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-on-surface">Water & Fluoride Remediation</span>
                    <span className="font-bold text-secondary">28% (3,470)</span>
                  </div>
                  <div className="w-full bg-surface-container rounded-full h-2">
                    <div className="bg-secondary h-2 rounded-full" style={{ width: '28%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-on-surface">Rural Healthcare & Diagnostics</span>
                    <span className="font-bold text-tertiary-container">20% (2,480)</span>
                  </div>
                  <div className="w-full bg-surface-container rounded-full h-2">
                    <div className="bg-tertiary-fixed-dim h-2 rounded-full" style={{ width: '20%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-on-surface">Tribal Forest Economy & Lac</span>
                    <span className="font-bold text-on-surface">17% (2,120)</span>
                  </div>
                  <div className="w-full bg-surface-container rounded-full h-2">
                    <div className="bg-outline h-2 rounded-full" style={{ width: '17%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pending Triage Queue Table */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-headline text-base font-bold text-primary">
                  Immediate Appraisal Queue
                </h3>
                <p className="text-xs text-on-surface-variant">
                  Submissions requiring committee appraisal and academic assignment.
                </p>
              </div>
              <Link to="/admin/challenges" className="text-xs font-bold text-secondary hover:underline">
                View All Pending ({challenges.length})
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-outline-variant/30 text-on-surface-variant uppercase tracking-wider font-semibold">
                    <th className="py-3 px-3">Tracking ID</th>
                    <th className="py-3 px-3">Challenge Title</th>
                    <th className="py-3 px-3">District</th>
                    <th className="py-3 px-3">Urgency</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Triage Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {pendingChallenges.map((c) => (
                    <tr key={c.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-secondary">
                        {c.id}
                      </td>
                      <td className="py-3 px-3 font-semibold text-on-surface max-w-xs truncate">
                        {c.title}
                      </td>
                      <td className="py-3 px-3 font-medium text-on-surface">
                        {c.district}
                      </td>
                      <td className="py-3 px-3">
                        <span className="uppercase text-[10px] font-bold text-error">
                          {c.urgency}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <Badge variant="primary" size="sm">
                          {c.statusLabel}
                        </Badge>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          onClick={() => updateChallengeStatus(c.id, 'in_progress')}
                          className="px-2.5 py-1 rounded-lg bg-primary text-white text-[11px] font-bold hover:bg-primary-container transition-colors"
                        >
                          Approve Pilot
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
