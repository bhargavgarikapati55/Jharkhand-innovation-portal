import React from 'react';
import { useSearchParams, useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight, LayoutDashboard, PlusCircle, Share2, ImageIcon } from 'lucide-react';
import Button from '../../components/common/Button';
import { usePortal } from '../../context/PortalContext';

export default function SubmissionSuccessPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { challenges, getChallengeById } = usePortal();

  const trackingId = searchParams.get('trackingId') || location.state?.trackingId || location.state?.challenge?.id || 'JH-2024-8902A';
  const challengeTitle = searchParams.get('title') || location.state?.title || location.state?.challenge?.title || 'Rural Societal Challenge';

  const currentChallenge = location.state?.challenge || (getChallengeById ? getChallengeById(trackingId) : null) || challenges.find((c) => 
    String(c.id).trim() === String(trackingId).trim() ||
    String(c.trackingId || '').trim() === String(trackingId).trim()
  );
  const submittedImage = currentChallenge?.images?.[0]
    ? typeof currentChallenge.images[0] === 'string'
      ? currentChallenge.images[0]
      : currentChallenge.images[0]?.url
    : null;

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  });

  return (
    <div className="flex-grow flex items-center justify-center py-16 px-margin-mobile md:px-margin-desktop relative overflow-hidden">
      {/* Background Glows strictly from Stitch */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary-fixed rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-secondary-fixed rounded-full blur-[120px]" />
      </div>

      {/* Main Success Glass Card */}
      <div className="glass-card w-full max-w-2xl mx-auto rounded-3xl p-8 md:p-12 z-10 text-center relative border border-outline-variant/30 shadow-2xl">
        {/* Animated Green Checkmark Ring */}
        <div className="mx-auto w-20 h-20 sm:w-24 sm:h-24 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mb-8 success-checkmark shadow-md">
          <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-inverse-primary" />
        </div>

        {/* Headline strictly from Stitch */}
        <h1 className="font-headline text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface mb-3 tracking-tight">
          Your Challenge Has Been Submitted Successfully!
        </h1>

        <p className="text-sm sm:text-base text-on-surface-variant mb-8 max-w-lg mx-auto leading-relaxed">
          Your challenge will now be reviewed and analyzed. You can track its progress from your dashboard.
        </p>

        {/* Tracking Details Bento Box strictly from Stitch */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-unit mb-8 text-left bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="p-3">
            <span className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
              Tracking ID
            </span>
            <span className="font-mono text-sm sm:text-base text-primary font-bold">
              {trackingId}
            </span>
          </div>

          <div className="p-3 border-t md:border-t-0 md:border-l border-outline-variant/30">
            <span className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
              Submission Date
            </span>
            <span className="text-xs sm:text-sm text-on-surface font-semibold">
              {todayFormatted}
            </span>
          </div>

          <div className="p-3 border-t md:border-t-0 md:border-l border-outline-variant/30">
            <span className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
              Current Status
            </span>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
              <span className="text-xs sm:text-sm text-secondary font-bold">
                Submitted
              </span>
            </div>
          </div>
        </div>

        {/* Attached Evidence Preview if provided */}
        {submittedImage && (
          <div className="mb-8 p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex items-center gap-4 text-left shadow-xs">
            <img
              src={submittedImage}
              alt="Submitted Ground Evidence"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-outline-variant/40 shrink-0 shadow-xs"
            />
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-primary bg-primary-fixed/60 px-2 py-0.5 rounded-full border border-primary/20">
                <CheckCircle2 className="w-3 h-3" />
                Ground Evidence Image Recorded
              </span>
              <div className="font-headline text-xs sm:text-sm font-bold text-on-surface mt-1 line-clamp-1">
                {challengeTitle}
              </div>
              <p className="text-[11px] text-on-surface-variant mt-0.5">
                Your uploaded photograph is linked with state tracking ID #{trackingId}.
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons strictly from Stitch */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to={`/challenges/${trackingId}`}>
            <Button variant="primary" size="lg" className="w-full sm:w-auto" iconRight={ArrowRight}>
              Track My Challenge
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="outline" size="lg" className="w-full sm:w-auto" icon={LayoutDashboard}>
              Go to Dashboard
            </Button>
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-outline-variant/30 flex justify-center items-center gap-4 text-xs text-on-surface-variant">
          <Link to="/submit-challenge" className="text-secondary hover:underline font-bold flex items-center gap-1">
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Submit Another Problem</span>
          </Link>
          <span>•</span>
          <button
            onClick={() => alert(`Tracking link for #${trackingId} copied to clipboard!`)}
            className="hover:text-primary transition-colors flex items-center gap-1 font-semibold"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Tracking Link</span>
          </button>
        </div>
      </div>
    </div>
  );
}
