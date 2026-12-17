import { z } from 'zod';

export const bookingSchema = z.object({
  doctorId: z.string().min(1, 'Please select a doctor'),
  date: z.string().min(1, 'Please select an appointment date'),
  time: z.string().min(1, 'Please choose an available time slot'),
  type: z.enum(['in_clinic', 'teleconsult']),
  patientId: z.string().min(1, 'Please select a patient profile'),
  patientName: z.string().min(2, 'Patient name is required'),
  patientAge: z.number().min(0).max(120).optional(),
  patientGender: z.enum(['male', 'female', 'other']).optional(),
  reason: z.string().min(5, 'Please enter a brief reason for visit (min 5 characters)'),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
