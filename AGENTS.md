# AGENTS.md — Agent Guidelines & Working Rules

## Operating Principles
1. **Frontend-Only Architecture**: This repository is strictly frontend-only. Under no circumstances should backend servers, databases (like Express, MySQL, SQLite, MongoDB), or API endpoints be introduced into production code. All server operations must go through the typed mock service layer (`src/features/*/services/` & `src/mocks/`).
2. **Context Continuity**: Any AI agent joining this project must read `/docs` before writing any code. After completing any task or phase, update `/docs/TASKS.md`, `/docs/CHANGELOG.md`, and `/docs/HANDOFF.md`.
3. **Definition of Done (DoD)**:
   - Code adheres strictly to TypeScript (zero `any`, proper types and interfaces).
   - Component file length is kept under ~250 lines. Large components must be split into logical sub-components.
   - Design tokens (colors, radii, typography, shadows) from `tailwind.config.js` and `src/styles/theme.css` must be used. No inline or hard-coded hex colors in JSX.
   - States implemented: Loading (skeletons), Empty states, and Error states.
   - Fully responsive across mobile (375px), tablet (768px), and desktop (1280px-1440px).
   - Accessibility compliant: WCAG AA standards, semantic HTML, Radix primitives, keyboard navigation, descriptive `aria-*` tags.
   - Typecheck (`tsc --noEmit`) and Build (`npm run build`) pass cleanly with 0 errors.
   - Visual verification completed in browser.

## Strict Tech Stack
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + CSS Variables (`theme.css`) + Radix UI (shadcn/ui style primitives)
- **Routing**: React Router v6 with lazy-loaded route modules and role guards (`Patient`, `Doctor`, `Receptionist`, `Admin`)
- **Server Cache & Async**: TanStack Query v5 over mock services
- **Client State**: Zustand stores (auth, UI, live queue state)
- **Forms**: React Hook Form + Zod schemas
- **Visuals & Charts**: Recharts + Framer Motion
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Localization**: i18next (English & Urdu with automatic RTL support)
- **PWA**: vite-plugin-pwa

## Command Convention on Windows
- Always execute `npm.cmd` and `npx.cmd` instead of bare `npm` / `npx` due to Windows PowerShell ExecutionPolicy restrictions.
- Avoid deleting `node_modules` without prompt approval.

## Code Structure Rules
- Feature-based structure: `src/features/<feature_name>/` contains `components/`, `hooks/`, `services/`, `types/`, `schemas/`, `pages/`.
- Shared components live in `src/components/ui/` (radix primitives) and `src/components/common/` (composite UI like StatCard, Logo, PageHeader, EmptyState).
- All mock data models must match the contract defined in `docs/API_CONTRACT.md`.
