import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageHeader } from '../../../components/common/PageHeader';
import { Stepper } from '../../../components/common/Stepper';
import { SlotPicker } from '../../../components/common/SlotPicker';
import { Card, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { BookingStepDoctor } from '../components/BookingStepDoctor';
import { BookingStepPatient } from '../components/BookingStepPatient';
import { BookingStepSummary } from '../components/BookingStepSummary';
import { INITIAL_DOCTORS, INITIAL_FAMILY_MEMBERS, Doctor, TimeSlot, generateDoctorSlots } from '../../../mocks/mockData';
import { appointmentService } from '../services/appointmentService';
import { ArrowLeft, ArrowRight, CheckCircle2, Calendar, Clock, Ticket } from 'lucide-react';
import confetti from 'canvas-confetti';

export const BookAppointmentPage: React.FC = () => {
  const { doctorId } = useParams<{ doctorId?: string }>();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor>(() => {
    return INITIAL_DOCTORS.find((d) => d.id === doctorId) || INITIAL_DOCTORS[0];
  });
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [selectedSlot, setSelectedSlot] = useState<string | null>('10:00 AM');
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [selectedPatient, setSelectedPatient] = useState(INITIAL_FAMILY_MEMBERS[0]);
  const [consultType, setConsultType] = useState<'in_clinic' | 'teleconsult'>('in_clinic');
  const [reason, setReason] = useState('Routine consultation & general checkup');
  const [reasonError, setReasonError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookedToken, setBookedToken] = useState<string | null>(null);

  useEffect(() => {
    if (doctorId) {
      const doc = INITIAL_DOCTORS.find((d) => d.id === doctorId);
      if (doc) {
        setSelectedDoctor(doc);
        setCurrentStep(1); // skip doctor selection if passed in URL
      }
    }
  }, [doctorId]);

  useEffect(() => {
    setSlots(generateDoctorSlots(selectedDoctor.id, selectedDate));
  }, [selectedDoctor, selectedDate]);

  const steps = [
    { title: 'Doctor', description: 'Choose practitioner' },
    { title: 'Date & Time', description: 'Available slot' },
    { title: 'Patient Info', description: 'Self or family' },
    { title: 'Confirm', description: 'Review booking' },
  ];

  const handleNext = () => {
    if (currentStep === 1 && !selectedSlot) {
      alert('Please select an available time slot.');
      return;
    }
    if (currentStep === 2) {
      if (!reason || reason.trim().length < 5) {
        setReasonError('Please provide a reason of at least 5 characters.');
        return;
      }
      setReasonError('');
    }
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleConfirmBooking = async () => {
    setIsSubmitting(true);
    try {
      const apt = await appointmentService.createAppointment({
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        doctorSpecialty: selectedDoctor.specialty,
        doctorAvatarUrl: selectedDoctor.avatarUrl,
        date: selectedDate,
        time: selectedSlot || '10:00 AM',
        type: consultType,
        patientId: 'usr-patient-1',
        patientName: selectedPatient.name,
        patientAge: selectedPatient.age,
        patientGender: selectedPatient.gender,
        reason,
        roomNumber: selectedDoctor.roomNumber,
      });

      setBookedToken(apt.tokenNumber || 'A-22');
      try {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      } catch {}
    } catch {
      alert('Booking failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (bookedToken) {
    return (
      <div className="max-w-xl mx-auto py-8 text-center space-y-6">
        <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 w-16 h-16 mx-auto flex items-center justify-center">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <div className="space-y-2">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground">
            Appointment Confirmed!
          </h2>
          <p className="text-sm text-muted-foreground">
            Your appointment with <strong className="text-foreground">{selectedDoctor.name}</strong> on{' '}
            <strong className="text-foreground">{selectedDate}</strong> at{' '}
            <strong className="text-foreground">{selectedSlot}</strong> has been booked.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-primary/30 bg-primary/5 space-y-3">
          <div className="flex items-center justify-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
            <Ticket className="h-4 w-4" />
            <span>Assigned Queue Token</span>
          </div>
          <div className="font-mono text-4xl sm:text-5xl font-black text-primary">
            {bookedToken}
          </div>
          <p className="text-xs text-muted-foreground">
            Save this token number. You will receive an SMS reminder and can track live status anytime.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Button
            variant="default"
            onClick={() => navigate('/patient/appointments')}
            className="w-full sm:w-auto font-semibold"
          >
            View in My Appointments
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/patient/dashboard')}
            className="w-full sm:w-auto"
          >
            Return to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <PageHeader
        title="Book Doctor Appointment"
        description="Select your practitioner, date, convenient slot, and confirm your consultation."
      />

      <Stepper steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />

      <Card className="shadow-card">
        <CardContent className="p-5 sm:p-7 space-y-6">
          {/* Step 0: Doctor */}
          {currentStep === 0 && (
            <BookingStepDoctor
              doctors={INITIAL_DOCTORS}
              selectedDoctorId={selectedDoctor.id}
              onSelectDoctor={(doc) => {
                setSelectedDoctor(doc);
                handleNext();
              }}
            />
          )}

          {/* Step 1: Date & Time Slot */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/40 border border-border">
                <Calendar className="h-5 w-5 text-primary" />
                <div className="flex-1">
                  <label className="text-[10px] uppercase font-bold text-muted-foreground block">
                    Choose Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="bg-transparent font-bold text-foreground text-sm focus:outline-none cursor-pointer"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
                  Select Consultation Slot
                </label>
                <SlotPicker
                  slots={slots}
                  selectedSlot={selectedSlot}
                  onSelectSlot={(slot) => setSelectedSlot(slot)}
                />
              </div>
            </div>
          )}

          {/* Step 2: Patient Info & Reason */}
          {currentStep === 2 && (
            <BookingStepPatient
              familyMembers={INITIAL_FAMILY_MEMBERS}
              selectedPatientId={selectedPatient.id}
              onSelectPatient={setSelectedPatient}
              type={consultType}
              onChangeType={setConsultType}
              reason={reason}
              onChangeReason={setReason}
              error={reasonError}
            />
          )}

          {/* Step 3: Confirmation Summary */}
          {currentStep === 3 && (
            <BookingStepSummary
              doctor={selectedDoctor}
              date={selectedDate}
              time={selectedSlot || '10:00 AM'}
              patientName={selectedPatient.name}
              type={consultType}
              reason={reason}
            />
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              disabled={currentStep === 0}
              onClick={() => setCurrentStep((p) => Math.max(p - 1, 0))}
              className="gap-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </Button>

            {currentStep < steps.length - 1 ? (
              <Button size="sm" onClick={handleNext} className="gap-1.5 font-semibold">
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={handleConfirmBooking}
                isLoading={isSubmitting}
                className="gap-1.5 font-bold shadow-sm"
              >
                <span>Confirm & Reserve Slot</span>
                <CheckCircle2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
