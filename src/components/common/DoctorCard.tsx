import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Doctor } from '../../mocks/mockData';
import { Card, CardContent } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { Star, MapPin, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface DoctorCardProps {
  doctor: Doctor;
  layout?: 'grid' | 'list';
  onBook?: (doctor: Doctor) => void;
  className?: string;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({
  doctor,
  layout = 'grid',
  onBook,
  className = '',
}) => {
  const navigate = useNavigate();

  const handleBook = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onBook) {
      onBook(doctor);
    } else {
      navigate(`/patient/book/${doctor.id}`);
    }
  };

  const handleViewProfile = () => {
    navigate(`/patient/doctors/${doctor.id}`);
  };

  if (layout === 'list') {
    return (
      <Card
        onClick={handleViewProfile}
        className={cn(
          'cursor-pointer border-border hover:border-primary/40 transition-all duration-200 hover:shadow-card-hover group',
          className
        )}
      >
        <CardContent className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <Avatar
              src={doctor.avatarUrl}
              alt={doctor.name}
              fallbackText={doctor.name}
              size="lg"
              status="online"
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {doctor.name}
                </h3>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  <ShieldCheck className="h-3 w-3" />
                  Verified
                </span>
              </div>
              <p className="text-xs sm:text-sm text-primary font-medium">{doctor.specialty} &bull; {doctor.title}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground pt-1">
                <span className="flex items-center gap-1 font-semibold text-amber-500">
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                  {doctor.rating} ({doctor.reviewCount})
                </span>
                <span>&bull;</span>
                <span>{doctor.experienceYears} yrs experience</span>
                <span>&bull;</span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-muted-foreground" />
                  {doctor.clinicName}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between md:flex-col md:items-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-border">
            <div className="text-start md:text-end">
              <span className="text-[10px] uppercase text-muted-foreground font-semibold block">Fee</span>
              <span className="text-lg font-heading font-extrabold text-foreground">${doctor.consultationFee}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewProfile();
                }}
              >
                Profile
              </Button>
              <Button size="sm" onClick={handleBook} className="gap-1.5 shadow-sm">
                <span>Book</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Grid layout
  return (
    <Card
      onClick={handleViewProfile}
      className={cn(
        'cursor-pointer border-border hover:border-primary/50 transition-all duration-300 hover:shadow-card-hover group flex flex-col justify-between relative overflow-hidden',
        className
      )}
    >
      <CardContent className="p-5 space-y-4">
        {/* Top Info */}
        <div className="flex items-start gap-3.5">
          <Avatar
            src={doctor.avatarUrl}
            alt={doctor.name}
            fallbackText={doctor.name}
            size="lg"
            status="online"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
                <ShieldCheck className="h-2.5 w-2.5" />
                Verified
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-500">
                <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                <span>{doctor.rating}</span>
                <span className="text-muted-foreground font-normal text-[10px]">({doctor.reviewCount})</span>
              </div>
            </div>
            <h3 className="font-heading text-base font-bold text-foreground group-hover:text-primary transition-colors mt-1 truncate">
              {doctor.name}
            </h3>
            <p className="text-xs font-semibold text-primary truncate">{doctor.specialty}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5 truncate">{doctor.experienceYears} years experience</p>
          </div>
        </div>

        {/* Location & Slot Info */}
        <div className="space-y-1.5 py-2 border-y border-border/60 text-xs">
          <div className="flex items-center gap-1.5 text-muted-foreground truncate">
            <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="truncate">{doctor.roomNumber}</span>
          </div>
          <div className="flex items-center gap-1.5 text-teal-700 dark:text-teal-400 font-medium">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Next: {doctor.nextAvailableSlot}</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-[10px] uppercase text-muted-foreground font-semibold block">Consultation</span>
            <span className="text-lg font-heading font-extrabold text-foreground">${doctor.consultationFee}</span>
          </div>
          <Button size="sm" onClick={handleBook} className="gap-1.5 shadow-sm font-semibold">
            <span>Book Now</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
