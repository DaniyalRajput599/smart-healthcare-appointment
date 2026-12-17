import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Clock,
  CalendarDays,
  UserCheck,
  Stethoscope,
  Users,
  Settings,
  LucideIcon,
} from 'lucide-react';
import { useAuthStore, UserRole } from '../../stores/authStore';
import { cn } from '../../lib/utils';
import { useTranslation } from 'react-i18next';

export const MobileNav: React.FC = () => {
  const { user } = useAuthStore();
  const location = useLocation();
  const { t } = useTranslation();

  const currentRole = user?.role || 'patient';

  const roleNavItems: Record<UserRole, { label: string; href: string; icon: LucideIcon }[]> = {
    patient: [
      { label: t('nav.dashboard'), href: '/patient/dashboard', icon: LayoutDashboard },
      { label: t('nav.liveQueue'), href: '/patient/queue', icon: Clock },
      { label: t('nav.appointments'), href: '/patient/appointments', icon: CalendarDays },
      { label: t('nav.doctors'), href: '/patient/doctors', icon: UserCheck },
      { label: t('nav.settings'), href: '/patient/settings', icon: Settings },
    ],
    doctor: [
      { label: t('nav.dashboard'), href: '/doctor/dashboard', icon: LayoutDashboard },
      { label: t('nav.liveQueue'), href: '/doctor/queue', icon: Clock },
      { label: t('nav.patients'), href: '/doctor/patients', icon: Users },
      { label: t('nav.settings'), href: '/doctor/settings', icon: Settings },
    ],
    receptionist: [
      { label: t('nav.walkInDesk'), href: '/receptionist/desk', icon: Stethoscope },
      { label: t('nav.liveQueue'), href: '/receptionist/queue', icon: Clock },
      { label: t('nav.appointments'), href: '/receptionist/appointments', icon: CalendarDays },
      { label: t('nav.settings'), href: '/receptionist/settings', icon: Settings },
    ],
    admin: [
      { label: t('nav.dashboard'), href: '/admin/dashboard', icon: LayoutDashboard },
      { label: t('nav.doctors'), href: '/admin/doctors', icon: UserCheck },
      { label: t('nav.staff'), href: '/admin/staff', icon: Users },
      { label: t('nav.settings'), href: '/admin/settings', icon: Settings },
    ],
  };

  const navItems = roleNavItems[currentRole] || roleNavItems.patient;

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-card/90 backdrop-blur-lg border-t border-border px-2 py-1.5 flex items-center justify-around safe-area-pb">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname.startsWith(item.href);

        return (
          <NavLink
            key={item.href}
            to={item.href}
            className={cn(
              'flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all',
              isActive
                ? 'text-primary font-bold'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <div
              className={cn(
                'p-1 rounded-lg transition-transform duration-200',
                isActive && 'bg-primary/10'
              )}
            >
              <Icon className="h-4 w-4" />
            </div>
            <span className="text-[10px] mt-0.5 leading-none">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};
