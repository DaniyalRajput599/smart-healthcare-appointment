import React from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { StatCard } from '../../../components/common/StatCard';
import { Button } from '../../../components/ui/Button';
import { Users, Clock, CheckCircle2, DollarSign } from 'lucide-react';
import { useAuthStore } from '../../../stores/authStore';
import { useNavigate } from 'react-router-dom';

export const DoctorDashboardPage: React.FC = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Doctor Console — ${user?.name || 'Dr. Sarah Johnson'}`}
        description="Room 302, Cardiology Pavilion &bull; Live Queue Status & Consultations"
        badge={{ label: 'Duty Active', variant: 'emerald' }}
        actions={
          <Button
            onClick={() => navigate('/doctor/queue')}
            className="gap-2 shadow-sm font-semibold"
          >
            <Clock className="h-4 w-4" />
            Open Queue Desk
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Patients Waiting"
          value="8"
          subtitle="Avg wait: 12 mins"
          change={{ value: '3 checked in', isPositive: true }}
          icon={Clock}
          accent="amber"
        />
        <StatCard
          title="Consultations Today"
          value="14"
          subtitle="Target: 22"
          change={{ value: '+4 vs yesterday', isPositive: true }}
          icon={CheckCircle2}
          accent="teal"
        />
        <StatCard
          title="Total Assigned"
          value="24"
          subtitle="10 booked, 14 walk-ins"
          icon={Users}
          accent="navy"
        />
        <StatCard
          title="Today's Revenue"
          value="$1,260"
          subtitle="Consultation fees"
          change={{ value: '+18% vs avg', isPositive: true }}
          icon={DollarSign}
          accent="emerald"
        />
      </div>
    </div>
  );
};
