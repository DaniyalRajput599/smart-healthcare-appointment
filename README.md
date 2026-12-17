# Healthcare — Online Doctor Appointment & Queue Management System

A production-grade, state-of-the-art frontend web application for online doctor consultations, appointment booking, and real-time clinic queue management. Built with React 18, TypeScript, Tailwind CSS, TanStack Query, and Zustand.

![Healthcare Banner](public/og-image.png)

## Overview & Vision
"Healthcare" is designed to eliminate waiting-room anxiety and streamline clinic operations. Patients can discover top doctors, schedule appointments, track live queue positions with dynamic wait times, and access medical records. Clinic staff and doctors manage queues, appointments, schedules, and clinical notes seamlessly.

- **Brand**: Healthcare
- **Color Palette**: Clinical Teal/Emerald (`#0D9488`), Deep Navy (`#0F172A`), Warm Amber (Queue/Alerts), Emerald (Success), Crimson (Urgent)
- **Design Tokens**: Standardized CSS variables + Tailwind tokens, 16px card radii, Plus Jakarta Sans headings, Inter body
- **Architecture**: 100% Frontend-only with a typed, asynchronous mock service layer simulating real-world REST and WebSocket APIs

---

## Roles & Features
| Role | Key Capabilities |
| :--- | :--- |
| **Patient** | Personalized Dashboard, Live Queue Tracker (Token, ETA, check-in), Doctor Search & Booking, Prescriptions, Invoices, Vitals Tracking |
| **Doctor** | Practice Overview Dashboard, Queue Controller (Call next, Skip, Complete, Priority), Schedule & Availability Manager, Patient Medical Records, Clinical Notes |
| **Receptionist** | Walk-in Patient Desk (Issue token, assign doctor, triage level), Real-time Clinic Queue View, Emergency Override |
| **Admin** | Clinic Operations Hub, Department & Staff Management, Doctor Onboarding, Operational Analytics & Utilization Reports |
| **Public TV Display** | Fullscreen waiting-room display (`/display/:clinicId`) showing "Now Serving", calling chimes, and next upcoming tokens |

---

## Tech Stack
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Radix UI Primitives + Lucide Icons
- **State Management**: TanStack Query v5 (Data Fetching/Caching) + Zustand (Session/UI State)
- **Forms & Validation**: React Hook Form + Zod
- **Animations & Visualizations**: Framer Motion + Recharts
- **Internationalization**: i18next (English & Urdu `ur` with automatic RTL layout switching)
- **PWA Ready**: `vite-plugin-pwa` for offline caching and installation

---

## Getting Started

### Prerequisites
- Node.js >= 18.x
- npm >= 9.x

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd "Smart helthcare appoitment"

# Install dependencies (use npm.cmd on Windows if powershell policy applies)
npm install
```

### Development
```bash
# Start Vite development server
npm run dev
```
Open `http://localhost:5173` in your browser. Use the topbar Role Switcher to switch between Patient, Doctor, Receptionist, and Admin views with pre-loaded mock profiles.

### Type Check & Build
```bash
# Run TypeScript compilation check
npm run typecheck

# Build optimized production bundle
npm run build

# Preview production bundle
npm run preview
```

---

## Documentation Index
Comprehensive architectural and engineering documentation is stored in [`/docs`](file:///d:/Smart%20helthcare%20appoitment/docs):
- [AGENTS.md](file:///d:/Smart%20helthcare%20appoitment/AGENTS.md) — Agent operating rules and Definition of Done
- [docs/PROJECT.md](file:///d:/Smart%20helthcare%20appoitment/docs/PROJECT.md) — Product vision, roles, and scope
- [docs/DESIGN.md](file:///d:/Smart%20helthcare%20appoitment/docs/DESIGN.md) — Design tokens, color palette, typography, and dark mode
- [docs/STRUCTURE.md](file:///d:/Smart%20helthcare%20appoitment/docs/STRUCTURE.md) — Feature-based file tree and guidelines
- [docs/ARCHITECTURE.md](file:///d:/Smart%20helthcare%20appoitment/docs/ARCHITECTURE.md) — Architecture, data flow, queue event bus, state
- [docs/COMPONENTS.md](file:///d:/Smart%20helthcare%20appoitment/docs/COMPONENTS.md) — Reusable component catalog with prop contracts
- [docs/ROUTES.md](file:///d:/Smart%20helthcare%20appoitment/docs/ROUTES.md) — Route table, role guards, and navigation
- [docs/API_CONTRACT.md](file:///d:/Smart%20helthcare%20appoitment/docs/API_CONTRACT.md) — Mock backend specification and TypeScript schemas
- [docs/TASKS.md](file:///d:/Smart%20helthcare%20appoitment/docs/TASKS.md) — Phased task breakdown and completion tracker
- [docs/CHANGELOG.md](file:///d:/Smart%20helthcare%20appoitment/docs/CHANGELOG.md) — Iteration history and deliverables
- [docs/DECISIONS.md](file:///d:/Smart%20helthcare%20appoitment/docs/DECISIONS.md) — Architectural decision records (ADR)
- [docs/HANDOFF.md](file:///d:/Smart%20helthcare%20appoitment/docs/HANDOFF.md) — Next agent handoff notes and active state
github spectit
