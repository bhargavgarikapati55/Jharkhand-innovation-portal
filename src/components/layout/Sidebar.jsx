import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getRoleConfig } from '../../config/roles';
import { 
  LayoutDashboard, Search, Lightbulb, FolderGit2, Bookmark, User, 
  FlaskConical, Users, Award, Network, School, GraduationCap, 
  Building2, BarChart3, PlusCircle, Handshake, CheckSquare, 
  TrendingUp, Briefcase, Settings, ShieldAlert, Sparkles,
  Landmark, Activity, CheckCircle2
} from 'lucide-react';

const iconMap = {
  LayoutDashboard,
  Search,
  Lightbulb,
  FolderGit2,
  Bookmark,
  User,
  FlaskConical,
  Users,
  Award,
  Network,
  School,
  GraduationCap,
  Building2,
  BarChart3,
  PlusCircle,
  Handshake,
  CheckSquare,
  TrendingUp,
  Briefcase,
  Settings,
  ShieldAlert,
  Sparkles,
  Landmark,
  Activity,
  CheckCircle2
};

export default function Sidebar() {
  const { currentUser, role } = useAuth();
  const roleConfig = getRoleConfig(role);

  const navItems = roleConfig.navigation || [];

  return (
    <aside className="w-full lg:w-64 shrink-0 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-4 shadow-sm h-fit">
      {/* User Mini Summary Card */}
      <div className="p-3 mb-4 rounded-xl bg-surface-container-low border border-outline-variant/20 flex items-center gap-3">
        <img
          src={currentUser?.avatar}
          alt={currentUser?.name}
          className="w-10 h-10 rounded-full object-cover border border-primary/30 shrink-0"
        />
        <div className="overflow-hidden">
          <div className="font-headline text-xs font-bold text-on-surface truncate">
            {currentUser?.name}
          </div>
          <div className="text-[11px] text-secondary font-semibold truncate flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary inline-block" />
            <span>{roleConfig.label}</span>
          </div>
        </div>
      </div>

      {/* Role-Specific Navigation Links */}
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = iconMap[item.icon] || LayoutDashboard;
          return (
            <NavLink
              key={item.path + item.label}
              to={item.path}
              end={item.path.startsWith('/dashboard')}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Role Notice / Context */}
      <div className="mt-6 p-3 rounded-xl bg-secondary-fixed/20 border border-secondary-fixed text-[11px] text-on-surface-variant flex items-start gap-2">
        <Sparkles className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
        <span className="leading-relaxed">
          {roleConfig.label} View: Navigation and features are configured for your active role.
        </span>
      </div>
    </aside>
  );
}
