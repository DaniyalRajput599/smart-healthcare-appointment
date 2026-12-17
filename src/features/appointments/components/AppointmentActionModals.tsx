import React, { useState } from 'react';
import { Appointment, generateDoctorSlots } from '../../../mocks/mockData';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../../components/ui/Dialog';
import { Button } from '../../../components/ui/Button';
import { SlotPicker } from '../../../components/common/SlotPicker';
import { AlertTriangle, Calendar } from 'lucide-react';

export interface RescheduleModalProps {
  appointment: Appointment | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (date: string, slot: string) => Promise<void>;
}

export const RescheduleModal: React.FC<RescheduleModalProps> = ({
  appointment,
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [selectedSlot, setSelectedSlot] = useState<string | null>('11:00 AM');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!appointment) return null;

  const slots = generateDoctorSlots(appointment.doctorId, date);

  const handleConfirm = async () => {
    if (!selectedSlot) {
      alert('Please select an available slot.');
      return;
    }
    setIsSubmitting(true);
    try {
      await onConfirm(date, selectedSlot);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Reschedule Appointment</DialogTitle>
          <DialogDescription>
            Change date and time for {appointment.doctorName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="p-3 rounded-xl bg-muted/40 border border-border flex items-center gap-3">
            <Calendar className="h-4 w-4 text-primary shrink-0" />
            <div className="flex-1">
              <label className="text-[10px] uppercase font-bold text-muted-foreground block">
                Select New Date
              </label>
              <input
                type="date"
                value={date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDate(e.target.value)}
                className="bg-transparent font-bold text-foreground text-sm focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-muted-foreground uppercase block">
              Available Slots
            </label>
            <SlotPicker
              slots={slots}
              selectedSlot={selectedSlot}
              onSelectSlot={(s) => setSelectedSlot(s)}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-border">
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button size="sm" onClick={handleConfirm} isLoading={isSubmitting}>
            Confirm Reschedule
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export interface CancelModalProps {
  appointment: Appointment | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<void>;
}

export const CancelModal: React.FC<CancelModalProps> = ({
  appointment,
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [reason, setReason] = useState('Personal schedule conflict');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!appointment) return null;

  const handleConfirm = async () => {
    setIsSubmitting(true);
    try {
      await onConfirm(reason);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="p-3 rounded-full bg-destructive/10 text-destructive w-10 h-10 flex items-center justify-center mb-1">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <DialogTitle>Cancel Consultation?</DialogTitle>
          <DialogDescription>
            Are you sure you want to cancel your appointment with {appointment.doctorName} on{' '}
            {appointment.date} at {appointment.time}?
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-2 text-xs">
          <div className="p-3 rounded-xl bg-muted/40 border border-border text-muted-foreground">
            <strong className="text-foreground block mb-0.5">Cancellation Policy:</strong>
            Appointments cancelled at least 2 hours before the scheduled time are eligible for a 100% refund of any prepaid copay.
          </div>

          <div className="space-y-1">
            <label className="font-bold text-foreground">Reason for Cancellation:</label>
            <textarea
              rows={2}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full rounded-xl border border-input bg-card p-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-border">
          <Button variant="outline" size="sm" onClick={onClose}>
            Keep Appointment
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleConfirm}
            isLoading={isSubmitting}
          >
            Yes, Cancel Appointment
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
