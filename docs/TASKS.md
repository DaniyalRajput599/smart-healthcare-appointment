# TASKS.md — Phased Implementation Checklist

## Current Status: Phase 2 Design Refinement in Progress
- **Active Sprint**: Phase 2 (Patient Experience: dashboard design refinement, booking flow, records)
- **Next Step**: Complete remaining patient experience pages and maintain brand-aligned design tokens across all states

---

### [x] Phase 0: Plan, Specs & Scaffolding
- [x] Initial workspace analysis and dependency strategy
- [x] Create comprehensive documentation suite (13 docs)
- [x] Prepare package.json with strict required dependencies
- [x] Setup vite.config.ts, tailwind.config.js, tsconfig.json, index.html
- [x] Setup brand logo SVG (<HealthcareLogo />) and /public/favicon.svg

---

### [x] Phase 1: Foundation & Shell
- [x] Implement design tokens in `src/styles/theme.css` and configure Tailwind CSS
- [x] Configure `i18n` with English and Urdu resources + RTL document direction handler
- [x] Build shared UI primitives (`Button`, `Card`, `Badge`, `Input`, `Dialog`, `DropdownMenu`, `Avatar`)
- [x] Build composite layout widgets:
  - [x] Collapsible Sidebar with role-based navigation menus
  - [x] Top command bar (Quick search, Role Switcher, Language Switcher, Theme Toggle, Notification Bell, User Avatar)
  - [x] Mobile bottom navigation bar and mobile slide-out drawer
- [x] Setup mock authentication store (`useAuthStore`) with instant switching between Patient, Doctor, Receptionist, and Admin
- [x] Setup `RoleGuard` and lazy-loaded React Router v6 tree
- [x] Implement global `EmptyState`, `ErrorState`, and `LoadingSkeleton`
- [x] Build interactive `/login` role picker page and role portal starters
- [x] Verification: Typecheck (`tsc --noEmit`), Build (`npm run build`), and HTTP 200 server check passed cleanly with 0 errors

---

### [ ] Phase 2: Patient Experience
- [x] Build Patient Redesigned Dashboard:
  - [x] Greeting header with date and quick "Book Appointment" primary CTA
  - [x] KPI row: Upcoming Appointments, Today's Queue Token, Prescriptions, Pending Invoices
  - [x] **HERO CARD**: "Your Live Queue" (Token, Now Serving, Ahead, ETA, Circular Progress Ring, Check-In trigger)
  - [x] Next Appointment Card (with Join Teleconsult / In-Clinic Check-In / Reschedule triggers)
  - [x] My Doctors List (recent consultations with booking counts)
  - [x] Prescriptions Quick Access (view detail, download simulated PDF)
  - [x] Health Vitals Sparklines & Metrics (BP in mmHg, Heart Rate in bpm, Glucose in mg/dL)
  - [x] Activity Timeline
- [ ] Build Find Doctors page (filters by specialty, rating, fee range, search by name/clinic)
- [ ] Build Doctor Profile page (bio, credentials, patient reviews, book CTA)
- [ ] Build Book Appointment multi-step modal/wizard (Date picker, slot grid, family member select, reason)
- [ ] Build My Appointments page (Upcoming / Past / Cancelled tabs, reschedule modal, cancel prompt)
- [ ] Build Prescriptions page (filter by doctor/date, prescription card, medicine dosage table)
- [ ] Build Invoices page (summary cards, invoice table with status badge, receipt download)
- [ ] Build Patient Settings (notifications, profile, language)
- [ ] Verification: Typecheck, Build, and Visual Check in Browser

---

### [ ] Phase 3: Real-Time Queue & Waiting Room System
- [ ] Implement Mock Queue Socket Engine (`eventEmitter.ts` + `BroadcastChannel` + `useQueueSocket`)
- [ ] Patient Live Queue page (`/patient/queue`):
  - [ ] Token number & position in line
  - [ ] Dynamic countdown ETA
  - [ ] "I'm Here / Check-In" confirmation button with feedback state
  - [ ] Clinic directions / room number display
- [ ] Doctor Queue Panel (`/doctor/queue`):
  - [ ] "Now Serving" patient card with chief complaint
  - [ ] Queue actions: `Call Next`, `Skip`, `Mark No-Show`, `Complete Consultation`
  - [ ] Triage priority badges (Urgent, Elderly, Child)
- [ ] Waiting Room Public TV Display (`/display/:clinicId`):
  - [ ] Fullscreen broadcast mode with high legibility from distance
  - [ ] Large "Now Serving" token number & assigned doctor/room
  - [ ] "Next in Line" upcoming 5 tokens ticker
  - [ ] Audio chime sound simulation on token advance
- [ ] Receptionist Walk-in Desk (`/receptionist/desk`):
  - [ ] Walk-in registration form (patient name, phone, age, symptoms)
  - [ ] Doctor assignment & instant queue token issuance
  - [ ] Priority triage override (Normal vs Urgent)
- [ ] Verification: Typecheck, Build, and Visual Check in Browser

---

### [ ] Phase 4: Doctor Portal
- [ ] Doctor Dashboard (`/doctor/dashboard`):
  - [ ] Today's consults, revenue counter, average consultation duration
  - [ ] Today's scheduled appointments timeline
  - [ ] Quick queue preview widget
- [ ] Doctor Schedule Manager (`/doctor/schedule`):
  - [ ] Weekly working hours configuration (Mon-Sat, morning/evening shifts)
  - [ ] Break time intervals & buffer settings
  - [ ] Leave / vacation date picker
- [ ] Doctor Patients Registry (`/doctor/patients`):
  - [ ] Patient search & filter by visit date
  - [ ] Medical summary popup
- [ ] Consultation Notes Screen (`/doctor/consultation/:id`):
  - [ ] Patient history panel
  - [ ] Symptoms, vitals recording form
  - [ ] Digital Prescription generator (medicine name, dosage, frequency, instructions)
- [ ] Verification: Typecheck, Build, and Visual Check in Browser

---

### [ ] Phase 5: Admin Operations & Analytics
- [ ] Admin Dashboard (`/admin/dashboard`):
  - [ ] Clinic KPI cards (Total Footfall, Average Wait Time, Occupancy Rate, Today's Billing)
  - [ ] Department breakdown chart
- [ ] Doctor Administration (`/admin/doctors`):
  - [ ] Doctor table, credential verification toggle, room assignment
- [ ] Staff & Reception Directory (`/admin/staff`):
  - [ ] Staff directory, active shifts, role assignments
- [ ] Clinics & Departments (`/admin/departments`):
  - [ ] Department list (Cardiology, Pediatrics, Orthopedics, etc.), room allocation
- [ ] Operational & Financial Reports (`/admin/reports`):
  - [ ] Wait time trend analysis (Recharts Area/Line chart)
  - [ ] Doctor utilization & patient satisfaction metrics
  - [ ] Export summary report simulation
- [ ] Verification: Typecheck, Build, and Visual Check in Browser
