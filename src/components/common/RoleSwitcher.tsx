import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Stethoscope,
  ClipboardList,
  ShieldCheck,
  ChevronDown,
  Check,
} from 'lucide-react';
import { useAuthStore, UserRole } from '../../stores/authStore';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '../ui/DropdownMenu';
import { Button } from '../ui/Button';

export const RoleSwitcher: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { user, setRole } = useAuthStore();
  const navigate = useNavigate();

  const roleMeta: Record<
    UserRole,
    { label: string; icon: React.FC<{ className?: string }>; homeRoute: string; desc: string }
  > = {
    patient: {
      label: 'Patient',
      icon: User,
      homeRoute: '/patient/dashboard',
      desc: 'Bookings, live queue & vitals',
    },
    doctor: {
      label: 'Doctor',
      icon: Stethoscope,
      homeRoute: '/doctor/dashboard',
      desc: 'Queue desk & patient consults',
    },
    receptionist: {
      label: 'Receptionist',
      icon: ClipboardList,
      homeRoute: '/receptionist/desk',
      desc: 'Walk-ins & queue coordinator',
    },
    admin: {
      label: 'Administrator',
      icon: ShieldCheck,
      homeRoute: '/admin/dashboard',
      desc: 'Staff, clinics & reports',
    },
  };

  const handleSelectRole = (role: UserRole) => {
    setRole(role);
    navigate(roleMeta[role].homeRoute);
  };

  const currentRole = user?.role || 'patient';
  const CurrentIcon = roleMeta[currentRole].icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={`h-9 rounded-xl border-primary/30 bg-primary/5 hover:bg-primary/10 text-primary font-semibold gap-2 px-3 ${className}`}
        >
          <CurrentIcon className="h-4 w-4" />
          <span className="text-xs uppercase tracking-wider">{roleMeta[currentRole].label}</span>
          <ChevronDown className="h-3.5 w-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 p-2">
        <DropdownMenuLabel>Switch Role View</DropdownMenuLabel>
        <p className="px-2.5 pb-2 text-[11px] text-muted-foreground">
          Simulate distinct role experiences instantly:
        </p>
        <DropdownMenuSeparator />
        {(Object.keys(roleMeta) as UserRole[]).map((roleKey) => {
          const item = roleMeta[roleKey];
          const IconComponent = item.icon;
          const isActive = currentRole === roleKey;

          return (
            <DropdownMenuItem
              key={roleKey}
              onClick={() => handleSelectRole(roleKey)}
              className={`flex items-start justify-between py-2.5 px-2.5 rounded-lg my-0.5 ${
                isActive ? 'bg-primary/10 text-primary' : 'hover:bg-muted'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <div
                  className={`p-1.5 rounded-lg mt-0.5 ${
                    isActive ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
                  }`}
                >
                  <IconComponent className="h-3.5 w-3.5" />
                </div>
                <div>
                  <p className="font-semibold text-xs leading-none text-foreground">
                    {item.label}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    {item.desc}
                  </p>
                </div>
              </div>
              {isActive && <Check className="h-4 w-4 text-primary shrink-0 ms-2 mt-0.5" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
