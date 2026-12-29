import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { supabase, useMockAuth } from '../../services/supabase';
import Button from '../../components/common/Button';
import logoImg from '../../assets/logo.png';
import { 
  Lock, Eye, EyeOff, ShieldCheck, ArrowRight, 
  AlertCircle, CheckCircle2, KeyRound 
} from 'lucide-react';

export default function UpdatePasswordPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [recoveryWarning, setRecoveryWarning] = useState('');

  // Check URL hash for Supabase error messages (e.g. expired link)
  useEffect(() => {
    try {
      const hash = window.location.hash;
      if (hash) {
        const params = new URLSearchParams(hash.replace(/^#/, ''));
        const errorDesc = params.get('error_description');
        if (errorDesc) {
          const formatted = decodeURIComponent(errorDesc.replace(/\+/g, ' '));
          setRecoveryWarning(formatted);
          setError(formatted);
        }
      }
    } catch (e) {
      console.warn('Unable to parse recovery URL hash parameters:', e);
    }
    setSessionChecked(true);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Minimum length validation
    if (!newPassword || newPassword.length < 6) {
      const msg = 'Password must be at least 6 characters long.';
      setError(msg);
      showToast(msg, 'error');
      return;
    }

    // Password match validation
    if (newPassword !== confirmPassword) {
      const msg = 'Passwords do not match. Please verify.';
      setError(msg);
      showToast(msg, 'error');
      return;
    }

    // Check supabase client availability
    if (!supabase || useMockAuth) {
      const msg = 'Password recovery is unavailable in Demo Mode or when Supabase is not configured.';
      setError(msg);
      showToast(msg, 'error');
      return;
    }

    setLoading(true);

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (updateError) {
        setLoading(false);
        setError(updateError.message || 'Unable to update password. Your reset link may have expired.');
        showToast(updateError.message || 'Unable to update password.', 'error');
        return;
      }

      setLoading(false);
      setSuccess(true);
      showToast('Password updated successfully! Redirecting to login...', 'success');

      // Navigate to login after brief success notification
      setTimeout(() => {
        navigate('/login', { replace: true });
      }, 1500);
    } catch (err) {
      setLoading(false);
      const msg = err.message || 'An unexpected error occurred while updating your password.';
      setError(msg);
      showToast(msg, 'error');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-margin-mobile md:px-margin-desktop">
      <div className="w-full max-w-lg glass-card rounded-3xl p-8 sm:p-10 border border-outline-variant/30 shadow-2xl">
        {/* Header Branding */}
        <div className="text-center mb-6">
          <img
            src={logoImg}
            alt="Jharkhand Innovation Logo"
            className="w-14 h-14 object-contain mx-auto mb-3 rounded-xl shadow-sm border border-outline-variant/30"
          />
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-primary tracking-tight">
            Set New Password
          </h1>
          <p className="text-xs text-on-surface-variant mt-1">
            Choose a strong, secure password for your Jharkhand Innovation Portal account.
          </p>
        </div>

        {/* Success Alert */}
        {success && (
          <div className="mb-6 p-4 rounded-2xl bg-primary-container/20 border border-primary/30 text-xs text-primary flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-sm mb-0.5">Password Updated Successfully</div>
              <p className="leading-relaxed">
                Your credentials have been updated. Redirecting you to the sign-in screen...
              </p>
            </div>
          </div>
        )}

        {/* Error Alert */}
        {error && !success && (
          <div className="mb-6 p-4 rounded-2xl bg-error-container/20 border border-error/30 text-xs text-error flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-error shrink-0 mt-0.5" />
            <div>
              <div className="font-bold mb-0.5">Password Update Notice</div>
              <p className="leading-relaxed">{error}</p>
              {recoveryWarning && (
                <div className="mt-2">
                  <Link to="/login" className="text-secondary font-bold hover:underline">
                    Return to login and request a new password reset link
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* New Password */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              New Password <span className="text-error">*</span>
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3.5 w-4 h-4 text-on-surface-variant pointer-events-none" />
              <input
                type={showNewPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                disabled={loading || success}
                className="w-full text-xs font-medium pl-10 pr-10 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all disabled:opacity-60"
                placeholder="Minimum 6 characters"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 text-on-surface-variant hover:text-on-surface p-1 rounded-md transition-colors"
                aria-label={showNewPassword ? 'Hide password' : 'Show password'}
              >
                {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
              Confirm New Password <span className="text-error">*</span>
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3.5 w-4 h-4 text-on-surface-variant pointer-events-none" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading || success}
                className="w-full text-xs font-medium pl-10 pr-10 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all disabled:opacity-60"
                placeholder="Repeat new password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 text-on-surface-variant hover:text-on-surface p-1 rounded-md transition-colors"
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Password Guidance */}
          <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/30 text-[11px] text-on-surface-variant flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
            <span>
              Your new password will be encrypted and stored securely via Supabase Auth.
            </span>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              loading={loading}
              disabled={success}
              iconRight={ArrowRight}
            >
              Update Password
            </Button>
          </div>
        </form>

        {/* Footer Navigation */}
        <div className="mt-8 pt-6 border-t border-outline-variant/30 text-center text-xs text-on-surface-variant">
          Remember your password?{' '}
          <Link to="/login" className="font-bold text-secondary hover:underline">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
