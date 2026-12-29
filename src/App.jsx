import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import RoleGuard from './components/auth/RoleGuard';
import ErrorBoundary from './components/common/ErrorBoundary';

// Public Pages
import HomePage from './pages/public/HomePage';
import ChooseRolePage from './pages/public/ChooseRolePage';
import AboutPage from './pages/public/AboutPage';
import ChallengesPage from './pages/public/ChallengesPage';
import ChallengeDetailsPage from './pages/challenges/ChallengeDetailsPage';
import SolutionsPage from './pages/public/SolutionsPage';
import SolutionDetailsPage from './pages/solutions/SolutionDetailsPage';
import UniversitiesPage from './pages/public/UniversitiesPage';
import ImpactPage from './pages/public/ImpactPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';
import UpdatePasswordPage from './pages/public/UpdatePasswordPage';

// Unified Role Dashboard
import RoleDashboardPage from './pages/dashboard/RoleDashboardPage';

// Workflow & User Pages
import MyChallengesPage from './pages/user/MyChallengesPage';
import MySolutionsPage from './pages/solutions/MySolutionsPage';
import SubmitChallengePage from './pages/user/SubmitChallengePage';
import SubmissionSuccessPage from './pages/user/SubmissionSuccessPage';
import SubmitSolutionPage from './pages/solutions/SubmitSolutionPage';
import ReviewSolutionsPage from './pages/solutions/ReviewSolutionsPage';
import ProfilePage from './pages/user/ProfilePage';
import SettingsPage from './pages/user/SettingsPage';

// Admin Pages
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import ChallengeManagementPage from './pages/admin/ChallengeManagementPage';
import SolutionManagementPage from './pages/admin/SolutionManagementPage';
import UserManagementPage from './pages/admin/UserManagementPage';

export default function App() {
  return (
    <Layout>
      <ErrorBoundary>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/choose-role" element={<ChooseRolePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/challenges" element={<ChallengesPage />} />
          <Route path="/challenges/:id" element={<ChallengeDetailsPage />} />
          <Route path="/user/challenges/:id" element={<ChallengeDetailsPage />} />
          <Route path="/challenges/track/:id" element={<ChallengeDetailsPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/solutions/:id" element={<SolutionDetailsPage />} />
          <Route path="/universities" element={<UniversitiesPage />} />
          <Route path="/impact" element={<ImpactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/update-password" element={<UpdatePasswordPage />} />

        {/* Generic Dashboard (auto-routes to active user role) */}
        <Route path="/dashboard" element={<RoleDashboardPage />} />

        {/* Role-Protected Dedicated Dashboards */}
        <Route
          path="/dashboard/student"
          element={
            <RoleGuard allowedRoles={['student']}>
              <RoleDashboardPage />
            </RoleGuard>
          }
        />
        <Route
          path="/dashboard/faculty"
          element={
            <RoleGuard allowedRoles={['faculty']}>
              <RoleDashboardPage />
            </RoleGuard>
          }
        />
        <Route
          path="/dashboard/university"
          element={
            <RoleGuard allowedRoles={['university']}>
              <RoleDashboardPage />
            </RoleGuard>
          }
        />
        <Route
          path="/dashboard/industry"
          element={
            <RoleGuard allowedRoles={['industry']}>
              <RoleDashboardPage />
            </RoleGuard>
          }
        />
        <Route
          path="/dashboard/government"
          element={
            <RoleGuard allowedRoles={['government']}>
              <RoleDashboardPage />
            </RoleGuard>
          }
        />
        <Route
          path="/dashboard/citizen"
          element={
            <RoleGuard allowedRoles={['citizen']}>
              <RoleDashboardPage />
            </RoleGuard>
          }
        />
        <Route
          path="/dashboard/admin"
          element={
            <RoleGuard allowedRoles={['admin']}>
              <RoleDashboardPage />
            </RoleGuard>
          }
        />

        {/* User Interaction & Workflow Routes */}
        <Route path="/my-challenges" element={<MyChallengesPage />} />
        <Route
          path="/my-solutions"
          element={
            <RoleGuard allowedRoles={['student', 'innovator']}>
              <MySolutionsPage />
            </RoleGuard>
          }
        />
        <Route path="/submit-challenge" element={<SubmitChallengePage />} />
        <Route path="/submission-success" element={<SubmissionSuccessPage />} />
        <Route path="/submit-solution" element={<SubmitSolutionPage />} />
        <Route path="/solutions/submit/:challengeId" element={<SubmitSolutionPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />

        {/* Industry Specific Management & Solution Review Routes (Protected) */}
        <Route
          path="/industry/problems"
          element={
            <RoleGuard allowedRoles={['industry', 'admin']}>
              <RoleDashboardPage />
            </RoleGuard>
          }
        />
        <Route
          path="/industry/problems/:id/solutions"
          element={
            <RoleGuard allowedRoles={['industry', 'admin']}>
              <ReviewSolutionsPage />
            </RoleGuard>
          }
        />

        {/* Government Specific Management & Solution Review Routes (Protected) */}
        <Route
          path="/government/challenges"
          element={
            <RoleGuard allowedRoles={['government', 'admin']}>
              <RoleDashboardPage />
            </RoleGuard>
          }
        />
        <Route
          path="/government/challenges/:id/solutions"
          element={
            <RoleGuard allowedRoles={['government', 'admin']}>
              <ReviewSolutionsPage />
            </RoleGuard>
          }
        />

        {/* Administrative Routes (strictly protected by RoleGuard) */}
        <Route
          path="/admin"
          element={
            <RoleGuard allowedRoles={['admin']}>
              <AdminDashboardPage />
            </RoleGuard>
          }
        />
        <Route
          path="/admin/challenges"
          element={
            <RoleGuard allowedRoles={['admin', 'government', 'university']}>
              <ChallengeManagementPage />
            </RoleGuard>
          }
        />
        <Route
          path="/admin/solutions"
          element={
            <RoleGuard allowedRoles={['admin', 'government', 'faculty']}>
              <SolutionManagementPage />
            </RoleGuard>
          }
        />
        <Route
          path="/admin/users"
          element={
            <RoleGuard allowedRoles={['admin']}>
              <UserManagementPage />
            </RoleGuard>
          }
        />

        {/* Catch-all Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ErrorBoundary>
  </Layout>
);
}
