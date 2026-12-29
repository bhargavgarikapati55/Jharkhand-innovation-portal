import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/layout/Sidebar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { usePortal } from '../../context/PortalContext';
import { useToast } from '../../context/ToastContext';
import { JHARKHAND_DISTRICTS } from '../../data/districts';
import { PARTNER_UNIVERSITIES } from '../../data/universities';
import { 
  FolderGit2, Filter, Download, Eye, CheckCircle2, 
  Building2, MapPin, Search 
} from 'lucide-react';

export default function ChallengeManagementPage() {
  const { challenges, updateChallengeStatus } = usePortal();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Assignment Modal
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [targetChallenge, setTargetChallenge] = useState(null);
  const [selectedUniv, setSelectedUniv] = useState(PARTNER_UNIVERSITIES[0]?.name);

  const filtered = challenges.filter((c) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      if (!c.title.toLowerCase().includes(q) && !c.id.toLowerCase().includes(q)) return false;
    }
    if (districtFilter !== 'all' && c.district !== districtFilter) return false;
    if (statusFilter !== 'all' && c.status !== statusFilter) return false;
    return true;
  });

  const handleAssignSubmit = (e) => {
    e.preventDefault();
    setAssignModalOpen(false);
    updateChallengeStatus(targetChallenge.id, 'in_progress');
    showToast(`Challenge #${targetChallenge.id} officially assigned to ${selectedUniv}!`, 'success');
  };

  const exportCSV = () => {
    showToast('Exporting 12,410 statewide challenges to CSV... (Demonstration download)', 'info');
  };

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <Sidebar />

        <div className="flex-1 w-full space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="font-headline text-2xl font-bold text-primary">
                State Challenge Management & Triage
              </h1>
              <p className="text-xs text-on-surface-variant">
                Evaluate community problem logs, verify ground authenticity, and assign to research universities.
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={exportCSV} icon={Download}>
              Export Registry (CSV)
            </Button>
          </div>

          {/* Filters Toolbar */}
          <div className="glass-card rounded-2xl p-4 border border-outline-variant/30 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex-1 min-w-[240px]">
              <div className="relative flex items-center">
                <Search className="absolute left-3 w-4 h-4 text-on-surface-variant" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by tracking ID or keyword..."
                  className="w-full text-xs font-medium pl-9 pr-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="text-xs font-medium bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-on-surface focus:outline-none focus:border-secondary"
              >
                <option value="all">All Districts</option>
                {JHARKHAND_DISTRICTS.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-xs font-medium bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-on-surface focus:outline-none focus:border-secondary"
              >
                <option value="all">All Statuses</option>
                <option value="submitted">Submitted</option>
                <option value="under_review">Under Review</option>
                <option value="active">Active</option>
                <option value="in_progress">In Progress</option>
                <option value="solved">Solved</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant/30 text-on-surface-variant uppercase tracking-wider font-semibold">
                    <th className="py-3.5 px-4">Tracking ID & Title</th>
                    <th className="py-3.5 px-4">District</th>
                    <th className="py-3.5 px-4">Urgency</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4">Solutions</th>
                    <th className="py-3.5 px-4 text-right">Admin Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {filtered.map((c) => (
                    <tr key={c.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="py-3.5 px-4 max-w-xs">
                        <span className="font-mono font-bold text-secondary text-[11px] block">
                          {c.id}
                        </span>
                        <Link
                          to={`/challenges/${c.id}`}
                          className="font-bold text-on-surface hover:text-primary transition-colors line-clamp-1"
                        >
                          {c.title}
                        </Link>
                        <span className="text-[10px] text-on-surface-variant">
                          By {c.submittedBy} • {c.submittedDate}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 font-medium text-on-surface">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-secondary" />
                          <span>{c.district}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="uppercase text-[10px] font-bold text-error">
                          {c.urgency}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <Badge variant="primary" size="sm">
                          {c.statusLabel}
                        </Badge>
                      </td>

                      <td className="py-3.5 px-4 font-bold text-secondary">
                        {c.solutionsCount}
                      </td>

                      <td className="py-3.5 px-4 text-right space-x-2">
                        <button
                          onClick={() => {
                            setTargetChallenge(c);
                            setAssignModalOpen(true);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-secondary text-white text-[11px] font-semibold hover:bg-secondary/90 transition-colors"
                        >
                          Assign Lab
                        </button>
                        <button
                          onClick={() => updateChallengeStatus(c.id, 'solved')}
                          className="px-2.5 py-1 rounded-lg bg-primary text-white text-[11px] font-semibold hover:bg-primary-container transition-colors"
                        >
                          Mark Solved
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

      {/* University Assignment Modal */}
      <Modal
        isOpen={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        title={`Assign Lab to #${targetChallenge?.id}`}
      >
        <form onSubmit={handleAssignSubmit} className="space-y-4">
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Assign this verified challenge to an accredited university incubation cell to start prototyping and field trials.
          </p>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
              Select University Partner
            </label>
            <select
              value={selectedUniv}
              onChange={(e) => setSelectedUniv(e.target.value)}
              className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
            >
              {PARTNER_UNIVERSITIES.map((u) => (
                <option key={u.id} value={u.name}>
                  {u.name} ({u.focusAreas[0]})
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 rounded-xl bg-secondary-fixed/40 border border-secondary-fixed text-xs text-on-secondary-fixed-variant">
            Notification will be sent to the university nodal faculty lead to formulate an R&D proposal.
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" size="sm" onClick={() => setAssignModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Confirm Assignment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
