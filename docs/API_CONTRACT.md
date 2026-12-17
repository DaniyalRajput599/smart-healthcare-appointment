# API_CONTRACT.md — Mock Service Contract & TypeScript Types

This document specifies the exact REST & WebSocket contracts implemented by our typed mock service layer. When integrating a real backend, the backend team can use this document as the reference API schema.

## Standard Envelope
```ts
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: {
    total?: number;
    page?: number;
    pageSize?: number;
  };
}
```

---

## 1. Authentication & Users
- `POST /api/auth/login`
- `GET /api/auth/me`

```ts
export type UserRole = 'patient' | 'doctor' | 'receptionist' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  phone?: string;
  clinicId: string;
  specialty?: string; // for doctors
  mrn?: string;        // Medical Record Number for patients
}
```

---

## 2. Doctors
- `GET /api/doctors` (supports `?specialty=&search=&sortBy=`)
- `GET /api/doctors/:id`
- `GET /api/doctors/:id/slots?date=YYYY-MM-DD`

```ts
export interface Doctor {
  id: string;
  name: string;
  title: string;          // e.g. "Senior Consultant"
  specialty: string;      // e.g. "Cardiology"
  rating: number;         // e.g. 4.9
  reviewCount: number;    // e.g. 128
  experienceYears: number;
  consultationFee: number;
  avatarUrl: string;
  clinicName: string;
  roomNumber: string;
  availableDays: string[];
  bio: string;
  qualifications: string[];
}

export interface TimeSlot {
  id: string;
  time: string;           // "09:30 AM"
  available: boolean;
}
```

---

## 3. Appointments
- `GET /api/appointments` (supports `?role=&userId=&status=`)
- `POST /api/appointments`
- `PATCH /api/appointments/:id/reschedule`
- `PATCH /api/appointments/:id/cancel`

```ts
export type AppointmentStatus = 'upcoming' | 'checked_in' | 'in_consultation' | 'completed' | 'cancelled';
export type ConsultationType = 'in_clinic' | 'teleconsult';

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAge?: number;
  patientGender?: 'male' | 'female' | 'other';
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatarUrl: string;
  date: string;           // "2026-10-28"
  time: string;           // "10:30 AM"
  type: ConsultationType;
  status: AppointmentStatus;
  tokenNumber?: string;   // e.g. "A-12"
  reason: string;
  roomNumber: string;
}
```

---

## 4. Live Queue Management (REST + WebSocket)
- `GET /api/queue/:clinicId`
- `POST /api/queue/token` (Issue walk-in token)
- `PATCH /api/queue/:tokenId/check-in`
- `PATCH /api/queue/:tokenId/call-next`
- `PATCH /api/queue/:tokenId/complete`
- `PATCH /api/queue/:tokenId/skip`
- `PATCH /api/queue/:tokenId/no-show`

```ts
export type TokenPriority = 'normal' | 'emergency' | 'elderly' | 'child';
export type TokenStatus = 'waiting' | 'called' | 'in_progress' | 'completed' | 'skipped' | 'no_show';

export interface QueueToken {
  id: string;
  tokenNumber: string;    // e.g. "B-04"
  clinicId: string;
  doctorId: string;
  doctorName: string;
  roomNumber: string;
  patientId?: string;
  patientName: string;
  priority: TokenPriority;
  status: TokenStatus;
  issuedAt: string;       // ISO timestamp
  calledAt?: string;
  estimatedWaitMinutes: number;
  checkedIn: boolean;
  positionInQueue: number;
}

export interface ClinicQueueState {
  clinicId: string;
  nowServing: QueueToken | null;
  waitingTokens: QueueToken[];
  completedCountToday: number;
  averageWaitMinutes: number;
}
```

---

## 5. Medical Records, Vitals & Prescriptions
- `GET /api/patients/:id/vitals`
- `GET /api/prescriptions`
- `GET /api/invoices`

```ts
export interface PatientVitals {
  bloodPressure: { systolic: number; diastolic: number; unit: 'mmHg'; status: 'normal' | 'elevated' | 'high' };
  heartRate: { value: number; unit: 'bpm'; status: 'normal' | 'elevated' };
  bloodGlucose: { value: number; unit: 'mg/dL'; status: 'normal' | 'high' };
  bodyWeight: { value: number; unit: 'kg' };
  temperature: { value: number; unit: '°F' };
  history: { date: string; bp: number; hr: number; glucose: number }[];
}

export interface Prescription {
  id: string;
  appointmentId: string;
  doctorName: string;
  specialty: string;
  doctorAvatarUrl: string;
  date: string;
  diagnosis: string;
  medicines: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }[];
  advice: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;  // e.g. "INV-2026-0042"
  appointmentId: string;
  date: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue';
  items: { description: string; amount: number }[];
  doctorName: string;
}
```
