import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { ROLES, getRoleConfig } from '../../config/roles';
import { JHARKHAND_DISTRICTS } from '../../data/districts';
import Button from '../../components/common/Button';
import logoImg from '../../assets/logo.png';
import { 
  User, Mail, Phone, Lock, MapPin, Building, ArrowRight, 
  Sparkles, CheckCircle2, RotateCcw, ShieldCheck, AlertCircle, Key
} from 'lucide-react';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { register } = useAuth();
  const { showToast } = useToast();

  // Selected role from URL query or default to 'student'
  const roleParam = searchParams.get('role');
  const initialRole = ROLES[roleParam] && roleParam !== 'admin' ? roleParam : 'student';
  const [selectedRole, setSelectedRole] = useState(initialRole);

  useEffect(() => {
    if (roleParam && ROLES[roleParam] && roleParam !== 'admin') {
      setSelectedRole(roleParam);
    }
  }, [roleParam]);

  const activeRoleDef = getRoleConfig(selectedRole);

  // Common form fields + dynamic role specific fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    district: 'Ranchi',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
    // Dynamic fields container
    roleFields: {}
  });

  const [loading, setLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState(null);
  const [emailPending, setEmailPending] = useState(false);

  const handleCommonChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleRoleFieldChange = (fieldName, value) => {
    setFormData((prev) => ({
      ...prev,
      roleFields: {
        ...prev.roleFields,
        [fieldName]: value
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorBanner(null);

    if (formData.password !== formData.confirmPassword) {
      showToast('Passwords do not match. Please verify.', 'error');
      return;
    }

    if (!formData.agreeTerms) {
      showToast('Please accept the portal terms of use.', 'error');
      return;
    }

    setLoading(true);

    try {
      // Flatten data for session
      const submissionData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        district: formData.district,
        password: formData.password,
        role: selectedRole,
        ...formData.roleFields
      };

      const user = await register(submissionData);
      if (user?.emailConfirmationRequired) {
        setEmailPending(true);
        showToast('Registration successful! Please check your email inbox to verify your account.', 'success');
      } else {
        showToast(`Registered successfully as ${activeRoleDef.label}! Welcome to Jharkhand Innovation Portal.`, 'success');
        navigate(getRoleConfig(user?.role || selectedRole).dashboardRoute);
      }
    } catch (error) {
      const msg = error?.message || 'Unable to create account.';
      const isRateLimit = 
        error?.status === 429 || 
        error?.code === 'over_email_send_rate_limit' || 
        msg.toLowerCase().includes('rate limit') || 
        msg.toLowerCase().includes('too many requests');

      setErrorBanner({
        message: isRateLimit
          ? 'Supabase email confirmation rate limit exceeded. Supabase protects against spam by limiting the number of emails sent per hour. Please wait a few minutes before trying again, or use Quick Demo Mode on the Login page.'
          : msg,
        isRateLimit
      });
      showToast(isRateLimit ? 'Email rate limit reached. Please wait a few minutes or use Demo Mode.' : msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-margin-mobile md:px-margin-desktop">
      <div className="w-full max-w-2xl glass-card rounded-3xl p-8 sm:p-10 border border-outline-variant/30 shadow-2xl">
        {/* Branding & Header */}
        <div className="text-center mb-6">
          <img
            src={logoImg}
            alt="Jharkhand Innovation Logo"
            className="w-14 h-14 object-contain mx-auto mb-3 rounded-xl shadow-sm border border-outline-variant/30"
          />
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-primary tracking-tight">
            Create Your Portal Account
          </h1>
          <p className="text-xs text-on-surface-variant mt-1">
            Empowering societal innovation across Jharkhand's 24 districts.
          </p>
        </div>

        {/* Selected Role Indicator Banner */}
        <div className="mb-8 p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center font-bold text-sm shadow-xs">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-on-surface-variant uppercase tracking-wider font-semibold">
                Registering As:
              </span>
              <div className="font-headline text-sm font-bold text-primary">
                {activeRoleDef.label}
              </div>
            </div>
          </div>

          <Link
            to="/choose-role"
            className="text-xs font-semibold text-secondary hover:underline flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-surface-container transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Change Role</span>
          </Link>
        </div>

        {/* Rate Limit / Error Banner */}
        {errorBanner && (
          <div className={`p-4 rounded-2xl mb-6 flex items-start gap-3 border ${
            errorBanner.isRateLimit 
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-900 dark:text-amber-200' 
              : 'bg-error/10 border-error/30 text-error'
          }`}>
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="text-xs space-y-2 flex-1">
              <div className="font-bold">{errorBanner.isRateLimit ? 'Rate Limit Reached (Supabase Auth)' : 'Registration Error'}</div>
              <p className="leading-relaxed">{errorBanner.message}</p>
              {errorBanner.isRateLimit && (
                <div className="pt-1">
                  <Link
                    to={`/login?role=${selectedRole}`}
                    className="inline-flex items-center gap-1.5 font-bold text-secondary hover:underline bg-white/60 dark:bg-black/20 px-3 py-1.5 rounded-lg"
                  >
                    <Key className="w-3.5 h-3.5" />
                    <span>Switch to Quick Demo Mode on Login &rarr;</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Email Verification Pending Notice */}
        {emailPending && (
          <div className="p-4 rounded-2xl mb-6 bg-secondary/10 border border-secondary/30 text-primary flex items-start gap-3">
            <Mail className="w-5 h-5 shrink-0 text-secondary mt-0.5" />
            <div className="text-xs space-y-1.5 flex-1">
              <div className="font-bold text-secondary">Verification Link Sent</div>
              <p className="text-on-surface-variant leading-relaxed">
                We sent a confirmation link to <strong>{formData.email}</strong>. Please check your inbox and confirm your email to finalize activation.
              </p>
              <div className="pt-2">
                <Link
                  to={`/login?role=${selectedRole}`}
                  className="inline-flex items-center gap-1 font-bold text-secondary hover:underline"
                >
                  Proceed to Sign In &rarr;
                </Link>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Common Personal Details */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-3 pb-1 border-b border-outline-variant/20">
              1. Basic Account Credentials
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Full Name <span className="text-error">*</span>
                </label>
                <div className="relative flex items-center">
                  <User className="absolute left-3.5 w-4 h-4 text-on-surface-variant" />
                  <input
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleCommonChange}
                    placeholder="e.g. Sunil Mahato"
                    className="w-full text-xs font-medium pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Email Address <span className="text-error">*</span>
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3.5 w-4 h-4 text-on-surface-variant" />
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleCommonChange}
                    placeholder="name@domain.in"
                    className="w-full text-xs font-medium pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Mobile Number <span className="text-error">*</span>
                </label>
                <div className="relative flex items-center">
                  <Phone className="absolute left-3.5 w-4 h-4 text-on-surface-variant" />
                  <input
                    type="tel"
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleCommonChange}
                    placeholder="+91 94311 00000"
                    className="w-full text-xs font-medium pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  District (Jharkhand) <span className="text-error">*</span>
                </label>
                <div className="relative flex items-center">
                  <MapPin className="absolute left-3.5 w-4 h-4 text-on-surface-variant pointer-events-none" />
                  <select
                    name="district"
                    value={formData.district}
                    onChange={handleCommonChange}
                    className="w-full text-xs font-medium pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                  >
                    {JHARKHAND_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name} ({d.region})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Password <span className="text-error">*</span>
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 w-4 h-4 text-on-surface-variant" />
                  <input
                    type="password"
                    required
                    name="password"
                    value={formData.password}
                    onChange={handleCommonChange}
                    placeholder="At least 6 characters"
                    className="w-full text-xs font-medium pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Confirm Password <span className="text-error">*</span>
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 w-4 h-4 text-on-surface-variant" />
                  <input
                    type="password"
                    required
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleCommonChange}
                    placeholder="Repeat password"
                    className="w-full text-xs font-medium pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Role-Specific Dynamic Fields */}
          {activeRoleDef.registrationFields && activeRoleDef.registrationFields.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-3 pb-1 border-b border-outline-variant/20 flex items-center gap-2">
                <span>2. {activeRoleDef.label} Information</span>
                <span className="text-[10px] text-secondary font-medium lowercase">
                  (tailored to your role)
                </span>
              </h3>

              <div className="space-y-4">
                {activeRoleDef.registrationFields.map((field) => {
                  const currentValue = formData.roleFields[field.name] || '';

                  if (field.type === 'textarea') {
                    return (
                      <div key={field.name}>
                        <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                          {field.label} {field.required && <span className="text-error">*</span>}
                        </label>
                        <textarea
                          required={field.required}
                          rows={3}
                          value={currentValue}
                          onChange={(e) => handleRoleFieldChange(field.name, e.target.value)}
                          placeholder={field.placeholder}
                          className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                        />
                      </div>
                    );
                  }

                  if (field.type === 'select') {
                    return (
                      <div key={field.name}>
                        <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                          {field.label} {field.required && <span className="text-error">*</span>}
                        </label>
                        <select
                          required={field.required}
                          value={currentValue || field.options[0]}
                          onChange={(e) => handleRoleFieldChange(field.name, e.target.value)}
                          className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                        >
                          {field.options.map((opt, i) => (
                            <option key={i} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  }

                  return (
                    <div key={field.name}>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                        {field.label} {field.required && <span className="text-error">*</span>}
                      </label>
                      <input
                        type={field.type || 'text'}
                        required={field.required}
                        value={currentValue}
                        onChange={(e) => handleRoleFieldChange(field.name, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full text-xs font-medium p-3 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:bg-white focus:outline-none focus:border-secondary transition-all"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Terms checkbox */}
          <div className="flex items-start gap-2 pt-1">
            <input
              type="checkbox"
              id="terms"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleCommonChange}
              className="mt-0.5 rounded text-primary focus:ring-primary"
            />
            <label htmlFor="terms" className="text-xs text-on-surface-variant leading-relaxed">
              I certify that all details provided are accurate and agree to the{' '}
              <Link to="/about" className="text-secondary font-bold hover:underline">
                Portal Terms of Use
              </Link>{' '}
              and Privacy Policy under the Government of Jharkhand Societal Innovation Framework.
            </label>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              loading={loading}
              iconRight={ArrowRight}
            >
              Complete {activeRoleDef.label} Registration
            </Button>
          </div>
        </form>

        <div className="mt-8 pt-6 border-t border-outline-variant/30 text-center text-xs text-on-surface-variant">
          Already registered with an account?{' '}
          <Link to={`/login?role=${selectedRole}`} className="font-bold text-secondary hover:underline">
            Sign In Here
          </Link>
        </div>
      </div>
    </div>
  );
}
