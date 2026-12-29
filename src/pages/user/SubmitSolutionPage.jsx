import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePortal } from '../../context/PortalContext';
import Button from '../../components/common/Button';
import ImageUpload from '../../components/common/ImageUpload';
import { Lightbulb, Building2, Users, FileText, Upload, CheckCircle2, ArrowRight } from 'lucide-react';

export default function SubmitSolutionPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { currentUser } = useAuth();
  const { challenges, addSolution } = usePortal();

  const preselectedChallengeId = searchParams.get('challengeId') || challenges[0]?.id || '';

  const [formData, setFormData] = useState({
    challengeId: preselectedChallengeId,
    title: '',
    institution: currentUser?.institution || 'Birla Institute of Technology (BIT) Mesra',
    department: currentUser?.department || 'Department of Applied Sciences',
    leadAuthor: currentUser?.name || 'Researcher',
    teamMembers: `${currentUser?.name || 'Researcher'} (Lead), 2 Research Scholars`,
    trl: 'TRL 5 - Component Validated in Relevant Environment',
    budgetEstimate: '₹2,50,000 for Prototype Demonstration',
    summary: '',
    technicalApproach: '',
    readiness: 'Bench-scale prototype tested. Ready for pilot field deployment.',
    attachment: null
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const selectedChallenge = challenges.find((c) => c.id === formData.challengeId);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Please enter a solution title.';
    if (!formData.summary.trim() || formData.summary.length < 30) {
      newErrors.summary = 'Please provide an executive summary of at least 30 characters.';
    }
    if (!formData.technicalApproach.trim()) {
      newErrors.technicalApproach = 'Please describe the technical architecture.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const created = addSolution({
        ...formData,
        challengeTitle: selectedChallenge?.title || 'Societal Problem',
        teamMembers: formData.teamMembers.split(',').map((m) => m.trim())
      });
      setLoading(false);
      navigate(`/solutions/${created.id}`);
    }, 500);
  };

  return (
    <div className="py-10 px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto w-full">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed/50 border border-secondary-fixed text-secondary text-xs font-semibold mb-2">
          <Lightbulb className="w-3.5 h-3.5" />
          <span>Research & Innovation Incubation Call</span>
        </div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-primary">
          Submit Innovation Proposal / Solution
        </h1>
        <p className="text-xs sm:text-sm text-on-surface-variant mt-1 max-w-2xl leading-relaxed">
          Propose a technical or grassroots solution to an active societal challenge. Shortlisted proposals are reviewed by state evaluation panels for seed grant approval.
        </p>
      </div>

      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-outline-variant/30 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Target Challenge Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Select Addressed Challenge *
            </label>
            <select
              value={formData.challengeId}
              onChange={(e) => setFormData({ ...formData, challengeId: e.target.value })}
              className="w-full text-xs font-semibold p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
            >
              {challenges.map((c) => (
                <option key={c.id} value={c.id}>
                  [{c.id}] {c.title} ({c.district})
                </option>
              ))}
            </select>
          </div>

          {/* Solution Title */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Solution Title / Project Name *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. EcoBriquette: Decentralized Waste Compactor for Rural SHGs"
              className="w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
            />
            {errors.title && <p className="text-xs text-error mt-1">{errors.title}</p>}
          </div>

          {/* Institution & Department */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                Affiliated Institution / University *
              </label>
              <input
                type="text"
                value={formData.institution}
                onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                Department / Incubation Cell
              </label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
              />
            </div>
          </div>

          {/* Lead Author & Team Members */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                Lead Researcher / Innovator
              </label>
              <input
                type="text"
                value={formData.leadAuthor}
                onChange={(e) => setFormData({ ...formData, leadAuthor: e.target.value })}
                className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                Team Members (Comma separated)
              </label>
              <input
                type="text"
                value={formData.teamMembers}
                onChange={(e) => setFormData({ ...formData, teamMembers: e.target.value })}
                className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
              />
            </div>
          </div>

          {/* TRL & Budget */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                Technology Readiness Level (TRL)
              </label>
              <select
                value={formData.trl}
                onChange={(e) => setFormData({ ...formData, trl: e.target.value })}
                className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
              >
                <option>TRL 3 - Analytical & Experimental Proof of Concept</option>
                <option>TRL 4 - Component Validated in Laboratory</option>
                <option>TRL 5 - Component Validated in Relevant Environment</option>
                <option>TRL 6 - Prototype Deployed in Operational Environment</option>
                <option>TRL 7 - Demonstration in Field Conditions</option>
                <option>TRL 8 - Complete and Qualified System</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                Estimated Pilot Budget / Grant Requirement
              </label>
              <input
                type="text"
                value={formData.budgetEstimate}
                onChange={(e) => setFormData({ ...formData, budgetEstimate: e.target.value })}
                placeholder="e.g. ₹3,00,000"
                className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
              />
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Executive Abstract *
            </label>
            <textarea
              rows={3}
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              placeholder="Provide a concise 3-4 sentence overview of what your technology does and how it solves the selected problem..."
              className="w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
            />
            {errors.summary && <p className="text-xs text-error mt-1">{errors.summary}</p>}
          </div>

          {/* Technical Architecture */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Technical Architecture & Field Deployment Method *
            </label>
            <textarea
              rows={5}
              value={formData.technicalApproach}
              onChange={(e) => setFormData({ ...formData, technicalApproach: e.target.value })}
              placeholder="Describe materials, engineering specs, power requirements, community maintenance plan, and safety certifications..."
              className="w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
            />
            {errors.technicalApproach && (
              <p className="text-xs text-error mt-1">{errors.technicalApproach}</p>
            )}
          </div>

          {/* Technical Drawing & Lab Report Upload Component */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Technical Drawing / Lab Test Reports (PDF / Images)
            </label>
            <ImageUpload
              label="Upload Technical Drawing / Lab Test Reports (PDF / Image)"
              description="Attach patent documents, spectroscopy graphs, CAD files, or field test reports (Max 25MB)."
              accept="image/jpeg,image/png,image/webp,application/pdf"
              maxSizeMB={25}
              onUpload={(file, previewUrl) => {
                setFormData((prev) => ({
                  ...prev,
                  attachment: {
                    name: file.name,
                    size: file.size,
                    type: file.type,
                    url: previewUrl
                  }
                }));
              }}
              onRemove={() => {
                setFormData((prev) => ({
                  ...prev,
                  attachment: null
                }));
              }}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-outline-variant/30">
            <Button type="button" variant="ghost" size="md" onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              iconRight={CheckCircle2}
            >
              Submit Innovation Proposal
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
