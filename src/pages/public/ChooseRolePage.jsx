import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PUBLIC_ROLES, getRoleConfig } from '../../config/roles';
import Button from '../../components/common/Button';
import logoImg from '../../assets/logo.png';
import { 
  GraduationCap, BookOpenCheck, School, Briefcase, Landmark, Users, 
  Check, ArrowRight, LogIn, UserPlus, RotateCcw, ShieldCheck
} from 'lucide-react';

// Icon mapper for dynamic Lucide icons
const iconMap = {
  GraduationCap,
  BookOpenCheck,
  School,
  Briefcase,
  Landmark,
  Users
};

export default function ChooseRolePage() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);

  const handleSelect = (roleId) => {
    setSelectedRole(roleId);
  };

  const handleReset = () => {
    setSelectedRole(null);
  };

  const activeRoleConfig = selectedRole ? getRoleConfig(selectedRole) : null;

  return (
    <div className="min-h-[85vh] py-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col justify-center">
      {/* Header Section */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed/50 border border-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold mb-4 shadow-sm">
          <ShieldCheck className="w-4 h-4 text-secondary" />
          <span>Jharkhand Societal Innovation Mission</span>
        </div>

        <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight leading-tight mb-3">
          How will you participate?
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed">
          Choose the role that best describes you to unlock personalized challenge directories, collaboration spaces, and regional impact tracking.
        </p>
      </div>

      {/* 6 Public Role Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto w-full mb-8">
        {PUBLIC_ROLES.map((role) => {
          const IconComponent = iconMap[role.icon] || Users;
          const isSelected = selectedRole === role.id;

          return (
            <div
              key={role.id}
              onClick={() => handleSelect(role.id)}
              className={`glass-card rounded-3xl p-6 sm:p-7 border cursor-pointer transition-all duration-300 relative flex flex-col justify-between group ${
                isSelected
                  ? 'border-primary ring-2 ring-primary/40 shadow-xl bg-white scale-[1.02]'
                  : 'border-outline-variant/30 hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 bg-surface-container-lowest/80'
              }`}
            >
              {/* Selected Checkmark Badge */}
              {isSelected && (
                <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm animate-scale-up">
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
              )}

              <div>
                {/* Role Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-colors ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-md'
                      : 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-on-primary'
                  }`}
                >
                  <IconComponent className="w-7 h-7" />
                </div>

                {/* Role Title */}
                <h3 className="font-headline text-xl font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">
                  {role.label}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
                  {role.tagline}
                </p>
              </div>

              {/* Card Footer Button / Indicator */}
              <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between text-xs font-semibold">
                <span className={isSelected ? 'text-primary font-bold' : 'text-on-surface-variant group-hover:text-primary'}>
                  {isSelected ? 'Role Selected' : 'Select this role'}
                </span>
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant group-hover:bg-primary/10 group-hover:text-primary'
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Role Action Bar (Appears when a role is clicked) */}
      {selectedRole && activeRoleConfig ? (
        <div className="max-w-3xl mx-auto w-full glass-card rounded-3xl p-6 border border-primary/40 bg-white/95 shadow-2xl animate-slide-in">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left w-full sm:w-auto">
              <div className="w-10 h-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold">
                  You selected:
                </span>
                <h4 className="font-headline text-lg font-bold text-primary">
                  {activeRoleConfig.label}
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto flex-wrap sm:flex-nowrap justify-end">
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-semibold text-on-surface-variant hover:text-primary flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-surface-container transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Change role</span>
              </button>

              <Link
                to={`/login?role=${selectedRole}`}
                className="w-full sm:w-auto"
              >
                <Button variant="outline" size="md" className="w-full sm:w-auto" icon={LogIn}>
                  Continue to Login
                </Button>
              </Link>

              <Link
                to={`/register?role=${selectedRole}`}
                className="w-full sm:w-auto"
              >
                <Button variant="primary" size="md" className="w-full sm:w-auto" iconRight={UserPlus}>
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center text-xs text-on-surface-variant">
          Click on any role above to proceed to login or create a personalized account.
        </div>
      )}

      {/* Separate Admin Management Notice */}
      <div className="mt-12 text-center text-xs text-on-surface-variant/80 border-t border-outline-variant/20 pt-6 max-w-md mx-auto">
        <span>State official or portal administrator? </span>
        <Link to="/login?role=admin" className="text-secondary font-bold hover:underline">
          Access Admin Console
        </Link>
      </div>
    </div>
  );
}
