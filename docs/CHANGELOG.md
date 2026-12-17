# CHANGELOG.md — Engineering Log

All notable changes, architectural decisions, and agent updates are documented in this log.

## [Phase 2: Patient Experience Design Refinement] - 2026-10-28
### Updated
- Refined the patient dashboard to match the healthcare brand system in `docs/DESIGN.md` with stronger hierarchy, live queue hero card, appointment actions, doctors and prescription modules, and wellness detail panels.
- Applied the teal/navy palette, rounded card geometry, accessibility-friendly contrast, and structured spacing to the user-facing dashboard experience.
- Kept all actions and interactions aligned to the app shell while preserving responsive behavior across mobile, tablet, and desktop layouts.

## [Phase 1: Foundation & Shell Layouts] - 2026-10-28
### Added
- Complete UI primitives system (`Button`, `Card`, `Badge`, `Input`, `Dialog`, `DropdownMenu`, `Avatar`) in `src/components/ui/`.
- Composite shared components:
  - `<HealthcareLogo />` with SVG medical cross and heart-pulse mark.
  - `<PageHeader />` with title, descriptions, action slots, and badges.
  - `<StatCard />` with Recharts mini-sparkline, trend pills, and accent color styles.
  - `<EmptyState />`, `<ErrorState />`, and `<LoadingSkeleton />` across multiple layout modes.
  - `<ThemeToggle />` supporting light & dark modes with animated transition.
  - `<LanguageSwitcher />` supporting English and Urdu with automatic RTL document layout updates.
  - `<RoleSwitcher />` providing seamless role switching between Patient, Doctor, Receptionist, and Admin.
- Responsive application layouts:
  - `Sidebar.tsx`: Collapsible desktop/tablet navigation with role-aware routes and Waiting Room TV shortcut.
  - `Topbar.tsx`: Search input, notification counter, role switcher, and user avatar dropdown.
  - `MobileNav.tsx`: Bottom bar with role-specific navigation for mobile viewports.
  - `MobileDrawer.tsx`: Mobile slide-out drawer navigation with session controls.
  - `DashboardLayout.tsx`: Unified shell combining navigation and content outlet.
- State and Guards:
  - `useAuthStore` with preloaded profiles for all 4 roles and persistence.
  - `useUIStore` with theme, sidebar collapsed, mobile menu, and language handlers.
  - `RoleGuard` protecting routes by role permissions and redirecting unauthorized attempts.
  - `LoginPage.tsx` with one-click role selector cards.
  - `WaitingRoomDisplayPage.tsx` fullscreen TV screen.
- Verification: Clean TypeScript compilation (`tsc --noEmit`), Vite production build (`npm run build`), and HTTP 200 server verification.

## [Phase 0: Kickoff & Planning] - 2026-10-28
### Added
- Created complete documentation suite in `/docs`:
  - `README.md`: Project summary, quickstart, role overview, and scripts.
  - `AGENTS.md`: Strict rules for AI agents, Definition of Done, and Windows command standards.
  - `docs/PROJECT.md`: Product vision, 4 user roles, TV display specification, and MVP scope.
  - `docs/DESIGN.md`: Complete color tokens, light/dark palettes, typography, spacing, and accessibility guidelines.
  - `docs/STRUCTURE.md`: Feature-based directory tree and architectural boundaries.
  - `docs/ARCHITECTURE.md`: Data flow, TanStack Query + Zustand integration, and real-time Queue socket engine.
  - `docs/COMPONENTS.md`: Reusable component catalog with prop contracts.
  - `docs/ROUTES.md`: Complete route mapping and role access control matrices.
  - `docs/API_CONTRACT.md`: Standardized TypeScript interfaces for future backend parity.
  - `docs/TASKS.md`: Phased task breakdown and DoD checklists.
  - `docs/DECISIONS.md`: Architectural Decision Records (ADRs).
  - `docs/HANDOFF.md`: Comprehensive handoff context for seamless agent continuity.
- Scaffolded modern React 18 + TypeScript + Vite project configuration with Tailwind CSS, Radix UI primitives, Lucide icons, Framer Motion, and i18next support.
- Designed original SVG brand logo component (`HealthcareLogo`) and `/public/favicon.svg` embodying clinical teal and heart-pulse cross motif.
