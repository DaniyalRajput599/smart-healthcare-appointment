# PROJECT.md — Product Vision & Scope

## Vision
"Healthcare" is a modern, intuitive, and accessible digital healthcare interface. Its goal is to bridge the gap between healthcare practitioners and patients by providing frictionless appointment scheduling, transparent live queue tracking with real-time ETA countdowns, and comprehensive medical history management.

## User Roles & Key Journeys

### 1. Patient
- **Discover & Evaluate**: Search doctors by specialty, rating, clinic location, consultation fee, and available date.
- **Book Appointments**: Select date, available time slot, consultation type (In-Clinic or Teleconsultation), and patient profile (self or family member).
- **Live Queue Monitoring**: Track real-time token status, number of patients ahead, estimated wait time in minutes, and submit an "I'm Here / Check-in" confirmation when physically present at the clinic.
- **Health Management**: View prescriptions with dosage instructions and PDF download trigger, pay or inspect billing invoices, and monitor biometric vitals (Blood Pressure in mmHg, Heart Rate in bpm, Blood Glucose in mg/dL).

### 2. Doctor
- **Queue Controller**: Real-time waiting list control with action buttons: `Call Next`, `Mark No-Show`, `Skip to Next`, `Mark Completed`. Priority badges for urgent/elderly triage.
- **Schedule Management**: Configure recurring weekly hours, consultation duration (e.g. 15m, 20m, 30m), buffer times, planned breaks, and leave requests.
- **Clinical Records**: Review patient consultation history, record diagnoses, write digital prescriptions, and record session notes.

### 3. Receptionist / Triage Desk
- **Walk-in Desk**: Register walk-in patients without pre-booking, assign doctor and generate instant queue tokens.
- **Clinic Oversight**: Live multi-doctor queue monitor with manual token re-ordering and emergency flag capability.

### 4. Clinic Administrator
- **Operational Analytics**: Daily/monthly footfall charts, average patient wait times, doctor utilization metrics, revenue breakdown.
- **Staff & Facility Directory**: Manage doctor listings, departments/specialties, and clinic rooms.

### 5. Waiting Room Public TV Display (`/display/:clinicId`)
- Large typography, high-contrast, distraction-free display for waiting room monitors.
- Shows prominent "Now Serving" token number, doctor name, room number, and list of next 5 tokens in queue.
- Visual pulse and sound tone upon token advance.

## Scope Boundaries

### In Scope (Frontend MVP)
- High-fidelity, responsive responsive UI matching brand guidelines.
- Typed mock data structures representing all domain entities (Appointments, Doctors, Patients, QueueTokens, Prescriptions, Invoices, Vitals, Staff).
- Mock service layer with realistic artificial delays (150-400ms) and error simulation capability.
- Queue event emitter (`MockQueueSocket`) powering live updates across browser tabs/components.
- Role switcher modal/dropdown to switch seamlessly between Patient, Doctor, Receptionist, and Admin.
- Internationalization supporting English (LTR) and Urdu (RTL).
- Full Dark Mode & Light Mode support.

### Out of Scope (Backend)
- Real Node/Express server runtime or SQL/NoSQL databases.
- Real SMS gateway or Payment processor webhooks (simulated client-side).
- Production HIPAA compliance audit infrastructure (simulated via encryption badges and dummy privacy policies).
