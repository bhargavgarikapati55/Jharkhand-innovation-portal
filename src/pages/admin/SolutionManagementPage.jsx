import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/layout/Sidebar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { usePortal } from '../../context/PortalContext';
import { useToast } from '../../context/ToastContext';
import { 
  Lightbulb, Award, CheckCircle2, Eye, Building2, 
  MessageSquare, FileText, Send 
} from 'lucide-react';

export default function SolutionManagementPage() {
  const { solutions, updateSolutionStatus } = usePortal();
  const { showToast } = useToast();

  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState(null);
  const [statusChoice, setStatusChoice] = useState('pilot_approved');
  const [feedbackText, setFeedbackText] = useState('');

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    setFeedbackModalOpen(false);
    updateSolutionStatus(selectedSolution.id, statusChoice, feedbackText);
    showToast(`Evaluation recorded for #${selectedSolution.id}!`, 'success');
    setFeedbackText('');
  };

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <Sidebar />

        <div className="flex-1 w-full space-y-6">
          <div>
            <h1 className="font-headline text-2xl font-bold text-primary">
              Solution & Proposal Appraisal
            </h1>
            <p className="text-xs text-on-surface-variant">
              State technical committee review board for awarding pilot grants and certifying technologies.
            </p>
          </div>

          <div className="space-y-4">
            {solutions.map((sol) => (
              <div
                key={sol.id}
                className="glass-card rounded-2xl p-6 border border-outline-variant/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-secondary bg-secondary-fixed/50 px-2.5 py-0.5 rounded-full">
                      {sol.id}
                    </span>
                    <Badge variant="primary" size="sm">
                      {sol.statusLabel}
                    </Badge>
                    <span className="text-[11px] font-semibold text-primary bg-primary-fixed/40 px-2 py-0.5 rounded-full">
                      {sol.trl}
                    </span>
                  </div>

                  <Link to={`/solutions/${sol.id}`}>
                    <h3 className="font-headline text-base font-bold text-on-surface hover:text-secondary transition-colors">
                      {sol.title}
                    </h3>
                  </Link>

                  <div className="text-xs text-on-surface-variant">
                    <strong className="text-primary">Solves: </strong>
                    <span>{sol.challengeTitle}</span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-on-surface-variant font-medium pt-1">
                    <span className="flex items-center gap-1 text-primary font-bold">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{sol.institution}</span>
                    </span>
                    <span>•</span>
                    <span>Budget: <strong>{sol.budgetEstimate}</strong></span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
                  <Link to={`/solutions/${sol.id}`} className="w-full sm:w-auto">
                    <Button variant="ghost" size="sm" className="w-full" icon={Eye}>
                      View
                    </Button>
                  </Link>

                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full sm:w-auto"
                    onClick={() => {
                      setSelectedSolution(sol);
                      setFeedbackModalOpen(true);
                    }}
                    icon={Award}
                  >
                    Evaluate
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Evaluator Appraisal Modal */}
      <Modal
        isOpen={feedbackModalOpen}
        onClose={() => setFeedbackModalOpen(false)}
        title={`Appraise Proposal #${selectedSolution?.id}`}
      >
        <form onSubmit={handleReviewSubmit} className="space-y-4">
          <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs">
            <span className="font-bold text-primary block mb-0.5">{selectedSolution?.title}</span>
            <span className="text-on-surface-variant">{selectedSolution?.institution}</span>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Appraisal Determination
            </label>
            <select
              value={statusChoice}
              onChange={(e) => setStatusChoice(e.target.value)}
              className="w-full text-xs font-semibold p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
            >
              <option value="pilot_approved">Approve Phase-1 Pilot Grant (Disburse Seed Capital)</option>
              <option value="shortlisted">Shortlist for Technical Defense & Presentation</option>
              <option value="deployed">Certify as Qualified for Statewide Scaling</option>
              <option value="under_review">Request Additional Lab Validation Reports</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Evaluator Recommendation & Committee Remarks
            </label>
            <textarea
              rows={4}
              required
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Detail technical merits, rural deployment feasibility, and safety stipulations..."
              className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" size="sm" onClick={() => setFeedbackModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" iconRight={Send}>
              Submit Official Appraisal
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
