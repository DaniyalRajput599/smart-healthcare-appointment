import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../../components/common/PageHeader';
import { StatCard } from '../../../components/common/StatCard';
import { Button } from '../../../components/ui/Button';
import { Card, CardContent } from '../../../components/ui/Card';
import { Avatar } from '../../../components/ui/Avatar';
import { LiveQueueHeroCard } from '../components/LiveQueueHeroCard';
import { VitalsChartCard } from '../components/VitalsChartCard';
import { RecentPrescriptionsCard } from '../components/RecentPrescriptionsCard';
import { ActivityTimelineCard } from '../components/ActivityTimelineCard';
import { INITIAL_APPOINTMENTS, INITIAL_DOCTORS } from '../../../mocks/mockData';
import { useAuthStore } from '../../../stores/authStore';
import {
  Calendar,
  Clock,
  FileText,
  Receipt,
  Plus,
  ChevronRight,
  ShieldCheck,
  Video,
  CheckCircle2,
} from 'lucide-react';

export const PatientDashboardPage: React.FC = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const nextAppointment = INITIAL_APPOINTMENTS[0];
  const myDoctors = INITIAL_DOCTORS.slice(0, 3);

  return (
    <div className="space-y-6 pb-8">
      {/* Page Header */}
      <PageHeader
        title={`Welcome back, ${user?.name || 'Alex'}`}
        description={`Today is ${new Intl.DateTimeFormat('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }).format(new Date())}. All systems and clinic queue services are operational.`}
        badge={{ label: 'Active Care Plan', variant: 'teal' }}
        actions={
          <Button
            onClick={() => navigate('/patient/book')}
            className="gap-2 shadow-sm font-semibold"
          >
            <Plus className="h-4 w-4" />
            Book Appointment
          </Button>
        }
      />

      {/* KPI Stat Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Upcoming Appointments"
          value="2"
          subtitle="Next: Tomorrow, 10:30 AM"
          change={{ value: '+1 new', isPositive: true }}
          icon={Calendar}
          accent="teal"
          chartData={[{ value: 1 }, { value: 2 }, { value: 2 }, { value: 3 }, { value: 2 }]}
        />
        <StatCard
          title="Today's Queue Token"
          value="#A-14"
          subtitle="Estimated: 15 mins"
          change={{ value: 'Serving A-11', isPositive: true }}
          icon={Clock}
          accent="amber"
          chartData={[{ value: 20 }, { value: 18 }, { value: 16 }, { value: 15 }]}
        />
        <StatCard
          title="Prescriptions"
          value="5"
          subtitle="2 active medications"
          change={{ value: 'Refill ready', isPositive: true }}
          icon={FileText}
          accent="emerald"
        />
        <StatCard
          title="Pending Invoices"
          value="$120.00"
          subtitle="1 pending copay"
          change={{ value: 'Due in 3 days', isPositive: false }}
          icon={Receipt}
          accent="crimson"
        />
      </div>

      {/* Hero Live Queue Card */}
      <LiveQueueHeroCard />

      {/* Two Column Grid: Next Appointment + My Doctors vs Vitals + Prescriptions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols on lg) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Next Appointment Card */}
          {nextAppointment && (
            <Card className="border-border hover:border-primary/40 transition-all shadow-card">
              <CardContent className="p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-border/70">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Next Confirmed Appointment
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      <ShieldCheck className="h-3 w-3" />
                      Confirmed
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold text-primary">
                    {nextAppointment.tokenNumber}
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <Avatar
                    src={nextAppointment.doctorAvatarUrl}
                    alt={nextAppointment.doctorName}
                    fallbackText={nextAppointment.doctorName}
                    size="lg"
                    status="online"
                  />
                  <div className="space-y-1 min-w-0 flex-1">
                    <h3 className="font-heading text-lg font-bold text-foreground">
                      {nextAppointment.doctorName}
                    </h3>
                    <p className="text-xs text-primary font-semibold">
                      {nextAppointment.doctorSpecialty} &bull; {nextAppointment.roomNumber}
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {nextAppointment.reason}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 p-3 rounded-xl bg-muted/40 text-xs">
                  <div>
                    <span className="text-[10px] uppercase text-muted-foreground block font-semibold">Date</span>
                    <span className="font-bold text-foreground">{nextAppointment.date}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-muted-foreground block font-semibold">Time</span>
                    <span className="font-bold text-foreground">{nextAppointment.time}</span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-[10px] uppercase text-muted-foreground block font-semibold">Type</span>
                    <span className="font-bold text-foreground capitalize">
                      {nextAppointment.type.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                  <Button
                    size="sm"
                    variant="tealSubtle"
                    onClick={() => navigate('/patient/appointments')}
                    className="gap-1.5"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Check In</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate('/patient/appointments')}
                  >
                    Reschedule
                  </Button>
                  <Button
                    size="sm"
                    variant="default"
                    onClick={() => navigate('/patient/appointments')}
                    className="gap-1.5"
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span>Join</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* My Doctors List */}
          <Card className="shadow-card">
            <CardContent className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Consultations
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    My Doctors
                  </h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/patient/doctors')}
                  className="text-primary hover:bg-primary/10 gap-1 text-xs"
                >
                  <span>Find More</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="space-y-3">
                {myDoctors.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl border border-border bg-card hover:bg-muted/30 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={doc.avatarUrl}
                        alt={doc.name}
                        fallbackText={doc.name}
                        size="md"
                        status="online"
                      />
                      <div className="min-w-0">
                        <h4 className="font-bold text-sm text-foreground truncate">{doc.name}</h4>
                        <p className="text-xs text-primary font-medium">{doc.specialty}</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => navigate(`/patient/book/${doc.id}`)}
                      className="text-xs shrink-0"
                    >
                      Book Again
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <ActivityTimelineCard />
        </div>

        {/* Right Column (5 cols on lg) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Health Biomarkers Chart */}
          <VitalsChartCard />

          {/* Recent Prescriptions */}
          <RecentPrescriptionsCard />
        </div>
      </div>
    </div>
  );
};
