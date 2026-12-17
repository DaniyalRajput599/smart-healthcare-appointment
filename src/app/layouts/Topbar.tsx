import React from 'react';
import { Menu, Search, Bell, LogOut, Shield } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useUIStore } from '../../stores/uiStore';
import { RoleSwitcher } from '../../components/common/RoleSwitcher';
import { ThemeToggle } from '../../components/common/ThemeToggle';
import { LanguageSwitcher } from '../../components/common/LanguageSwitcher';
import { Avatar } from '../../components/ui/Avatar';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '../../components/ui/DropdownMenu';
import { useTranslation } from 'react-i18next';
import { Input } from '../../components/ui/Input';

export const Topbar: React.FC = () => {
  const { user, logout } = useAuthStore();
  const { setMobileMenuOpen } = useUIStore();
  const { t } = useTranslation();

  return (
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6 gap-3">
      {/* Left: Mobile hamburger & Search bar */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden p-2 rounded-xl border border-border bg-card hover:bg-muted text-foreground transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="w-full hidden sm:block">
          <Input
            type="search"
            placeholder={t('common.search')}
            leftIcon={<Search className="h-4 w-4" />}
            className="h-9 bg-muted/50 border-border/80 focus-visible:bg-card"
          />
        </div>
      </div>

      {/* Right: Actions, Role Switcher, Controls & User Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Role Switcher */}
        <RoleSwitcher />

        {/* Language Switcher */}
        <div className="hidden xs:block">
          <LanguageSwitcher />
        </div>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications Icon */}
        <button
          className="relative p-2 rounded-xl border border-border bg-card hover:bg-muted text-foreground transition-colors"
          aria-label={t('common.notifications')}
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 end-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-card animate-pulse" />
        </button>

        {/* User Avatar & Profile Dropdown */}
        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 rounded-xl p-1 hover:bg-muted transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <Avatar
                  src={user.avatarUrl}
                  alt={user.name}
                  fallbackText={user.name}
                  size="sm"
                  status="online"
                />
                <div className="hidden lg:flex flex-col text-start">
                  <span className="text-xs font-bold leading-tight text-foreground truncate max-w-[120px]">
                    {user.name}
                  </span>
                  <span className="text-[10px] text-muted-foreground capitalize">
                    {user.specialty || user.role}
                  </span>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 p-1.5">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-0.5">
                  <p className="text-xs font-bold text-foreground">{user.name}</p>
                  <p className="text-[11px] text-muted-foreground font-normal truncate">
                    {user.email}
                  </p>
                  {user.mrn && (
                    <span className="inline-block text-[10px] text-primary font-mono mt-0.5">
                      {user.mrn}
                    </span>
                  )}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-xs gap-2">
                <Shield className="h-3.5 w-3.5 text-muted-foreground" />
                <span>Account & Security</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={logout}
                className="text-xs gap-2 text-destructive focus:bg-destructive/10 focus:text-destructive"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{t('nav.logout')}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
};
