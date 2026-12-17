import React from 'react';
import { Appointment } from '../../mocks/mockData';
import { Card, CardContent } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { StatusBadge } from './StatusBadge';
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  UserCheck,
  CalendarClock,
  XCircle,
  Stethoscope,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export interface AppointmentCardProps {
  appointment: Appointment;
  onReschedule?: (appointment: Appointment) => void;
  onCancel?: (appointment: Appointment) => void;
  onCheckIn?: (appointment: Appointment) => void;
  onJoinTeleconsult?: (appointment: Appointment) => void;
  className?: string;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  onReschedule,
  onCancel,
  onCheckIn,
  onJoinTeleconsult,
  className = '',
}) => {
  const isUpcoming = appointment.status === 'confirmed' || appointment.status === 'checked_in';
  const isCheckedIn = appointment.status === 'checked_in';

  return (
    <Card className={cn('border-border hover:border-primary/40 transition-all shadow-card', className)}>
      <CardContent className="p-5 sm:p-6 space-y-4">
        {/* Header: Status and Token */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/70">
          <div className="flex items-center gap-2">
            <StatusBadge status={appointment.status} />
            <span className="text-xs text-muted-foreground font-medium">
              for <strong className="text-foreground">{appointment.patientName}</strong>
            </span>
          </div>
          {appointment.tokenNumber && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-bold">
              <span>Token:</span>
              <span className="text-sm">{appointment.tokenNumber}</span>
            </div>
          )}
        </div>

        {/* Doctor & Details */}
        <div className="flex items-start gap-4">
          <Avatar
            src={appointment.doctorAvatarUrl}
            alt={appointment.doctorName}
            fallbackText={appointment.doctorName}
            size="lg"
            status="online"
          />
          <div className="space-y-1 min-w-0 flex-1">
            <h4 className="font-heading text-base font-bold text-foreground truncate">
              {appointment.doctorName}
            </h4>
            <div className="flex items-center gap-1.5 text-xs text-primary font-medium">
              <Stethoscope className="h-3.5 w-3.5" />
              <span>{appointment.doctorSpecialty}</span>
            </div>
            <p className="text-xs text-muted-foreground line-clamp-1">
              {appointment.reason}
            </p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 p-3 rounded-xl bg-muted/40 text-xs">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary shrink-0" />
            <div>
              <span className="text-[10px] text-muted-foreground uppercase block font-semibold">Date</span>
              <span className="font-semibold text-foreground">{appointment.date}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary shrink-0" />
            <div>
              <span className="text-[10px] text-muted-foreground uppercase block font-semibold">Time</span>
              <span className="font-semibold text-foreground">{appointment.time}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
            {appointment.type === 'teleconsult' ? (
              <Video className="h-4 w-4 text-teal-600 dark:text-teal-400 shrink-0" />
            ) : (
              <MapPin className="h-4 w-4 text-primary shrink-0" />
            )}
            <div className="truncate">
              <span className="text-[10px] text-muted-foreground uppercase block font-semibold">Location</span>
              <span className="font-semibold text-foreground truncate block">
                {appointment.type === 'teleconsult' ? 'Video Teleconsult' : appointment.roomNumber}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        {isUpcoming && (
          <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-border/70">
            {appointment.type === 'teleconsult' && (
              <Button
                size="sm"
                variant="default"
                onClick={() => onJoinTeleconsult?.(appointment)}
                className="gap-1.5"
              >
                <Video className="h-3.5 w-3.5" />
                <span>Join Teleconsult</span>
              </Button>
            )}

            {!isCheckedIn && appointment.type === 'in_clinic' && (
              <Button
                size="sm"
                variant="tealSubtle"
                onClick={() => onCheckIn?.(appointment)}
                className="gap-1.5"
              >
                <UserCheck className="h-3.5 w-3.5" />
                <span>Check In</span>
              </Button>
            )}

            <Button
              size="sm"
              variant="outline"
              onClick={() => onReschedule?.(appointment)}
              className="gap-1.5"
            >
              <CalendarClock className="h-3.5 w-3.5" />
              <span>Reschedule</span>
            </Button>

            <Button
              size="sm"
              variant="ghost"
              onClick={() => onCancel?.(appointment)}
              className="gap-1.5 text-destructive hover:bg-destructive/10"
            >
              <XCircle className="h-3.5 w-3.5" />
              <span>Cancel</span>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
