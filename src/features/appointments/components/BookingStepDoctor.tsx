import React, { useState } from 'react';
import { Doctor } from '../../../mocks/mockData';
import { Card, CardContent } from '../../../components/ui/Card';
import { Avatar } from '../../../components/ui/Avatar';
import { Input } from '../../../components/ui/Input';
import { Search, Check, Star } from 'lucide-react';
import { cn } from '../../../lib/utils';

export interface BookingStepDoctorProps {
  doctors: Doctor[];
  selectedDoctorId: string;
  onSelectDoctor: (doctor: Doctor) => void;
}

export const BookingStepDoctor: React.FC<BookingStepDoctorProps> = ({
  doctors,
  selectedDoctorId,
  onSelectDoctor,
}) => {
  const [search, setSearch] = useState('');

  const filtered = doctors.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <Input
        type="search"
        placeholder="Search doctor by name or specialty..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        leftIcon={<Search className="h-4 w-4" />}
        className="h-10"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pe-1">
        {filtered.map((doctor) => {
          const isSelected = selectedDoctorId === doctor.id;

          return (
            <Card
              key={doctor.id}
              onClick={() => onSelectDoctor(doctor)}
              className={cn(
                'cursor-pointer border transition-all duration-200 select-none p-3.5',
                isSelected
                  ? 'border-primary bg-primary/5 ring-2 ring-primary/20 shadow-sm'
                  : 'border-border bg-card hover:border-primary/40'
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar
                    src={doctor.avatarUrl}
                    alt={doctor.name}
                    fallbackText={doctor.name}
                    size="md"
                    status="online"
                  />
                  <div className="min-w-0">
                    <h4 className="font-bold text-xs sm:text-sm text-foreground truncate">
                      {doctor.name}
                    </h4>
                    <p className="text-xs text-primary font-medium truncate">{doctor.specialty}</p>
                    <div className="flex items-center gap-2 text-[11px] text-muted-foreground mt-0.5">
                      <span className="flex items-center gap-0.5 text-amber-500 font-semibold">
                        <Star className="h-3 w-3 fill-amber-500" />
                        {doctor.rating}
                      </span>
                      <span>&bull;</span>
                      <span className="font-bold text-foreground">${doctor.consultationFee}</span>
                    </div>
                  </div>
                </div>

                <div
                  className={cn(
                    'h-6 w-6 rounded-full border flex items-center justify-center shrink-0 transition-all',
                    isSelected
                      ? 'bg-primary border-primary text-white'
                      : 'border-border text-transparent'
                  )}
                >
                  <Check className="h-3.5 w-3.5" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
