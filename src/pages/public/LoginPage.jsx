import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { DEMO_USERS } from '../../data/users';
import { ROLES, getRoleConfig } from '../../config/roles';
import { supabase } from '../../services/supabase';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import logoImg from '../../assets/logo.png';
import { 
  Lock, Mail, ShieldAlert, ArrowRight, ShieldCheck, 
  Sparkles, Key, AlertCircle, CheckCircle2 
} from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login, switchRole, isSupabaseConnected, isDemoMode } = useAuth();
  const { showToast } = useToast();

  const roleParam = searchParams.get('role');
  const initialRole = DEMO_USERS[roleParam] ? roleParam : 'student';

  const [authTab, setAuthTab] = useState('supabase'); // 'supabase' | 'demo'
  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotError, setForgotError] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState('');

  useEffect(() => {
    if (roleParam && DEMO_USERS[roleParam]) {
      setSelectedRole(roleParam);
    }
  }, [roleParam]);

  const handleRoleSelect = (roleKey) => {
    setSelectedRole(roleKey);
  };

  const handleQuickDemoLogin = (roleKey = selectedRole) => {
    const targetRole = roleKey || selectedRole;
    const user = switchRole(targetRole);
    const roleDef = getRoleConfig(user?.role || targetRole);
    showToast(`Quick Demo Mode: Signed in as ${roleDef.label}!`, 'success');
    navigate(roleDef.dashboardRoute);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      const user = await login(email.trim(), password);
      const roleDef = getRoleConfig(user.role);
      showToast(`Welcome back, signed in as ${roleDef.label}!`, 'success');
      setLoading(false);
      navigate(roleDef.dashboardRoute);
    } catch (error) {
      setLoading(false);
      const msg = error.message === 'Invalid login credentials'
        ? 'Invalid email or password. Please verify your credentials or register a new account.'
        : error.message || 'Unable to sign in. Please check your credentials.';
      setErrorMessage(msg);
      showToast(msg, 'error');
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setForgotError('');
    setForgotSuccess('');

    const targetEmail = forgotEmail.trim();

    // Verify email presence and format
    if (!targetEmail) {
      const msg = 'Please enter your registered email address.';
      setForgotError(msg);
      showToast(msg, 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(targetEmail)) {
      const msg = 'Please enter a valid email address.';
      setForgotError(msg);
      showToast(msg, 'error');
      return;
    }

    if (!supabase) {
      const msg = 'Supabase client is not configured.';
      setForgotError(msg);
      showToast(msg, 'error');
      return;
    }

    setForgotLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(targetEmail, {
        redirectTo: `${window.location.origin}/update-password`
      });

      setForgotLoading(false);

      if (error) {
        setForgotError(error.message || 'Unable to send the password recovery email.');
        showToast(error.message || 'Unable to send the password recovery email.', 'error');
        return;
      }

      const successMsg = `Password recovery link sent to ${targetEmail}! Please check your email inbox.`;
      setForgotSuccess(successMsg);
      showToast(successMsg, 'success');
    } catch (err) {
      setForgotLoading(false);
      const msg = err.message || 'An error occurred while dispatching the reset request.';
      setForgotError(msg);
      showToast(msg, 'error');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-margin-mobile md:px-margin-desktop">
      <div className="w-full max-w-xl glass-card rounded-3xl p-8 sm:p-10 border border-outline-variant/30 shadow-2xl">
        {/* Header Branding */}
        <div className="text-center mb-6">
          <img
            src={logoImg}
            alt="Jharkhand Innovation Logo"
            className="w-14 h-14 object-contain mx-auto mb-3 rounded-xl shadow-sm border border-outline-variant/30"
          />
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-primary tracking-tight">
            Portal Access & Sign In
          </h1>
          <p className="text-xs text-on-surface-variant mt-1">
            Access your role-specific dashboard and societal challenge workflows.
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex rounded-2xl bg-surface-container-low p-1.5 border border-outline-variant/30 mb-6">
          <button
            type="button"
            onClick={() => { setAuthTab('supabase'); setErrorMessage(''); }}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              authTab === 'supabase'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Supabase Auth (Production)</span>
          </button>
          <button
            type="button"
            onClick={() => { setAuthTab('demo'); setErrorMessage(''); }}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              authTab === 'demo'
                ? 'bg-secondary text-on-secondary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>Quick Demo Mode</span>
          </button>
        </div>

        {authTab === 'demo' ? (
          /* Quick Demo Mode Panel */
          <div className="space-y-5">
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-200">
              <div className="flex items-center gap-2 font-bold mb-1">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                <span>1-Click Evaluator Testing</span>
              </div>
              <p className="leading-relaxed opacity-90 text-[11px]">
                Select any of the 7 role personas below to instantly test and preview tailored dashboards without requiring live credentials.
              </p>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                Select Persona to Preview:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.keys(DEMO_USERS).map((rKey) => {
                  const rDef = getRoleConfig(rKey);
                  const isSelected = selectedRole === rKey;
                  const isAdmin = rKey === 'admin';

                  return (
                    <button
                      key={rKey}
                      type="button"
                      onClick={() => handleRoleSelect(rKey)}
                      className={`p-2.5 rounded-xl text-left border text-xs transition-all ${
                        isSelected
                          ? 'bg-primary text-on-primary border-primary shadow-sm font-bold'
                          : 'bg-surface-container-low text-on-surface border-outline-variant/30 hover:bg-surface-container'
                      }`}
                    >
                      <div className="truncate flex items-center justify-between">
                        <span>{rDef.label}</span>
                        {isAdmin && (
                          <span className={`text-[9px] px-1 py-0.2 rounded font-bold ${
                            isSelected ? 'bg-white/30 text-white' : 'bg-tertiary-fixed text-tertiary'
                          }`}>
                            Admin
                          </span>
                        )}
                      </div>
                      <div className={`text-[10px] truncate mt-0.5 ${isSelected ? 'text-on-primary/80' : 'text-on-surface-variant'}`}>
                        {DEMO_USERS[rKey]?.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <Button
              type="button"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              onClick={() => handleQuickDemoLogin(selectedRole)}
              iconRight={ArrowRight}
            >
              Sign In as {getRoleConfig(selectedRole).label}
            </Button>
          </div>
        ) : (
          /* Production Supabase Login Form */
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            {errorMessage && (
              <div className="p-3.5 rounded-2xl bg-error-container/20 border border-error/40 text-xs text-error flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <div className="font-bold">Authentication Failed</div>
                  <div>{errorMessage}</div>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                Email Address
              </label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3.5 w-4 h-4 text-on-surface-variant" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs font-medium pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                  placeholder="your.email@organization.in"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotEmail(email || '');
                    setForgotError('');
                    setForgotSuccess('');
                    setForgotModalOpen(true);
                  }}
                  className="text-xs text-secondary hover:underline font-semibold"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative flex items-center">
                <Lock className="absolute left-3.5 w-4 h-4 text-on-surface-variant" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs font-medium pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                loading={loading}
                iconRight={ArrowRight}
              >
                Sign In with Supabase Auth
              </Button>
            </div>
          </form>
        )}

        {/* Bottom Switch */}
        <div className="mt-8 pt-6 border-t border-outline-variant/30 text-center text-xs text-on-surface-variant flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>New contributor to Jharkhand Portal?</span>
          <Link
            to={`/register?role=${selectedRole}`}
            className="font-bold text-secondary hover:underline"
          >
            Create {getRoleConfig(selectedRole).label} Account
          </Link>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <Modal
        isOpen={forgotModalOpen}
        onClose={() => {
          setForgotModalOpen(false);
          setForgotError('');
          setForgotSuccess('');
        }}
        title="Reset Your Portal Password"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleForgotSubmit} className="space-y-4">
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Enter your registered email address. A password recovery link will be sent to your inbox.
          </p>

          {/* Inline Error Alert */}
          {forgotError && (
            <div className="p-3 rounded-xl bg-error-container/20 border border-error/30 text-xs text-error flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{forgotError}</span>
            </div>
          )}

          {/* Inline Success Alert */}
          {forgotSuccess && (
            <div className="p-3 rounded-xl bg-primary-container/20 border border-primary/30 text-xs text-primary flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{forgotSuccess}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
              Registered Email <span className="text-error">*</span>
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3.5 w-4 h-4 text-on-surface-variant pointer-events-none" />
              <input
                type="email"
                required
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                disabled={forgotLoading}
                placeholder="e.g. name@domain.in"
                className="w-full text-xs pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary disabled:opacity-60"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setForgotModalOpen(false);
                setForgotError('');
                setForgotSuccess('');
              }}
            >
              {forgotSuccess ? 'Close' : 'Cancel'}
            </Button>
            {!forgotSuccess && (
              <Button
                type="submit"
                variant="primary"
                size="sm"
                loading={forgotLoading}
                disabled={forgotLoading}
              >
                Send Reset Link
              </Button>
            )}
          </div>
        </form>
      </Modal>
    </div>
  );
}
