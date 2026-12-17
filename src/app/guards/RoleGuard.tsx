import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore, UserRole } from '../../stores/authStore';

export interface RoleGuardProps {
  allowedRoles: UserRole[];
}

export const RoleGuard: React.FC<RoleGuardProps> = ({ allowedRoles }) => {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    // Redirect to the appropriate home dashboard for the user's active role
    const homeRoutes: Record<UserRole, string> = {
      patient: '/patient/dashboard',
      doctor: '/doctor/dashboard',
      receptionist: '/receptionist/desk',
      admin: '/admin/dashboard',
    };
    return <Navigate to={homeRoutes[user.role] || '/login'} replace />;
  }

  return <Outlet />;
};
