import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePortal } from '../../context/PortalContext';
import Sidebar from '../../components/layout/Sidebar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import ChallengeTracker from '../../components/challenges/ChallengeTracker';
import ConfirmationDialog from '../../components/common/ConfirmationDialog';
import { useToast } from '../../context/ToastContext';
import { PlusCircle, Eye, Trash2, Edit3, ExternalLink, MapPin, Lightbulb, Activity } from 'lucide-react';

export default function MyChallengesPage() {
  const { currentUser } = useAuth();
  const { challenges } = usePortal();
  const { showToast } = useToast();

  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [trackingChallenge, setTrackingChallenge] = useState(null);

  // Filter challenges submitted by user or display active user submissions
  const myChallenges = challenges.filter((c) => {
    if (currentUser?.role === 'admin') return true;
    if (!currentUser) return false;
    return (
      (c.submittedBy && c.submittedBy === currentUser.name) ||
      (c.submitted_by && c.submitted_by === currentUser.id) ||
      (c.submitted_by_name && c.submitted_by_name === currentUser.name) ||
      (c.submittedByEmail && c.submittedByEmail === currentUser.email)
    );
  });

  const confirmDelete = () => {
    showToast(`Challenge #${deleteTargetId} archived successfully.`, 'info');
    setDeleteTargetId(null);
  };

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <Sidebar />

        <div className="flex-1 w-full space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="font-headline text-2xl font-bold text-primary">
                My Submitted Challenges
              </h1>
              <p className="text-xs text-on-surface-variant">
                Manage and track societal issues logged under your citizen/official profile.
              </p>
            </div>
            <Link to="/submit-challenge">
              <Button variant="primary" size="sm" icon={PlusCircle}>
                New Challenge
              </Button>
            </Link>
          </div>

          {myChallenges.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center">
              <p className="text-sm text-on-surface-variant mb-4">
                You have not registered any challenges yet.
              </p>
              <Link to="/submit-challenge">
                <Button variant="primary" size="sm">Submit a Problem</Button>
              </Link>
            </div>
          ) : (
            <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-outline-variant/30 text-on-surface-variant uppercase tracking-wider font-semibold">
                      <th className="py-3.5 px-4">Tracking ID & Title</th>
                      <th className="py-3.5 px-4">District</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Solutions</th>
                      <th className="py-3.5 px-4">Upvotes</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/20">
                    {myChallenges.map((c) => (
                      <tr key={c.id} className="hover:bg-surface-container-low transition-colors">
                        <td className="py-4 px-4 max-w-xs">
                          <button
                            type="button"
                            onClick={() => setTrackingChallenge(c)}
                            className="font-mono font-bold text-secondary text-[11px] block hover:underline text-left cursor-pointer"
                            title="Click to view resolution pipeline"
                          >
                            {c.id}
                          </button>
                          <Link
                            to={`/challenges/${c.id}`}
                            className="font-bold text-on-surface hover:text-primary transition-colors line-clamp-1"
                          >
                            {c.title}
                          </Link>
                          <span className="text-[10px] text-on-surface-variant block mt-0.5">
                            {c.submittedDate}
                          </span>
                        </td>

                        <td className="py-4 px-4 font-medium text-on-surface">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-secondary" />
                            <span>{c.district}</span>
                          </span>
                        </td>

                        <td className="py-4 px-4">
                          <Badge
                            variant={
                              c.status === 'solved'
                                ? 'success'
                                : c.status === 'in_progress'
                                ? 'warning'
                                : 'primary'
                            }
                            size="sm"
                          >
                            {c.statusLabel}
                          </Badge>
                        </td>

                        <td className="py-4 px-4 font-semibold text-on-surface">
                          <span className="flex items-center gap-1 text-secondary">
                            <Lightbulb className="w-3.5 h-3.5" />
                            <span>{c.solutionsCount}</span>
                          </span>
                        </td>

                        <td className="py-4 px-4 font-bold text-primary">
                          {c.upvotes}
                        </td>

                        <td className="py-4 px-4 text-right space-x-1.5 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setTrackingChallenge(c)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold text-secondary bg-secondary-fixed/40 hover:bg-secondary-fixed transition-colors"
                            title="Track Resolution Status"
                          >
                            <Activity className="w-3 h-3" />
                            <span>Track Status</span>
                          </button>
                          <Link
                            to={`/challenges/${c.id}`}
                            className="inline-flex p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors align-middle"
                            title="View challenge"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => alert(`Opening edit draft for #${c.id}...`)}
                            className="inline-flex p-1.5 rounded-lg text-on-surface-variant hover:text-secondary hover:bg-surface-container transition-colors align-middle"
                            title="Edit details"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteTargetId(c.id)}
                            className="inline-flex p-1.5 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/30 transition-colors align-middle"
                            title="Archive / Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Challenge Resolution Pipeline Modal */}
      {trackingChallenge && (
        <Modal
          isOpen={!!trackingChallenge}
          onClose={() => setTrackingChallenge(null)}
          title={`Resolution Tracker: #${trackingChallenge.id}`}
          size="lg"
        >
          <div className="space-y-6">
            <div>
              <h4 className="font-headline text-base font-bold text-primary mb-1">
                {trackingChallenge.title}
              </h4>
              <div className="flex flex-wrap items-center gap-3 text-xs text-on-surface-variant">
                <span>District: <strong>{trackingChallenge.district}</strong></span>
                <span>•</span>
                <span>Status: <strong className="text-secondary">{trackingChallenge.statusLabel || trackingChallenge.status}</strong></span>
                <span>•</span>
                <span>Logged: {trackingChallenge.submittedDate}</span>
              </div>
            </div>

            <ChallengeTracker timeline={trackingChallenge.timeline || [
              { step: "Submitted", date: trackingChallenge.submittedDate || 'Recently', done: true },
              { step: "Admin Verification", date: trackingChallenge.status === 'submitted' ? 'Under Review' : 'Completed', done: trackingChallenge.status !== 'submitted' },
              { step: "AI Lab Matching", date: ['active', 'in_progress', 'solved'].includes(trackingChallenge.status) ? 'Active' : 'Queued', done: ['active', 'in_progress', 'solved'].includes(trackingChallenge.status) },
              { step: "Solutions Evaluation", date: ['in_progress', 'solved'].includes(trackingChallenge.status) ? 'Active' : 'Upcoming', done: ['in_progress', 'solved'].includes(trackingChallenge.status) },
              { step: "Pilot Implementation", date: trackingChallenge.status === 'solved' ? 'Resolved' : 'Pending', done: trackingChallenge.status === 'solved' }
            ]} />

            <div className="flex items-center justify-between pt-3 border-t border-outline-variant/30">
              <Link
                to={`/challenges/${trackingChallenge.id}`}
                className="text-xs font-bold text-secondary hover:underline flex items-center gap-1.5"
                onClick={() => setTrackingChallenge(null)}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Full Challenge Details &rarr;</span>
              </Link>
              <Button variant="primary" size="sm" onClick={() => setTrackingChallenge(null)}>
                Close Tracker
              </Button>
            </div>
          </div>
        </Modal>
      )}

      <ConfirmationDialog
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={confirmDelete}
        title="Archive Challenge"
        message="Are you sure you want to archive this challenge submission? It will be unlisted from active research matching."
        confirmLabel="Archive"
        isDestructive
      />
    </div>
  );
}
