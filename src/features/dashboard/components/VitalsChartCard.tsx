import React, { useState } from 'react';
import { Card, CardContent } from '../../../components/ui/Card';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Activity, Heart, Droplets, TrendingUp } from 'lucide-react';
import { INITIAL_VITALS } from '../../../mocks/mockData';
import { cn } from '../../../lib/utils';

export const VitalsChartCard: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState<'bp' | 'hr' | 'glucose'>('bp');
  const vitals = INITIAL_VITALS;

  const metricsConfig = {
    bp: {
      label: 'Blood Pressure',
      current: `${vitals.bloodPressure.systolic}/${vitals.bloodPressure.diastolic}`,
      unit: 'mmHg',
      icon: Activity,
      color: '#0D9488',
      dataKey: 'bpSystolic',
      range: 'Target: < 120/80 mmHg',
      status: 'Optimal',
    },
    hr: {
      label: 'Heart Rate',
      current: `${vitals.heartRate.value}`,
      unit: 'bpm',
      icon: Heart,
      color: '#F59E0B',
      dataKey: 'hr',
      range: 'Resting target: 60-100 bpm',
      status: 'Normal',
    },
    glucose: {
      label: 'Fasting Glucose',
      current: `${vitals.bloodGlucose.value}`,
      unit: 'mg/dL',
      icon: Droplets,
      color: '#10B981',
      dataKey: 'glucose',
      range: 'Fasting target: 70-99 mg/dL',
      status: 'Normal',
    },
  };

  const current = metricsConfig[activeMetric];

  return (
    <Card className="shadow-card">
      <CardContent className="p-5 sm:p-6 space-y-4">
        {/* Header with Switcher Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Health Biomarkers
            </div>
            <h3 className="font-heading text-lg font-bold text-foreground">
              Vitals Trend & Analysis
            </h3>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-muted/70 self-start sm:self-auto">
            {(['bp', 'hr', 'glucose'] as const).map((key) => {
              const item = metricsConfig[key];
              const Icon = item.icon;
              const isActive = activeMetric === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveMetric(key)}
                  className={cn(
                    'px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all select-none',
                    isActive
                      ? 'bg-card text-primary shadow-sm font-bold'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden xs:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Metric summary */}
        <div className="flex items-baseline justify-between pt-1">
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-3xl font-black text-foreground">
              {current.current}
            </span>
            <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
              {current.unit}
            </span>
            <span className="ms-2 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
              <TrendingUp className="h-3 w-3" />
              {current.status}
            </span>
          </div>
          <span className="text-xs text-muted-foreground hidden sm:block">
            {current.range}
          </span>
        </div>

        {/* Chart */}
        <div className="h-44 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={vitals.history} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="vitals-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={current.color} stopOpacity={0.25} />
                  <stop offset="95%" stopColor={current.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--border)',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  fontSize: '12px',
                }}
                formatter={(val: number) => [`${val} ${current.unit}`, current.label]}
              />
              <Area
                type="monotone"
                dataKey={current.dataKey}
                stroke={current.color}
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#vitals-grad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
