import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePortal } from '../../context/PortalContext';
import { ROLES, getRoleConfig } from '../../config/roles';
import { DEMO_USERS } from '../../data/users';
import logoImg from '../../assets/logo.png';
import { 
  Menu, X, Bell, PlusCircle, ArrowRight, User, ShieldCheck, 
  ChevronDown, LogOut, LayoutDashboard, Bookmark, Settings, 
  Key, Sparkles, Compass
} from 'lucide-react';

export default function Navbar() {
  const { currentUser, role, switchRole, logout, isAdmin } = useAuth();
  const { notifications, markNotificationAsRead } = usePortal();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const notifRef = useRef(null);
  const roleRef = useRef(null);
  const profileRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
      if (roleRef.current && !roleRef.current.contains(event.target)) {
        setRoleSwitcherOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Choose Role', path: '/choose-role' },
    { label: 'Challenges', path: '/challenges' },
    { label: 'Solutions', path: '/solutions' },
    { label: 'Universities', path: '/universities' },
    { label: 'Impact', path: '/impact' },
    { label: 'About', path: '/about' }
  ];

  const handleRoleChange = (roleKey) => {
    switchRole(roleKey);
    setRoleSwitcherOpen(false);
    const targetRoute = getRoleConfig(roleKey).dashboardRoute;
    navigate(targetRoute);
  };

  const userRoleConfig = getRoleConfig(role);

  return (
    <header className="fixed top-0 w-full z-40 bg-surface/85 backdrop-blur-md border-b border-outline-variant/30 transition-all duration-300">
      {/* Top Gov Announcement Bar */}
      <div className="bg-primary-container text-on-primary py-1 px-4 text-xs font-medium border-b border-primary/20 flex justify-between items-center max-w-container-max mx-auto">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-secondary-container animate-ping" />
          <span>Government of Jharkhand • Department of Higher & Technical Education • Societal Innovation Mission</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-xs opacity-90">
          <Link to="/about" className="hover:underline">Vision 2030</Link>
          <span>|</span>
          <span className="text-secondary-fixed">Toll-Free Helpline: 1800-345-2024</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-20 max-w-container-max mx-auto">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logoImg}
            alt="Jharkhand Innovation Portal Logo"
            className="h-11 w-11 object-contain rounded-lg shadow-sm border border-outline-variant/30 group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col">
            <span className="font-headline text-lg sm:text-xl font-bold text-primary tracking-tight leading-tight group-hover:text-primary-container transition-colors">
              Jharkhand Innovation
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-secondary -mt-0.5">
              Societal Portal
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold transition-all py-1 border-b-2 ${
                  isActive
                    ? 'text-primary border-primary font-bold'
                    : 'text-on-surface-variant hover:text-primary border-transparent hover:border-primary/40'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Quick Demo Role Switcher (DEMO MODE ONLY) */}
          <div className="relative" ref={roleRef}>
            <button
              onClick={() => setRoleSwitcherOpen(!roleSwitcherOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container border border-outline-variant/40 hover:border-secondary text-xs font-semibold text-on-surface transition-colors"
              title="Fast role switcher for testing all 7 portal personas (Demo Mode)"
            >
              <Key className="w-3.5 h-3.5 text-secondary" />
              <span className="max-w-[120px] truncate">{userRoleConfig.label}</span>
              <span className="text-[9px] bg-amber-500/20 text-amber-800 font-bold px-1 rounded">
                Demo
              </span>
              <ChevronDown className="w-3 h-3 text-on-surface-variant" />
            </button>

            {roleSwitcherOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-xl p-2 z-50 animate-scale-up">
                <div className="px-3 py-2 border-b border-outline-variant/20 mb-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">
                      Demo Role Switcher
                    </span>
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">
                      Demo Mode Only
                    </span>
                  </div>
                  <div className="text-[11px] text-on-surface-variant mt-0.5">
                    Click any role to preview its tailored navigation and dashboard
                  </div>
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-outline-variant/10">
                  {Object.keys(DEMO_USERS).map((rKey) => {
                    const rDef = getRoleConfig(rKey);
                    const isSelected = role === rKey;
                    const demoUser = DEMO_USERS[rKey];

                    return (
                      <button
                        key={rKey}
                        onClick={() => handleRoleChange(rKey)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex flex-col ${
                          isSelected
                            ? 'bg-primary/10 text-primary font-bold'
                            : 'hover:bg-surface-container text-on-surface'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">{rDef.label}</span>
                          {isSelected && <span className="text-[10px] text-primary">● Active</span>}
                        </div>
                        <span className="text-[11px] text-on-surface-variant truncate">
                          {demoUser.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Notifications Trigger */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 rounded-xl text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-tertiary-fixed-dim text-tertiary text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                  {unreadCount}
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-xl z-50 animate-scale-up overflow-hidden">
                <div className="p-4 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-low">
                  <span className="font-headline text-sm font-bold text-primary">Notifications</span>
                  <span className="text-xs text-on-surface-variant font-medium">
                    {unreadCount} Unread
                  </span>
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-outline-variant/15">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-on-surface-variant">
                      No notifications yet.
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          markNotificationAsRead(n.id);
                          if (n.link) navigate(n.link);
                          setNotificationsOpen(false);
                        }}
                        className={`p-3.5 hover:bg-surface-container/50 cursor-pointer transition-colors ${
                          n.unread ? 'bg-secondary-fixed/20' : ''
                        }`}
                      >
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-xs font-bold text-on-surface">{n.title}</span>
                          <span className="text-[10px] text-on-surface-variant">{n.time}</span>
                        </div>
                        <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">
                          {n.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile / Dashboard Menu */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-surface-container transition-colors"
            >
              <img
                src={currentUser?.avatar}
                alt={currentUser?.name}
                className="w-8 h-8 rounded-full object-cover border border-primary/30"
              />
              <ChevronDown className="w-3.5 h-3.5 text-on-surface-variant" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-xl p-2 z-50 animate-scale-up">
                <div className="px-3 py-2 border-b border-outline-variant/20 mb-1">
                  <div className="font-semibold text-xs text-on-surface truncate">{currentUser?.name}</div>
                  <div className="text-[11px] text-secondary font-medium">{userRoleConfig.label}</div>
                </div>

                <Link
                  to={userRoleConfig.dashboardRoute}
                  onClick={() => setProfileDropdownOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-on-surface hover:bg-surface-container transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4 text-primary" />
                  <span>{userRoleConfig.label} Dashboard</span>
                </Link>

                <Link
                  to="/profile"
                  onClick={() => setProfileDropdownOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-on-surface hover:bg-surface-container transition-colors"
                >
                  <User className="w-4 h-4 text-on-surface-variant" />
                  <span>Edit Profile</span>
                </Link>

                <Link
                  to="/settings"
                  onClick={() => setProfileDropdownOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-on-surface hover:bg-surface-container transition-colors"
                >
                  <Settings className="w-4 h-4 text-on-surface-variant" />
                  <span>Settings</span>
                </Link>

                <div className="border-t border-outline-variant/20 my-1" />

                <button
                  onClick={() => {
                    logout();
                    setProfileDropdownOpen(false);
                    navigate('/');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-error hover:bg-error-container/30 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out Session</span>
                </button>
              </div>
            )}
          </div>

          {/* Primary CTA: Submit Challenge / Participate */}
          <Link
            to="/choose-role"
            className="bg-primary text-on-primary text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-primary-container transition-all shadow-sm flex items-center gap-1.5 hover:shadow-md active:scale-95"
          >
            <Compass className="w-4 h-4" />
            <span>Participate</span>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/choose-role"
            className="bg-primary text-on-primary text-xs font-semibold p-2 rounded-lg"
            aria-label="Participate"
          >
            <Compass className="w-4 h-4" />
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-on-surface hover:bg-surface-container transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface-container-lowest border-t border-outline-variant/30 px-6 py-5 shadow-2xl flex flex-col gap-4 animate-slide-in">
          {/* Active Persona Banner */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low border border-outline-variant/30">
            <div className="flex items-center gap-2.5">
              <img
                src={currentUser?.avatar}
                alt={currentUser?.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div>
                <div className="text-xs font-bold text-on-surface">{currentUser?.name}</div>
                <div className="text-[11px] text-secondary">{userRoleConfig.label}</div>
              </div>
            </div>
            <select
              value={role}
              onChange={(e) => handleRoleChange(e.target.value)}
              className="text-xs font-semibold bg-white border border-outline-variant rounded-md px-2 py-1"
            >
              {Object.keys(DEMO_USERS).map((rKey) => (
                <option key={rKey} value={rKey}>
                  {getRoleConfig(rKey).label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${
                  location.pathname === link.path
                    ? 'bg-primary-fixed/40 text-primary font-bold'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="border-t border-outline-variant/30 pt-3 flex flex-col gap-2">
            <Link
              to={userRoleConfig.dashboardRoute}
              className="py-2 px-3 rounded-lg text-sm font-semibold text-primary flex items-center justify-between"
            >
              <span>Go to {userRoleConfig.label} Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
