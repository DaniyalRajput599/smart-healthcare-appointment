import React, { Suspense, lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { DashboardLayout } from './layouts/DashboardLayout';
import { RoleGuard } from './guards/RoleGuard';
import { useAuthStore, UserRole } from '../stores/authStore';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';

// Lazy-loaded pages
const LoginPage = lazy(() =>
  import('../features/auth/pages/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const WaitingRoomDisplayPage = lazy(() =>
  import('../features/queue/pages/WaitingRoomDisplayPage').then((m) => ({
    default: m.WaitingRoomDisplayPage,
  }))
);

// Patient Pages
const PatientDashboardPage = lazy(() =>
  import('../features/dashboard/pages/PatientDashboardPage').then((m) => ({
    default: m.PatientDashboardPage,
  }))
);
const FindDoctorsPage = lazy(() =>
  import('../features/doctors/pages/FindDoctorsPage').then((m) => ({
    default: m.FindDoctorsPage,
  }))
);
const DoctorProfilePage = lazy(() =>
  import('../features/doctors/pages/DoctorProfilePage').then((m) => ({
    default: m.DoctorProfilePage,
  }))
);
const BookAppointmentPage = lazy(() =>
  import('../features/appointments/pages/BookAppointmentPage').then((m) => ({
    default: m.BookAppointmentPage,
  }))
);
const MyAppointmentsPage = lazy(() =>
  import('../features/appointments/pages/MyAppointmentsPage').then((m) => ({
    default: m.MyAppointmentsPage,
  }))
);
const PrescriptionsPage = lazy(() =>
  import('../features/prescriptions/pages/PrescriptionsPage').then((m) => ({
    default: m.PrescriptionsPage,
  }))
);
const InvoicesPage = lazy(() =>
  import('../features/billing/pages/InvoicesPage').then((m) => ({
    default: m.InvoicesPage,
  }))
);
const PatientSettingsPage = lazy(() =>
  import('../features/patients/pages/PatientSettingsPage').then((m) => ({
    default: m.PatientSettingsPage,
  }))
);

// Doctor Pages
const DoctorDashboardPage = lazy(() =>
  import('../features/dashboard/pages/DoctorDashboardPage').then((m) => ({
    default: m.DoctorDashboardPage,
  }))
);

// Receptionist Pages
const WalkInDeskPage = lazy(() =>
  import('../features/queue/pages/WalkInDeskPage').then((m) => ({
    default: m.WalkInDeskPage,
  }))
);

// Admin Pages
const AdminDashboardPage = lazy(() =>
  import('../features/dashboard/pages/AdminDashboardPage').then((m) => ({
    default: m.AdminDashboardPage,
  }))
);

// Root Redirect component based on current user session role
const RootRedirect: React.FC = () => {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  const homeMap: Record<UserRole, string> = {
    patient: '/patient/dashboard',
    doctor: '/doctor/dashboard',
    receptionist: '/receptionist/desk',
    admin: '/admin/dashboard',
  };

  return <Navigate to={homeMap[user.role] || '/patient/dashboard'} replace />;
};

const PageSuspense: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Suspense
    fallback={
      <div className="p-6">
        <LoadingSkeleton type="card" count={2} />
      </div>
    }
  >
    {children}
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootRedirect />,
  },
  {
    path: '/login',
    element: (
      <PageSuspense>
        <LoginPage />
      </PageSuspense>
    ),
  },
  {
    path: '/display/:clinicId',
    element: (
      <PageSuspense>
        <WaitingRoomDisplayPage />
      </PageSuspense>
    ),
  },
  // Patient Portal
  {
    path: '/patient',
    element: <RoleGuard allowedRoles={['patient']} />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: 'dashboard',
            element: (
              <PageSuspense>
                <PatientDashboardPage />
              </PageSuspense>
            ),
          },
          {
            path: 'queue',
            element: (
              <PageSuspense>
                <PatientDashboardPage />
              </PageSuspense>
            ),
          },
          {
            path: 'appointments',
            element: (
              <PageSuspense>
                <MyAppointmentsPage />
              </PageSuspense>
            ),
          },
          {
            path: 'doctors',
            element: (
              <PageSuspense>
                <FindDoctorsPage />
              </PageSuspense>
            ),
          },
          {
            path: 'doctors/:id',
            element: (
              <PageSuspense>
                <DoctorProfilePage />
              </PageSuspense>
            ),
          },
          {
            path: 'book',
            element: (
              <PageSuspense>
                <BookAppointmentPage />
              </PageSuspense>
            ),
          },
          {
            path: 'book/:doctorId',
            element: (
              <PageSuspense>
                <BookAppointmentPage />
              </PageSuspense>
            ),
          },
          {
            path: 'prescriptions',
            element: (
              <PageSuspense>
                <PrescriptionsPage />
              </PageSuspense>
            ),
          },
          {
            path: 'invoices',
            element: (
              <PageSuspense>
                <InvoicesPage />
              </PageSuspense>
            ),
          },
          {
            path: 'settings',
            element: (
              <PageSuspense>
                <PatientSettingsPage />
              </PageSuspense>
            ),
          },
        ],
      },
    ],
  },
  // Doctor Portal
  {
    path: '/doctor',
    element: <RoleGuard allowedRoles={['doctor']} />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: 'dashboard',
            element: (
              <PageSuspense>
                <DoctorDashboardPage />
              </PageSuspense>
            ),
          },
          {
            path: 'queue',
            element: (
              <PageSuspense>
                <DoctorDashboardPage />
              </PageSuspense>
            ),
          },
          {
            path: 'schedule',
            element: (
              <PageSuspense>
                <DoctorDashboardPage />
              </PageSuspense>
            ),
          },
          {
            path: 'patients',
            element: (
              <PageSuspense>
                <DoctorDashboardPage />
              </PageSuspense>
            ),
          },
          {
            path: 'settings',
            element: (
              <PageSuspense>
                <DoctorDashboardPage />
              </PageSuspense>
            ),
          },
        ],
      },
    ],
  },
  // Receptionist Portal
  {
    path: '/receptionist',
    element: <RoleGuard allowedRoles={['receptionist']} />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: 'desk',
            element: (
              <PageSuspense>
                <WalkInDeskPage />
              </PageSuspense>
            ),
          },
          {
            path: 'queue',
            element: (
              <PageSuspense>
                <WalkInDeskPage />
              </PageSuspense>
            ),
          },
          {
            path: 'appointments',
            element: (
              <PageSuspense>
                <WalkInDeskPage />
              </PageSuspense>
            ),
          },
          {
            path: 'settings',
            element: (
              <PageSuspense>
                <WalkInDeskPage />
              </PageSuspense>
            ),
          },
        ],
      },
    ],
  },
  // Administrator Portal
  {
    path: '/admin',
    element: <RoleGuard allowedRoles={['admin']} />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: 'dashboard',
            element: (
              <PageSuspense>
                <AdminDashboardPage />
              </PageSuspense>
            ),
          },
          {
            path: 'doctors',
            element: (
              <PageSuspense>
                <AdminDashboardPage />
              </PageSuspense>
            ),
          },
          {
            path: 'staff',
            element: (
              <PageSuspense>
                <AdminDashboardPage />
              </PageSuspense>
            ),
          },
          {
            path: 'departments',
            element: (
              <PageSuspense>
                <AdminDashboardPage />
              </PageSuspense>
            ),
          },
          {
            path: 'reports',
            element: (
              <PageSuspense>
                <AdminDashboardPage />
              </PageSuspense>
            ),
          },
          {
            path: 'settings',
            element: (
              <PageSuspense>
                <AdminDashboardPage />
              </PageSuspense>
            ),
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
], { basename: import.meta.env.BASE_URL });

