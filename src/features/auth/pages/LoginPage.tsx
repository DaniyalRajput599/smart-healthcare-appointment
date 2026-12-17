import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Stethoscope,
  ClipboardList,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { HealthcareLogo } from '../../../components/common/HealthcareLogo';
import { useAuthStore, UserRole, MOCK_USERS } from '../../../stores/authStore';
import { Card, CardContent } from '../../../components/ui/Card';
import { Avatar } from '../../../components/ui/Avatar';
import { ThemeToggle } from '../../../components/common/ThemeToggle';
import { LanguageSwitcher } from '../../../components/common/LanguageSwitcher';

export const LoginPage: React.FC = () => {
  const { setRole } = useAuthStore();
  const navigate = useNavigate();

  const rolesList: {
    role: UserRole;
    title: string;
    description: string;
    badge: string;
    icon: React.FC<{ className?: string }>;
    homeRoute: string;
  }[] = [
    {
      role: 'patient',
      title: 'Patient Portal',
      description: 'Book doctor appointments, track live queue wait times, and manage vitals.',
      badge: 'Most Popular',
      icon: User,
      homeRoute: '/patient/dashboard',
    },
    {
      role: 'doctor',
      title: 'Doctor Console',
      description: 'Manage active patient queues, write consult notes, and configure availability.',
      badge: 'Clinician',
      icon: Stethoscope,
      homeRoute: '/doctor/dashboard',
    },
    {
      role: 'receptionist',
      title: 'Reception & Triage',
      description: 'Issue walk-in queue tokens, prioritize triage emergencies, and register arrivals.',
      badge: 'Front Desk',
      icon: ClipboardList,
      homeRoute: '/receptionist/desk',
    },
    {
      role: 'admin',
      title: 'Clinic Administration',
      description: 'Staff allocation, department management, and operational analytics reports.',
      badge: 'Management',
      icon: ShieldCheck,
      homeRoute: '/admin/dashboard',
    },
  ];

  const handleSelectRole = (role: UserRole, targetRoute: string) => {
    setRole(role);
    navigate(targetRoute);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-between p-4 sm:p-6 lg:p-8">
      {/* Top Header */}
      <header className="flex items-center justify-between max-w-6xl w-full mx-auto pb-4">
        <HealthcareLogo size="lg" />
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl w-full mx-auto my-auto py-8 text-center space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Interactive Demo Sandbox — Instant Role Selection</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-black text-foreground tracking-tight">
            Welcome to <span className="text-primary">Healthcare</span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            Select a role below to explore the customized workflow, live queue management, and specialized dashboard for that persona.
          </p>
        </div>

        {/* Role Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-start">
          {rolesList.map((item) => {
            const mockUser = MOCK_USERS[item.role];
            const Icon = item.icon;

            return (
              <Card
                key={item.role}
                onClick={() => handleSelectRole(item.role, item.homeRoute)}
                className="cursor-pointer group border-border hover:border-primary/50 transition-all duration-300 hover:shadow-card-hover relative overflow-hidden"
              >
                <div className="absolute top-0 end-0 h-24 w-24 bg-primary/5 rounded-bl-full pointer-events-none transition-transform duration-300 group-hover:scale-125" />
                <CardContent className="p-5 sm:p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={mockUser.avatarUrl}
                        alt={mockUser.name}
                        fallbackText={mockUser.name}
                        size="md"
                        status="online"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-heading text-base font-bold text-foreground">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Logged as: <strong className="text-foreground">{mockUser.name}</strong>
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                      {item.badge}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>

                  <div className="pt-2 flex items-center justify-between border-t border-border/60">
                    <span className="text-xs font-semibold text-primary group-hover:underline flex items-center gap-1">
                      Enter as {mockUser.name}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                    <div className="p-2 rounded-lg bg-muted group-hover:bg-primary group-hover:text-white transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-muted-foreground py-4 border-t border-border/50 max-w-6xl w-full mx-auto">
        Healthcare Appointment & Queue System &bull; Frontend Demonstration Architecture
      </footer>
    </div>
  );
};
