import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../../components/common/PageHeader';
import { AppointmentCard } from '../../../components/common/AppointmentCard';
import { EmptyState } from '../../../components/common/EmptyState';
import { LoadingSkeleton } from '../../../components/common/LoadingSkeleton';
import { Button } from '../../../components/ui/Button';
import { RescheduleModal, CancelModal } from '../components/AppointmentActionModals';
import { Appointment } from '../../../mocks/mockData';
import { appointmentService } from '../services/appointmentService';
import { Plus, Calendar, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '../../../lib/utils';

export const MyAppointmentsPage: React.FC = () => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');

  const [rescheduleTarget, setRescheduleTarget] = useState<Appointment | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Appointment | null>(null);

  const fetchAppointments = async () => {
    setIsLoading(true);
    try {
      const data = await appointmentService.getAppointments();
      setAppointments(data);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleCheckIn = async (apt: Appointment) => {
    await appointmentService.checkInAppointment(apt.id);
    await fetchAppointments();
    alert(`Checked in for ${apt.doctorName}. Please proceed to ${apt.roomNumber}.`);
  };

  const handleReschedule = async (date: string, time: string) => {
    if (!rescheduleTarget) return;
    await appointmentService.rescheduleAppointment(rescheduleTarget.id, date, time);
    await fetchAppointments();
  };

  const handleCancel = async (reason: string) => {
    if (!cancelTarget) return;
    await appointmentService.cancelAppointment(cancelTarget.id, reason);
    await fetchAppointments();
  };

  const filtered = appointments.filter((apt) => {
    if (activeTab === 'upcoming') {
      return apt.status === 'confirmed' || apt.status === 'checked_in' || apt.status === 'pending';
    }
    if (activeTab === 'completed') {
      return apt.status === 'completed';
    }
    return apt.status === 'cancelled' || apt.status === 'no_show';
  });

  return (
    <div className="space-y-6 pb-12">
      <PageHeader
        title="My Appointments"
        description="View consultation history, track upcoming visits, reschedule times, or check-in."
        badge={{ label: `${appointments.length} Total Bookings`, variant: 'teal' }}
        actions={
          <Button onClick={() => navigate('/patient/book')} className="gap-2 font-semibold">
            <Plus className="h-4 w-4" />
            Book New Appointment
          </Button>
        }
      />

      {/* Tabs Row */}
      <div className="flex items-center gap-2 p-1 rounded-xl bg-card border border-border w-fit">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={cn(
            'px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all',
            activeTab === 'upcoming'
              ? 'bg-primary text-primary-foreground font-bold shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>Upcoming</span>
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={cn(
            'px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all',
            activeTab === 'completed'
              ? 'bg-primary text-primary-foreground font-bold shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>Completed</span>
        </button>
        <button
          onClick={() => setActiveTab('cancelled')}
          className={cn(
            'px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all',
            activeTab === 'cancelled'
              ? 'bg-primary text-primary-foreground font-bold shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <XCircle className="h-3.5 w-3.5" />
          <span>Cancelled</span>
        </button>
      </div>

      {/* Listing Content */}
      {isLoading ? (
        <LoadingSkeleton type="card" count={3} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={`No ${activeTab} appointments found`}
          description={
            activeTab === 'upcoming'
              ? 'You do not have any pending or confirmed bookings. Schedule a visit with a top specialist today.'
              : `You have no ${activeTab} appointments recorded in your medical history.`
          }
          action={
            activeTab === 'upcoming'
              ? {
                  label: 'Book an Appointment',
                  onClick: () => navigate('/patient/book'),
                }
              : undefined
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onReschedule={(apt) => setRescheduleTarget(apt)}
              onCancel={(apt) => setCancelTarget(apt)}
              onCheckIn={handleCheckIn}
              onJoinTeleconsult={() => alert(`Starting video teleconsult with ${appointment.doctorName}...`)}
            />
          ))}
        </div>
      )}

      {/* Action Modals */}
      <RescheduleModal
        isOpen={!!rescheduleTarget}
        appointment={rescheduleTarget}
        onClose={() => setRescheduleTarget(null)}
        onConfirm={handleReschedule}
      />

      <CancelModal
        isOpen={!!cancelTarget}
        appointment={cancelTarget}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleCancel}
      />
    </div>
  );
};
