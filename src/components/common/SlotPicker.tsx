import React from 'react';
import { TimeSlot } from '../../mocks/mockData';
import { Sun, CloudSun, Moon, Clock } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface SlotPickerProps {
  slots: TimeSlot[];
  selectedSlot: string | null;
  onSelectSlot: (slotTime: string) => void;
  isLoading?: boolean;
}

export const SlotPicker: React.FC<SlotPickerProps> = ({
  slots,
  selectedSlot,
  onSelectSlot,
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 animate-pulse py-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-10 bg-muted rounded-xl" />
        ))}
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="py-8 text-center border border-dashed border-border rounded-2xl bg-card/40 p-4">
        <Clock className="h-6 w-6 text-muted-foreground mx-auto mb-2 opacity-60" />
        <p className="text-sm font-semibold text-foreground">No available slots for this date</p>
        <p className="text-xs text-muted-foreground mt-0.5">Please choose another day or consult a different doctor.</p>
      </div>
    );
  }

  const periods: { key: TimeSlot['period']; label: string; icon: React.FC<{ className?: string }> }[] = [
    { key: 'morning', label: 'Morning', icon: Sun },
    { key: 'afternoon', label: 'Afternoon', icon: CloudSun },
    { key: 'evening', label: 'Evening', icon: Moon },
  ];

  return (
    <div className="space-y-4">
      {periods.map(({ key, label, icon: Icon }) => {
        const periodSlots = slots.filter((s) => s.period === key);
        if (periodSlots.length === 0) return null;

        return (
          <div key={key} className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              <Icon className="h-3.5 w-3.5 text-primary" />
              <span>{label}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {periodSlots.map((slot) => {
                const isSelected = selectedSlot === slot.time;
                const isDisabled = !slot.available;

                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => onSelectSlot(slot.time)}
                    className={cn(
                      'px-3 py-2.5 rounded-xl text-xs font-semibold text-center border transition-all duration-200 select-none relative',
                      isDisabled && 'opacity-40 bg-muted/30 border-border text-muted-foreground cursor-not-allowed line-through',
                      !isDisabled && !isSelected && 'bg-card border-border hover:border-primary/50 hover:bg-primary/5 text-foreground cursor-pointer shadow-sm',
                      isSelected && 'bg-primary text-primary-foreground border-primary shadow-glow font-bold scale-[1.02]'
                    )}
                  >
                    <span>{slot.time}</span>
                    {isDisabled && (
                      <span className="block text-[9px] font-normal no-underline opacity-80">Booked</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
