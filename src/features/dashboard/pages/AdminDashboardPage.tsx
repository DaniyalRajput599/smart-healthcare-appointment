import React from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { StatCard } from '../../../components/common/StatCard';
import { Button } from '../../../components/ui/Button';
import { Users, DollarSign, Activity, FileSpreadsheet } from 'lucide-react';
import { useAuthStore } from '../../../stores/authStore';

export const AdminDashboardPage: React.FC = () => {
  const { user } = useAuthStore();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Hospital Administration & Analytics"
        description={`Executive Overview &bull; Administrator: ${user?.name || 'Marcus Vance'}`}
        badge={{ label: 'Operational Status: Optimal', variant: 'emerald' }}
        actions={
          <Button variant="outline" className="gap-2 shadow-sm font-semibold">
            <FileSpreadsheet className="h-4 w-4" />
            Export Monthly Report
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Daily Footfall"
          value="184"
          subtitle="Total clinic visitors"
          change={{ value: '+8.4%', isPositive: true }}
          icon={Users}
          accent="teal"
          chartData={[{ value: 120 }, { value: 140 }, { value: 165 }, { value: 184 }]}
        />
        <StatCard
          title="Doctors on Duty"
          value="18 / 20"
          subtitle="90% staff utilization"
          icon={Activity}
          accent="emerald"
        />
        <StatCard
          title="Avg Clinic Wait Time"
          value="11.5m"
          subtitle="Goal: < 15 mins"
          change={{ value: '-2.1m improved', isPositive: true }}
          icon={Activity}
          accent="amber"
        />
        <StatCard
          title="Today's Total Revenue"
          value="$9,420"
          subtitle="Consults + diagnostics"
          change={{ value: '+14% target', isPositive: true }}
          icon={DollarSign}
          accent="teal"
        />
      </div>
    </div>
  );
};
