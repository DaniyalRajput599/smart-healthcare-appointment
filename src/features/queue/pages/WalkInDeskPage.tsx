import React from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { StatCard } from '../../../components/common/StatCard';
import { Button } from '../../../components/ui/Button';
import { UserPlus, Users, Clock, AlertTriangle } from 'lucide-react';
import { useAuthStore } from '../../../stores/authStore';

export const WalkInDeskPage: React.FC = () => {
  const { user } = useAuthStore();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Walk-in Patient Desk & Triage"
        description={`Central Medical Pavilion &bull; Receptionist: ${user?.name || 'Emily Parker'}`}
        badge={{ label: 'Desk Active', variant: 'teal' }}
        actions={
          <Button className="gap-2 shadow-sm font-semibold">
            <UserPlus className="h-4 w-4" />
            Issue Walk-In Token
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Tokens Issued Today"
          value="46"
          subtitle="Walk-in arrivals"
          change={{ value: '+12% vs last week', isPositive: true }}
          icon={Users}
          accent="teal"
        />
        <StatCard
          title="Currently Waiting"
          value="18"
          subtitle="Across 6 doctors"
          icon={Clock}
          accent="amber"
        />
        <StatCard
          title="Avg Triage Wait"
          value="14m"
          subtitle="Target < 20m"
          change={{ value: '-3m faster', isPositive: true }}
          icon={Clock}
          accent="emerald"
        />
        <StatCard
          title="Emergency Flags"
          value="2"
          subtitle="Priority 1 Triaged"
          icon={AlertTriangle}
          accent="crimson"
        />
      </div>
    </div>
  );
};
