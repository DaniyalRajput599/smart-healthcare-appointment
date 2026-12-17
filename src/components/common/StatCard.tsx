import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { ResponsiveContainer, LineChart, Line } from 'recharts';
import { cn } from '../../lib/utils';

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: {
    value: string;
    isPositive: boolean;
    timeframe?: string;
  };
  icon: LucideIcon;
  accent?: 'teal' | 'navy' | 'amber' | 'emerald' | 'crimson';
  subtitle?: string;
  chartData?: { value: number }[];
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  accent = 'teal',
  subtitle,
  chartData,
  className = '',
}) => {
  const accentStyles = {
    teal: {
      iconBg: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
      lineStroke: '#0D9488',
    },
    navy: {
      iconBg: 'bg-slate-900/10 text-slate-800 dark:text-slate-200 dark:bg-slate-800/40',
      lineStroke: '#0F172A',
    },
    amber: {
      iconBg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      lineStroke: '#F59E0B',
    },
    emerald: {
      iconBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      lineStroke: '#10B981',
    },
    crimson: {
      iconBg: 'bg-red-500/10 text-red-600 dark:text-red-400',
      lineStroke: '#EF4444',
    },
  };

  const currentAccent = accentStyles[accent];

  return (
    <Card className={cn('overflow-hidden relative group', className)}>
      <CardContent className="p-5 flex flex-col justify-between h-full space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {title}
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                {value}
              </span>
              {subtitle && (
                <span className="text-xs text-muted-foreground font-medium">
                  {subtitle}
                </span>
              )}
            </div>
          </div>
          <div className={cn('p-3 rounded-xl transition-transform duration-300 group-hover:scale-110', currentAccent.iconBg)}>
            <Icon className="h-5 w-5" />
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          {change ? (
            <div className="flex items-center gap-1.5 text-xs font-semibold">
              <span
                className={cn(
                  'inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full',
                  change.isPositive
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : 'bg-red-500/10 text-red-600 dark:text-red-400'
                )}
              >
                {change.isPositive ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {change.value}
              </span>
              {change.timeframe && (
                <span className="text-muted-foreground font-normal">
                  {change.timeframe}
                </span>
              )}
            </div>
          ) : (
            <div />
          )}

          {chartData && chartData.length > 0 && (
            <div className="h-9 w-20 ms-auto">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke={currentAccent.lineStroke}
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={true}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
