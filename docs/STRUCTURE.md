# STRUCTURE.md — Directory & File Architecture

## High-Level Tree

```
Smart helthcare appoitment/
├── docs/                       # Comprehensive documentation index
├── public/                     # Static assets (favicon.svg, manifest.json, og-image.png)
├── src/
│   ├── app/                    # Routing, top-level providers, shell layouts, route guards
│   │   ├── layouts/            # DashboardLayout, AuthLayout, DisplayLayout (TV)
│   │   ├── providers/          # QueryClientProvider, ThemeProvider, LanguageProvider
│   │   ├── guards/             # RoleGuard, AuthGuard
│   │   └── router.tsx          # React Router v6 tree with lazy loaded chunks
│   ├── assets/                 # SVGs, icons, illustrations
│   ├── components/
│   │   ├── common/             # Reusable composite UI widgets
│   │   │   ├── HealthcareLogo.tsx
│   │   │   ├── PageHeader.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── ErrorState.tsx
│   │   │   ├── LoadingSkeleton.tsx
│   │   │   ├── DataTable.tsx
│   │   │   ├── RoleSwitcher.tsx
│   │   │   └── ThemeToggle.tsx
│   │   └── ui/                 # Accessible Radix primitives (button, dialog, dropdown, tabs...)
│   ├── features/               # Feature-sliced domains
│   │   ├── appointments/       # Booking, slots, appointment lists
│   │   ├── auth/               # Mock authentication, role selection, profiles
│   │   ├── billing/            # Invoices, payment breakdown, download receipt
│   │   ├── dashboard/          # Patient, Doctor, Admin dashboard widgets
│   │   ├── doctors/            # Directory, doctor search, profile, reviews
│   │   ├── patients/           # Medical records, vitals tracking, patient list
│   │   ├── prescriptions/      # Prescription viewer, dosages, PDF export trigger
│   │   ├── queue/              # Live queue tracker, doctor queue desk, TV display, walk-in desk
│   │   ├── reports/            # Admin operational & financial charts
│   │   └── schedule/           # Doctor weekly schedule, breaks, vacation calendar
│   ├── hooks/                  # Global shared custom hooks (e.g. useMediaQuery, useAudioChime)
│   ├── i18n/                   # i18next configuration, English (en) and Urdu (ur) translations
│   ├── lib/                    # Utility wrappers (utils.ts, queryClient.ts, sound.ts)
│   ├── mocks/                  # Typed mock data & event emitter socket engine
│   │   ├── data/               # Seed datasets (doctors, appointments, queue, vitals, invoices)
│   │   ├── eventEmitter.ts     # Pub/sub bus simulating WebSockets for queue updates
│   │   └── mockService.ts      # Simulated HTTP handler with delay & error toggles
│   ├── stores/                 # Zustand global client stores (authStore, queueStore, uiStore)
│   ├── styles/                 # Tailwind source & CSS variable definitions (theme.css)
│   ├── types/                  # Global shared TypeScript contracts
│   └── main.tsx                # Application bootstrap entry point
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Feature Slicing Conventions
Within each feature directory (`src/features/<feature>/`):
- `components/`: UI components exclusive to this feature domain (max ~250 LOC per file).
- `hooks/`: Feature queries, mutations, or local logic (e.g., `useLiveQueue.ts`, `useBookAppointment.ts`).
- `services/`: Abstracted async API calls referencing `mockService.ts`.
- `types/`: Feature-specific domain types and models.
- `schemas/`: Zod validation schemas for forms.
- `pages/`: Page container components mounted in the router.
