# HANDOFF.md — Agent Handoff & Continuity Guide

## Current State
- **Phase 0 (Plan, Documentation & Scaffolding) & Phase 1 (Foundation & Shell)** are **COMPLETED**.
- The **patient dashboard** has been refined to align with the healthcare design system in `docs/DESIGN.md` using the teal/navy palette, modular card layouts, calm healthcare hierarchy, and responsive spacing.
- Core shell and shared UI remain intact, with the patient experience now closer to the intended premium clinical aesthetic.
- Vite dev server remains available at `http://localhost:5173/`.
- Typecheck (`tsc --noEmit`) and production build (`npm run build`) are the current verification gates before further patient experience pages are extended.

## Next Phase: Phase 2 — Patient Experience
1. Build Patient Redesigned Dashboard:
   - Greeting header with date and quick "Book Appointment" primary CTA
   - KPI row: Upcoming Appointments, Today's Queue Token, Prescriptions, Pending Invoices
   - **HERO CARD**: "Your Live Queue" (Token, Now Serving, Ahead, ETA, Circular Progress Ring, Check-In trigger)
   - Next Appointment Card (with Join Teleconsult / In-Clinic Check-In / Reschedule triggers)
   - My Doctors List (recent consultations with booking counts)
   - Prescriptions Quick Access (view detail, download simulated PDF)
   - Health Vitals Sparklines & Metrics (BP in mmHg, Heart Rate in bpm, Glucose in mg/dL)
   - Activity Timeline
2. Build Find Doctors page (filters by specialty, rating, fee range, search by name/clinic)
3. Build Doctor Profile page (bio, credentials, patient reviews, book CTA)
4. Build Book Appointment multi-step modal/wizard (Date picker, slot grid, family member select, reason)
5. Build My Appointments page (Upcoming / Past / Cancelled tabs, reschedule modal, cancel prompt)
6. Build Prescriptions page (filter by doctor/date, prescription card, medicine dosage table)
7. Build Invoices page (summary cards, invoice table with status badge, receipt download)
8. Build Patient Settings (notifications, profile, language)

## How to Continue
1. Check `docs/TASKS.md` for the current checklist.
2. Ensure you run commands using `npm.cmd` or `npx.cmd` on this Windows machine.
3. Keep component files clean, typed, and under ~250 lines.
4. Verify code with `npm.cmd run typecheck` and `npm.cmd run build` before browser preview.
5. After finishing any phase, update `docs/TASKS.md`, `docs/CHANGELOG.md`, and this file (`docs/HANDOFF.md`).

## Known Nuances / Gotchas
- **Windows PowerShell**: Use `npm.cmd` and `npx.cmd`.
- **RTL Support**: Always use logical Tailwind utility classes (e.g., `ltr:mr-2 rtl:ml-2` or `ms-2`, `me-2`, `start-0`, `end-0`) rather than fixed left/right coordinates so Urdu renders correctly.
- **Vitals Units**:
  - Blood Pressure: `mmHg`
  - Heart Rate: `bpm`
  - Blood Glucose: `mg/dL`
