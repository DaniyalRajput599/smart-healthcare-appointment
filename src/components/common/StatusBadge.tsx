import React from 'react';
import { AppointmentStatus } from '../../mocks/mockData';
import { Badge } from '../ui/Badge';
import {
  Clock,
  CheckCircle2,
  UserCheck,
  Stethoscope,
  Check,
  XCircle,
  AlertCircle,
} from 'lucide-react';

export interface StatusBadgeProps {
  status: AppointmentStatus | string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  switch (status) {
    case 'confirmed':
      return (
        <Badge variant="teal" className={`gap-1 ${className}`}>
          <CheckCircle2 className="h-3 w-3" />
          Confirmed
        </Badge>
      );
    case 'checked_in':
      return (
        <Badge variant="emerald" className={`gap-1 ${className}`}>
          <UserCheck className="h-3 w-3" />
          Checked In
        </Badge>
      );
    case 'in_consultation':
      return (
        <Badge variant="teal" className={`gap-1 bg-primary text-primary-foreground ${className}`}>
          <Stethoscope className="h-3 w-3 animate-pulse" />
          In Consultation
        </Badge>
      );
    case 'completed':
      return (
        <Badge variant="emerald" className={`gap-1 ${className}`}>
          <Check className="h-3 w-3" />
          Completed
        </Badge>
      );
    case 'cancelled':
      return (
        <Badge variant="destructive" className={`gap-1 ${className}`}>
          <XCircle className="h-3 w-3" />
          Cancelled
        </Badge>
      );
    case 'no_show':
      return (
        <Badge variant="amber" className={`gap-1 ${className}`}>
          <AlertCircle className="h-3 w-3" />
          No Show
        </Badge>
      );
    case 'pending':
    default:
      return (
        <Badge variant="amber" className={`gap-1 ${className}`}>
          <Clock className="h-3 w-3" />
          Pending
        </Badge>
      );
  }
};
