import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getRoleConfig } from '../../config/roles';
import { ShieldAlert, ArrowRight, Home } from 'lucide-react';
import Button from '../common/Button';

/**
 * RoleGuard Component
 * 
 * Enforces role-based view boundaries in the frontend.
 * NOTE: Frontend route guarding provides UI personalization and prevents accidental
 * navigation. When Supabase is integrated, Supabase Row-Level Security (RLS) policies
 * on the database remain the authoritative security boundary.
 */
export default function RoleGuard({ allowedRoles = [], children }) {
  const { currentUser, role } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const isAllowed = allowedRoles.length === 0 || allowedRoles.includes(role);

  if (!isAllowed) {
    const userRoleConfig = getRoleConfig(role);

    return (
      <div className="min-h-[70vh] flex items-center justify-center py-12 px-margin-mobile md:px-margin-desktop">
        <div className="w-full max-w-lg glass-card rounded-3xl p-8 sm:p-10 border border-outline-variant/40 shadow-xl text-center">
          <div className="w-16 h-16 rounded-2xl bg-error-container/40 text-error flex items-center justify-center mx-auto mb-4 border border-error/20">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <h2 className="font-headline text-2xl font-bold text-on-surface mb-2">
            Access Restricted
          </h2>

          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-6">
            This dashboard section is restricted to{' '}
            <strong className="text-primary font-bold">
              {allowedRoles.map((r) => getRoleConfig(r).label).join(', ')}
            </strong>{' '}
            accounts. You are currently logged in as a{' '}
            <strong className="text-secondary font-bold">{userRoleConfig.label}</strong>.
          </p>

          <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs text-on-surface-variant mb-6 text-left">
            <div className="font-bold text-on-surface mb-1">Security Notice:</div>
            <p className="text-[11px] leading-relaxed">
              Frontend role routing keeps workflows focused. Authoritative data access is strictly governed by state backend permissions and Row-Level Security (RLS).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={userRoleConfig.dashboardRoute} className="w-full sm:w-auto">
              <Button variant="primary" size="md" className="w-full" iconRight={ArrowRight}>
                Go to My Dashboard
              </Button>
            </Link>

            <Link to="/" className="w-full sm:w-auto">
              <Button variant="outline" size="md" className="w-full" icon={Home}>
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
