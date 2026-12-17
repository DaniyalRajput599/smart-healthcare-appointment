import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Stethoscope, MapPin, ArrowRight, UserCheck, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export const LiveQueueHeroCard: React.FC = () => {
  const navigate = useNavigate();
  const [hasCheckedIn, setHasCheckedIn] = useState(false);

  const handleCheckIn = () => {
    setHasCheckedIn(true);
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#0D9488', '#14B8A6', '#10B981', '#F59E0B'],
      });
    } catch {
      // fallback if canvas not available
    }
  };

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const progressPercent = 70;
  const offset = circumference - (progressPercent / 100) * circumference;

  return (
    <Card className="border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card shadow-card hover:shadow-card-hover overflow-hidden relative">
      <div className="absolute top-0 end-0 h-40 w-40 bg-primary/5 rounded-bl-full pointer-events-none" />
      <CardContent className="p-5 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr] lg:items-center">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
                Live Clinic Queue
              </div>
              {hasCheckedIn ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Checked In at Clinic
                </span>
              ) : (
                <span className="text-xs text-amber-600 dark:text-amber-400 font-semibold bg-amber-500/10 px-2.5 py-0.5 rounded-full">
                  Waiting for Check-in
                </span>
              )}
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-foreground">
                You are in line with Dr. Sarah Johnson
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Stethoscope className="h-4 w-4 text-primary shrink-0" />
                  Cardiology Consultation
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-primary shrink-0" />
                  Room 302 &bull; 3rd Floor
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 max-w-lg">
              <div className="rounded-2xl border border-border bg-card/80 p-3 text-center sm:text-start shadow-sm">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Your Token</div>
                <div className="mt-1 font-mono text-2xl sm:text-3xl font-black text-primary">A-14</div>
              </div>
              <div className="rounded-2xl border border-border bg-card/80 p-3 text-center sm:text-start shadow-sm">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Now Serving</div>
                <div className="mt-1 font-mono text-2xl sm:text-3xl font-black text-amber-500">A-11</div>
              </div>
              <div className="rounded-2xl border border-border bg-card/80 p-3 text-center sm:text-start shadow-sm">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">People Ahead</div>
                <div className="mt-1 font-mono text-2xl sm:text-3xl font-black text-foreground">3</div>
              </div>
            </div>
          </div>

          {/* Progress Ring and Actions */}
          <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-card/90 p-5 shadow-sm">
            <div className="relative flex items-center justify-center w-28 h-28">
              <svg className="-rotate-90 w-28 h-28" viewBox="0 0 96 96" aria-label="Queue progress">
                <circle cx="48" cy="48" r={radius} stroke="var(--border)" strokeWidth="8" fill="transparent" />
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  stroke="var(--primary)"
                  strokeWidth="8"
                  fill="transparent"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Est. Wait</span>
                <span className="font-heading text-2xl font-black text-foreground">~15m</span>
              </div>
            </div>

            <div className="w-full flex flex-col gap-2">
              {!hasCheckedIn ? (
                <Button
                  onClick={handleCheckIn}
                  variant="default"
                  className="w-full gap-2 font-semibold shadow-sm"
                >
                  <UserCheck className="h-4 w-4" />
                  <span>I'm Here / Check-In</span>
                </Button>
              ) : (
                <div className="w-full text-center py-2 px-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 rounded-xl text-xs font-semibold">
                  Presence Confirmed &bull; Please wait in lounge
                </div>
              )}
              <Button
                variant="outline"
                onClick={() => navigate('/patient/queue')}
                className="w-full gap-2 text-xs"
              >
                <span>Full Queue Monitor</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
