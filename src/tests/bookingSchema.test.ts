import { describe, it, expect } from 'vitest';
import { bookingSchema } from '../features/appointments/schemas/bookingSchema';

describe('bookingSchema validation', () => {
  it('should accept valid booking input', () => {
    const validData = {
      doctorId: 'doc-1',
      date: '2026-10-30',
      time: '10:00 AM',
      type: 'in_clinic' as const,
      patientId: 'fam-1',
      patientName: 'Alex Johnson',
      patientAge: 32,
      patientGender: 'male' as const,
      reason: 'Routine cardiovascular checkup and ECG review',
    };

    const result = bookingSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should reject when reason is under 5 characters', () => {
    const invalidData = {
      doctorId: 'doc-1',
      date: '2026-10-30',
      time: '10:00 AM',
      type: 'in_clinic' as const,
      patientId: 'fam-1',
      patientName: 'Alex Johnson',
      reason: 'Sick',
    };

    const result = bookingSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toContain('at least 5 characters');
    }
  });

  it('should reject when time slot is missing', () => {
    const invalidData = {
      doctorId: 'doc-1',
      date: '2026-10-30',
      time: '',
      type: 'in_clinic' as const,
      patientId: 'fam-1',
      patientName: 'Alex Johnson',
      reason: 'Annual medical clearance',
    };

    const result = bookingSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
