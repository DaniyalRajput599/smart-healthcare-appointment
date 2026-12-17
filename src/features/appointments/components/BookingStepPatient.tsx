import React from 'react';
import { FamilyMember } from '../../../mocks/mockData';
import { Card } from '../../../components/ui/Card';
import { User, Users, Video, Building2, Check } from 'lucide-react';
import { cn } from '../../../lib/utils';

export interface BookingStepPatientProps {
  familyMembers: FamilyMember[];
  selectedPatientId: string;
  onSelectPatient: (member: FamilyMember) => void;
  type: 'in_clinic' | 'teleconsult';
  onChangeType: (type: 'in_clinic' | 'teleconsult') => void;
  reason: string;
  onChangeReason: (reason: string) => void;
  error?: string;
}

export const BookingStepPatient: React.FC<BookingStepPatientProps> = ({
  familyMembers,
  selectedPatientId,
  onSelectPatient,
  type,
  onChangeType,
  reason,
  onChangeReason,
  error,
}) => {
  return (
    <div className="space-y-6">
      {/* 1. Select Patient Profile */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
          Who is this consultation for?
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {familyMembers.map((member) => {
            const isSelected = selectedPatientId === member.id;

            return (
              <Card
                key={member.id}
                onClick={() => onSelectPatient(member)}
                className={cn(
                  'cursor-pointer border p-3.5 transition-all text-center select-none flex flex-col items-center justify-center space-y-1.5',
                  isSelected
                    ? 'border-primary bg-primary/10 ring-2 ring-primary/20 shadow-sm'
                    : 'border-border bg-card hover:border-primary/40'
                )}
              >
                <div
                  className={cn(
                    'p-2 rounded-full',
                    isSelected ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
                  )}
                >
                  <User className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <span className="font-bold text-xs text-foreground block truncate">
                    {member.name}
                  </span>
                  <span className="text-[10px] text-muted-foreground block capitalize">
                    {member.relationship} ({member.age}y)
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* 2. Consultation Mode */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
          Consultation Mode
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Card
            onClick={() => onChangeType('in_clinic')}
            className={cn(
              'cursor-pointer border p-4 transition-all flex items-center justify-between select-none',
              type === 'in_clinic'
                ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                : 'border-border bg-card hover:border-primary/40'
            )}
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h5 className="font-bold text-sm text-foreground">In-Clinic Visit</h5>
                <p className="text-xs text-muted-foreground">Physical consultation at hospital pavilion</p>
              </div>
            </div>
            {type === 'in_clinic' && <Check className="h-4 w-4 text-primary shrink-0" />}
          </Card>

          <Card
            onClick={() => onChangeType('teleconsult')}
            className={cn(
              'cursor-pointer border p-4 transition-all flex items-center justify-between select-none',
              type === 'teleconsult'
                ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                : 'border-border bg-card hover:border-primary/40'
            )}
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
                <Video className="h-5 w-5" />
              </div>
              <div>
                <h5 className="font-bold text-sm text-foreground">Virtual Teleconsult</h5>
                <p className="text-xs text-muted-foreground">Secure high-definition video call</p>
              </div>
            </div>
            {type === 'teleconsult' && <Check className="h-4 w-4 text-primary shrink-0" />}
          </Card>
        </div>
      </div>

      {/* 3. Reason for consultation */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
          Reason for Visit & Chief Complaint
        </label>
        <textarea
          rows={3}
          value={reason}
          onChange={(e) => onChangeReason(e.target.value)}
          placeholder="Briefly describe your symptoms, duration, or reason for follow-up..."
          className="w-full rounded-xl border border-input bg-card p-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 shadow-sm"
        />
        {error && <p className="text-xs text-destructive">{error}</p>}
      </div>
    </div>
  );
};
