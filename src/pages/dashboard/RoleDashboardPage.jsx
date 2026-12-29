import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getRoleConfig, ROLES } from '../../config/roles';
import Sidebar from '../../components/layout/Sidebar';
import ProfileCompletionWidget from '../../components/user/ProfileCompletionWidget';
import {
  StudentDashboardView,
  FacultyDashboardView,
  UniversityDashboardView,
  IndustryDashboardView,
  GovernmentDashboardView,
  CitizenDashboardView,
  AdminDashboardView
} from '../../components/dashboard/RoleDashboardViews';

export default function RoleDashboardPage() {
  const { role: urlRole } = useParams();
  const { currentUser, role: userRole } = useAuth();

  // If no role in URL, default to current user's role
  const effectiveRole = urlRole || userRole || 'citizen';

  // Render matching view
  const renderDashboardView = () => {
    switch (effectiveRole) {
      case 'student':
        return <StudentDashboardView user={currentUser} />;
      case 'faculty':
        return <FacultyDashboardView user={currentUser} />;
      case 'university':
        return <UniversityDashboardView user={currentUser} />;
      case 'industry':
        return <IndustryDashboardView user={currentUser} />;
      case 'government':
        return <GovernmentDashboardView user={currentUser} />;
      case 'admin':
        return <AdminDashboardView user={currentUser} />;
      case 'citizen':
      default:
        return <CitizenDashboardView user={currentUser} />;
    }
  };

  return (
    <div className="py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Role-Aware Sidebar */}
        <Sidebar />

        {/* Dashboard Canvas */}
        <div className="flex-1 w-full space-y-6">
          {/* Profile Completion Experience */}
          <ProfileCompletionWidget />

          {/* Persona-Specific Dashboard Content */}
          {renderDashboardView()}
        </div>
      </div>
    </div>
  );
}
