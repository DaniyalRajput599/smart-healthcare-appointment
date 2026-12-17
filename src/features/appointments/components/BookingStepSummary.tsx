import React from 'react';
import { Doctor } from '../../../mocks/mockData';
import { Card, CardContent } from '../../../components/ui/Card';
import { Avatar } from '../../../components/ui/Avatar';
import { Calendar, Clock, MapPin, Video, User, FileText, ShieldCheck } from 'lucide-react';

export interface BookingStepSummaryProps {
  doctor: Doctor;
  date: string;
  time: string;
  patientName: string;
  type: 'in_clinic' | 'teleconsult';
  reason: string;
}

export const BookingStepSummary: React.FC<BookingStepSummaryProps> = ({
  doctor,
  date,
  time,
  patientName,
  type,
  reason,
}) => {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-2xl border border-primary/20 bg-primary/5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Avatar
            src={doctor.avatarUrl}
            alt={doctor.name}
            fallbackText={doctor.name}
            size="lg"
            status="online"
          />
          <div>
            <h4 className="font-heading text-base font-bold text-foreground">
              {doctor.name}
            </h4>
            <p className="text-xs text-primary font-semibold">{doctor.specialty} &bull; {doctor.title}</p>
          </div>
        </div>
        <div className="text-end">
          <span className="text-[10px] text-muted-foreground uppercase block font-semibold">Fee</span>
          <span className="font-heading text-xl font-black text-foreground">${doctor.consultationFee}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3.5 rounded-xl border border-border bg-card space-y-1">
          <div className="flex items-center gap-1.5 text-muted-foreground font-semibold uppercase text-[10px]">
            <Calendar className="h-3.5 w-3.5 text-primary" />
            <span>Appointment Date</span>
          </div>
          <p className="font-bold text-foreground text-sm">{date}</p>
        </div>

        <div className="p-3.5 rounded-xl border border-border bg-card space-y-1">
          <div className="flex items-center gap-1.5 text-muted-foreground font-semibold uppercase text-[10px]">
            <Clock className="h-3.5 w-3.5 text-primary" />
            <span>Time Slot</span>
          </div>
          <p className="font-bold text-foreground text-sm">{time}</p>
        </div>

        <div className="p-3.5 rounded-xl border border-border bg-card space-y-1">
          <div className="flex items-center gap-1.5 text-muted-foreground font-semibold uppercase text-[10px]">
            <User className="h-3.5 w-3.5 text-primary" />
            <span>Patient</span>
          </div>
          <p className="font-bold text-foreground text-sm">{patientName}</p>
        </div>

        <div className="p-3.5 rounded-xl border border-border bg-card space-y-1">
          <div className="flex items-center gap-1.5 text-muted-foreground font-semibold uppercase text-[10px]">
            {type === 'teleconsult' ? (
              <Video className="h-3.5 w-3.5 text-primary" />
            ) : (
              <MapPin className="h-3.5 w-3.5 text-primary" />
            )}
            <span>Location / Mode</span>
          </div>
          <p className="font-bold text-foreground text-sm">
            {type === 'teleconsult' ? 'Virtual Teleconsult' : doctor.roomNumber}
          </p>
        </div>
      </div>

      <div className="p-3.5 rounded-xl border border-border bg-card text-xs space-y-1">
        <div className="flex items-center gap-1.5 text-muted-foreground font-semibold uppercase text-[10px]">
          <FileText className="h-3.5 w-3.5 text-primary" />
          <span>Chief Complaint</span>
        </div>
        <p className="text-foreground">{reason}</p>
      </div>

      <div className="flex items-center gap-2 p-3 rounded-xl bg-muted/40 border border-border text-xs text-muted-foreground">
        <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
        <span>Free cancellation up to 2 hours prior to scheduled consultation.</span>
      </div>
    </div>
  );
};
