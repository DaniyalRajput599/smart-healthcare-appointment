import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Clock,
  UserCheck,
  CalendarDays,
  FileText,
  CreditCard,
  Settings,
  Tv,
  ChevronLeft,
  ChevronRight,
  LucideIcon,
  Stethoscope,
  Users,
  Building2,
  BarChart3,
  CalendarClock,
} from 'lucide-react';
import { HealthcareLogo } from '../../components/common/HealthcareLogo';
import { useAuthStore, UserRole } from '../../stores/authStore';
import { useUIStore } from '../../stores/uiStore';
import { cn } from '../../lib/utils';
import { useTranslation } from 'react-i18next';

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export const Sidebar: React.FC = () => {
  const { user } = useAuthStore();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const location = useLocation();
  const { t } = useTranslation();

  const roleNavItems: Record<UserRole, NavItem[]> = {
    patient: [
      { label: t('nav.dashboard'), href: '/patient/dashboard', icon: LayoutDashboard },
      { label: t('nav.liveQueue'), href: '/patient/queue', icon: Clock, badge: 'Live' },
      { label: t('nav.appointments'), href: '/patient/appointments', icon: CalendarDays },
      { label: t('nav.doctors'), href: '/patient/doctors', icon: UserCheck },
      { label: t('nav.prescriptions'), href: '/patient/prescriptions', icon: FileText },
      { label: t('nav.invoices'), href: '/patient/invoices', icon: CreditCard },
      { label: t('nav.settings'), href: '/patient/settings', icon: Settings },
    ],
    doctor: [
      { label: t('nav.dashboard'), href: '/doctor/dashboard', icon: LayoutDashboard },
      { label: t('nav.liveQueue'), href: '/doctor/queue', icon: Clock, badge: 'Active' },
      { label: t('nav.schedule'), href: '/doctor/schedule', icon: CalendarClock },
      { label: t('nav.patients'), href: '/doctor/patients', icon: Users },
      { label: t('nav.settings'), href: '/doctor/settings', icon: Settings },
    ],
    receptionist: [
      { label: t('nav.walkInDesk'), href: '/receptionist/desk', icon: Stethoscope, badge: 'Desk' },
      { label: t('nav.liveQueue'), href: '/receptionist/queue', icon: Clock },
      { label: t('nav.appointments'), href: '/receptionist/appointments', icon: CalendarDays },
      { label: t('nav.settings'), href: '/receptionist/settings', icon: Settings },
    ],
    admin: [
      { label: t('nav.dashboard'), href: '/admin/dashboard', icon: LayoutDashboard },
      { label: t('nav.doctors'), href: '/admin/doctors', icon: UserCheck },
      { label: t('nav.staff'), href: '/admin/staff', icon: Users },
      { label: t('nav.departments'), href: '/admin/departments', icon: Building2 },
      { label: t('nav.reports'), href: '/admin/reports', icon: BarChart3 },
      { label: t('nav.settings'), href: '/admin/settings', icon: Settings },
    ],
  };

  const currentRole = user?.role || 'patient';
  const navItems = roleNavItems[currentRole];

  return (
    <aside
      className={cn(
        'relative hidden md:flex flex-col border-e border-border bg-card transition-all duration-300 z-30 select-none',
        sidebarCollapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-border/70">
        <NavLink to={`/${currentRole}/dashboard`} className="flex items-center gap-2 overflow-hidden">
          {sidebarCollapsed ? (
            <HealthcareLogo variant="symbol" size="md" />
          ) : (
            <HealthcareLogo variant="full" size="md" />
          )}
        </NavLink>
        <button
          onClick={toggleSidebar}
          className="hidden lg:flex p-1.5 rounded-lg border border-border bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
          {!sidebarCollapsed ? t('roles.activeRole') + `: ${currentRole}` : '•'}
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname.startsWith(item.href);

          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={cn(
                'group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
              title={sidebarCollapsed ? item.label : undefined}
            >
              <Icon
                className={cn(
                  'h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110',
                  isActive ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-primary'
                )}
              />
              {!sidebarCollapsed && (
                <span className="flex-1 truncate">{item.label}</span>
              )}
              {!sidebarCollapsed && item.badge && (
                <span
                  className={cn(
                    'px-2 py-0.5 text-[10px] rounded-full font-bold uppercase tracking-wider',
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-primary/10 text-primary'
                  )}
                >
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Waiting Room TV Display Quick Shortcut */}
      <div className="p-3 border-t border-border/70">
        <NavLink
          to="/display/cln-central"
          target="_blank"
          rel="noreferrer"
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-500/20 transition-all',
            sidebarCollapsed ? 'justify-center px-0' : ''
          )}
          title="Open Waiting Room TV Screen in new window"
        >
          <Tv className="h-4 w-4 shrink-0 text-amber-500" />
          {!sidebarCollapsed && (
            <div className="flex-1 truncate">
              <span className="block leading-tight">Waiting Room TV</span>
              <span className="text-[10px] opacity-75 font-normal">Opens live screen</span>
            </div>
          )}
        </NavLink>
      </div>
    </aside>
  );
};
