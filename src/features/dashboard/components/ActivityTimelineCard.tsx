import React from 'react';
import { Card, CardContent } from '../../../components/ui/Card';
import { Clock, CheckCircle2, FileText, CreditCard, HeartPulse } from 'lucide-react';

export const ActivityTimelineCard: React.FC = () => {
  const events = [
    {
      id: '1',
      title: 'Lab Review Uploaded',
      description: 'Cardiology lipid profile uploaded by Dr. Sarah Johnson',
      time: 'Today, 09:30 AM',
      icon: FileText,
      color: 'bg-primary/10 text-primary',
    },
    {
      id: '2',
      title: 'Queue Token Issued',
      description: 'Assigned Token #A-14 for upcoming consultation',
      time: 'Today, 08:00 AM',
      icon: Clock,
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    },
    {
      id: '3',
      title: 'Invoice Paid',
      description: 'Receipt #INV-2026-0038 cleared via Card ($85.00)',
      time: 'Yesterday, 04:15 PM',
      icon: CreditCard,
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    },
    {
      id: '4',
      title: 'Follow-up Confirmed',
      description: 'General checkup completed with Dr. Ayesha Khan',
      time: 'Oct 18, 11:45 AM',
      icon: CheckCircle2,
      color: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
    },
  ];

  return (
    <Card className="shadow-card">
      <CardContent className="p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Timeline
            </div>
            <h3 className="font-heading text-lg font-bold text-foreground">
              Recent Activity
            </h3>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted text-[11px] font-medium text-muted-foreground">
            <HeartPulse className="h-3.5 w-3.5 text-primary" />
            <span>Real-time stream</span>
          </div>
        </div>

        <div className="space-y-4 pt-1">
          {events.map((ev, index) => {
            const Icon = ev.icon;
            const isLast = index === events.length - 1;

            return (
              <div key={ev.id} className="flex items-start gap-3 relative">
                {/* Connecting line */}
                {!isLast && (
                  <div className="absolute top-9 start-4 bottom-0 w-px bg-border -translate-x-1/2" />
                )}
                <div className={`p-2 rounded-xl shrink-0 z-10 ${ev.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <h5 className="font-semibold text-xs sm:text-sm text-foreground truncate">
                      {ev.title}
                    </h5>
                    <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                      {ev.time}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {ev.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
