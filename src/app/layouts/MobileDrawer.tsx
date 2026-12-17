import React from 'react';
import { NavLink } from 'react-router-dom';
import { X, Tv } from 'lucide-react';
import { HealthcareLogo } from '../../components/common/HealthcareLogo';
import { useAuthStore } from '../../stores/authStore';
import { useUIStore } from '../../stores/uiStore';
import { LanguageSwitcher } from '../../components/common/LanguageSwitcher';
import { ThemeToggle } from '../../components/common/ThemeToggle';
import { RoleSwitcher } from '../../components/common/RoleSwitcher';

export const MobileDrawer: React.FC = () => {
  const { user } = useAuthStore();
  const { mobileMenuOpen, setMobileMenuOpen } = useUIStore();

  if (!mobileMenuOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Drawer Content */}
      <div className="relative w-4/5 max-w-xs bg-card border-e border-border h-full flex flex-col z-10 shadow-2xl p-4">
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <HealthcareLogo variant="full" size="sm" />
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-1.5 rounded-lg border border-border hover:bg-muted text-muted-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="py-4 space-y-4 flex-1 overflow-y-auto">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Current Session
            </p>
            <p className="text-sm font-bold text-foreground">{user?.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <RoleSwitcher className="w-full justify-between" />
            <div className="flex items-center justify-between gap-2 pt-2">
              <LanguageSwitcher className="flex-1 justify-center" />
              <ThemeToggle />
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <NavLink
              to="/display/cln-central"
              target="_blank"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-semibold"
            >
              <Tv className="h-4 w-4 text-amber-500" />
              <span>Waiting Room TV Display</span>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};
