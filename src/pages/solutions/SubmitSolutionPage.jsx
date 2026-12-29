import React, { useState } from 'react';
import { useNavigate, useParams, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePortal } from '../../context/PortalContext';
import Button from '../../components/common/Button';
import ImageUpload from '../../components/common/ImageUpload';
import { 
  Lightbulb, Building2, Users, FileText, Upload, CheckCircle2, 
  ArrowLeft, ArrowRight, IndianRupee, Clock, Target, Cpu, Sparkles 
} from 'lucide-react';

export default function SubmitSolutionPage() {
  const navigate = useNavigate();
  const { challengeId: urlChallengeId } = useParams();
  const [searchParams] = useSearchParams();
  const { currentUser } = useAuth();
  const { challenges, addSolution } = usePortal();

  const activeChallengeId = urlChallengeId || searchParams.get('challengeId') || challenges[0]?.id || '';

  const [formData, setFormData] = useState({
    challengeId: activeChallengeId,
    title: '',
    description: '',
    solutionApproach: '', // How does the solution solve the problem?
    technologyApproach: '', // Technology / Approach
    estimatedCost: '₹3,20,000',
    estimatedDuration: '4 months',
    expectedImpact: '',
    teamMembers: currentUser?.name ? `${currentUser.name} (Student Lead)` : 'Student Innovator (Lead)',
    supportingDocuments: [],
    images: []
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [createdSolution, setCreatedSolution] = useState(null);

  const selectedChallenge = challenges.find((c) => c.id === formData.challengeId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    // Required fields: Solution Title, Description, Estimated Cost, Estimated Duration
    if (!formData.title.trim()) newErrors.title = 'Solution Title is required.';
    if (!formData.description.trim() || formData.description.length < 20) {
      newErrors.description = 'Solution Description is required (at least 20 characters).';
    }
    if (!formData.estimatedCost.trim()) newErrors.estimatedCost = 'Estimated Cost is required.';
    if (!formData.estimatedDuration.trim()) newErrors.estimatedDuration = 'Estimated Duration is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const created = await addSolution({
        ...formData,
        challenge_id: selectedChallenge?.id || formData.challengeId,
        challengeTitle: selectedChallenge?.title || 'Societal Problem',
        institution: currentUser?.college || currentUser?.organization || 'University Innovation Lab',
        department: currentUser?.branch || 'Applied Science & Technology',
        leadAuthor: currentUser?.name || 'Student Innovator',
        technology: formData.technologyApproach || formData.solutionApproach || 'Applied Engineering',
        estimated_cost: formData.estimatedCost,
        estimated_duration: formData.estimatedDuration,
        expected_impact: formData.expectedImpact || 'Community-scale pilot with measurable benefits',
        document_url: formData.supportingDocuments?.[0]?.url || null,
        image_url: formData.images?.[0]?.url || null
      }, currentUser);

      setCreatedSolution(created);
      setSubmittedSuccess(true);
    } catch (err) {
      console.error('Error submitting solution:', err);
      setErrors({ form: err.message || 'Failed to submit solution. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (submittedSuccess && createdSolution) {
    return (
      <div className="py-16 px-margin-mobile md:px-margin-desktop max-w-2xl mx-auto w-full text-center">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-outline-variant/30 space-y-6 shadow-xl animate-fade-in">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-1">
              Submission Confirmed
            </span>
            <h1 className="font-headline text-2xl sm:text-3xl font-black text-on-surface">
              ✓ Solution submitted successfully
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto mt-2 leading-relaxed">
              Your innovation proposal has been registered under reference <strong>{createdSolution.id}</strong>.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 text-xs text-left space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-on-surface-variant font-medium">Status:</span>
              <span className="font-bold px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                Submitted
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-on-surface-variant font-medium">Target Challenge:</span>
              <span className="font-semibold text-on-surface truncate max-w-[260px]">
                {createdSolution.challengeTitle}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-on-surface-variant font-medium">Estimated Budget:</span>
              <span className="font-bold text-primary">{createdSolution.estimatedCost}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-on-surface-variant font-medium">Estimated Duration:</span>
              <span className="font-bold text-on-surface">{createdSolution.estimatedDuration}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link to={`/solutions/${createdSolution.id}`}>
              <Button variant="primary" size="md" iconRight={ArrowRight}>
                View Solution Details
              </Button>
            </Link>
            <Link to="/my-solutions">
              <Button variant="outline" size="md">
                Go to My Solutions
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto w-full">
      {/* Back Link */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs font-bold text-on-surface-variant hover:text-primary mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      {/* Page Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed/50 border border-secondary-fixed text-secondary text-xs font-semibold mb-2">
          <Lightbulb className="w-3.5 h-3.5" />
          <span>Student & Researcher Innovation Entry</span>
        </div>
        <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
          Submit Solution to Societal Challenge
        </h1>
        <p className="text-xs sm:text-sm text-on-surface-variant mt-1.5 max-w-2xl leading-relaxed">
          Propose an engineering prototype, scientific method, or grassroots approach to solve an active Jharkhand societal challenge.
        </p>
      </div>

      <div className="glass-card rounded-3xl p-6 sm:p-10 border border-outline-variant/30 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Target Challenge Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Target Challenge *
            </label>
            <select
              value={formData.challengeId}
              onChange={(e) => setFormData({ ...formData, challengeId: e.target.value })}
              className="w-full text-xs font-semibold p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
            >
              {challenges.filter(c => c.status !== 'rejected').map((c) => (
                <option key={c.id} value={c.id}>
                  [{c.id}] {c.title} ({c.district})
                </option>
              ))}
            </select>
            {selectedChallenge && (
              <div className="mt-2 p-3 rounded-xl bg-surface-container-lowest border border-outline-variant/20 text-xs text-on-surface-variant flex items-center justify-between">
                <span>District: <strong>{selectedChallenge.district}</strong> • Priority: <strong>{selectedChallenge.urgency}</strong></span>
                <Link to={`/challenges/${selectedChallenge.id}`} target="_blank" className="text-secondary font-bold hover:underline">
                  View Problem Statement
                </Link>
              </div>
            )}
          </div>

          {/* Solution Title (Required) */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Solution Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. EcoBriquette: Decentralized Agro-Plastic Hybrid Press"
              className={`w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border ${
                errors.title ? 'border-error' : 'border-outline-variant/40'
              } focus:bg-white focus:outline-none focus:border-secondary`}
            />
            {errors.title && <p className="text-xs text-error mt-1">{errors.title}</p>}
          </div>

          {/* Solution Description (Required) */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Solution Description *
            </label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Provide an overview of your proposed solution, its core mechanism, and why it is suitable for this specific community..."
              className={`w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border ${
                errors.description ? 'border-error' : 'border-outline-variant/40'
              } focus:bg-white focus:outline-none focus:border-secondary leading-relaxed`}
            />
            {errors.description && <p className="text-xs text-error mt-1">{errors.description}</p>}
          </div>

          {/* How does the solution solve the problem? */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              How does the solution solve the problem?
            </label>
            <textarea
              rows={3}
              value={formData.solutionApproach}
              onChange={(e) => setFormData({ ...formData, solutionApproach: e.target.value })}
              placeholder="Explain the step-by-step ground impact (e.g. by intercepting plastic waste at weekly markets and providing smokeless fuel to self-help groups)..."
              className="w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary leading-relaxed"
            />
          </div>

          {/* Technology / Approach */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Technology / Approach
            </label>
            <textarea
              rows={3}
              value={formData.technologyApproach}
              onChange={(e) => setFormData({ ...formData, technologyApproach: e.target.value })}
              placeholder="Detail the technical specifications, equipment, IoT sensors, chemical materials, software frameworks, or fabrication methods used..."
              className="w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary leading-relaxed"
            />
          </div>

          {/* Cost & Duration Row (Both Required) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                Estimated Cost (INR ₹) *
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-3.5 text-xs font-bold text-on-surface-variant">₹</span>
                <input
                  type="text"
                  value={formData.estimatedCost}
                  onChange={(e) => setFormData({ ...formData, estimatedCost: e.target.value })}
                  placeholder="e.g. ₹3,20,000"
                  className={`w-full text-xs font-medium pl-8 p-3.5 rounded-xl bg-surface-container-low border ${
                    errors.estimatedCost ? 'border-error' : 'border-outline-variant/40'
                  } focus:bg-white focus:outline-none focus:border-secondary`}
                />
              </div>
              {errors.estimatedCost && <p className="text-xs text-error mt-1">{errors.estimatedCost}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                Estimated Duration *
              </label>
              <input
                type="text"
                value={formData.estimatedDuration}
                onChange={(e) => setFormData({ ...formData, estimatedDuration: e.target.value })}
                placeholder="e.g. 4 months"
                className={`w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border ${
                  errors.estimatedDuration ? 'border-error' : 'border-outline-variant/40'
                } focus:bg-white focus:outline-none focus:border-secondary`}
              />
              {errors.estimatedDuration && <p className="text-xs text-error mt-1">{errors.estimatedDuration}</p>}
            </div>
          </div>

          {/* Expected Impact */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Expected Impact & Beneficiaries
            </label>
            <input
              type="text"
              value={formData.expectedImpact}
              onChange={(e) => setFormData({ ...formData, expectedImpact: e.target.value })}
              placeholder="e.g. Benefits 5,000 villagers, saves 40% fuel expense, eliminates 2 tons plastic monthly"
              className="w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
            />
          </div>

          {/* Team Members */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Team Members & Mentor
            </label>
            <input
              type="text"
              value={formData.teamMembers}
              onChange={(e) => setFormData({ ...formData, teamMembers: e.target.value })}
              placeholder="e.g. Aman Verma (Lead), Priya Kumari (Mech Eng), Dr. S. K. Roy (Faculty Mentor)"
              className="w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary"
            />
          </div>

          {/* Supporting Documents & Images */}
          <div className="pt-2 border-t border-outline-variant/20 space-y-4">
            <h3 className="font-headline text-xs font-bold text-on-surface-variant uppercase tracking-wider">
              Supporting Documents & Prototype Images
            </h3>

            <ImageUpload
              label="Upload CAD Drawing, Schematic, or Prototype Photo"
              description="Upload visual diagrams, test photos, or architecture drawings (Max 15MB)."
              accept="image/*,application/pdf"
              maxSizeMB={15}
              onUpload={(file, previewUrl) => {
                setFormData((prev) => ({
                  ...prev,
                  images: [{ name: file.name, url: previewUrl }]
                }));
              }}
              onRemove={() => {
                setFormData((prev) => ({ ...prev, images: [] }));
              }}
            />
          </div>

          {/* Submit Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-outline-variant/20">
            <div className="text-xs text-on-surface-variant">
              Initial status will be set to <strong className="text-on-surface">Under Review</strong> for evaluation.
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              iconRight={CheckCircle2}
              className="w-full sm:w-auto"
            >
              Submit Solution
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
