# DECISIONS.md — Architectural Decision Records (ADR)

## ADR 001: Frontend-Only Architecture with Mock Service Layer
- **Status**: Accepted
- **Context**: The user requires a complete, high-fidelity frontend with zero backend dependencies, while ensuring a real backend can be swapped in without modifying UI components.
- **Decision**: All data access is encapsulated behind asynchronous service methods (`src/features/*/services/`) returning typed `Promise<ApiResponse<T>>`. Components use TanStack Query hooks that interact solely with these services.
- **Consequences**: Adding a real backend in the future simply requires changing `fetch` endpoints in the service files.

## ADR 002: Real-Time Queue Simulation using BroadcastChannel + EventEmitter
- **Status**: Accepted
- **Context**: The app features a live queue tracker (Patient), a Doctor queue controller, a Receptionist walk-in desk, and a Public TV Display (`/display/:clinicId`). These must stay synchronized in real time without a backend WebSocket server.
- **Decision**: Build `MockQueueSocket` using an in-memory Pub/Sub event emitter combined with the browser's native `BroadcastChannel('healthcare_queue_events')`.
- **Consequences**: Opening multiple browser tabs/windows (e.g., Doctor in one window, TV display in another, Patient in a third) enables instant multi-device-like updates across tabs. Replacing this later with Socket.IO or Pusher requires only swapping `useQueueSocket()`.

## ADR 003: Design System Tokens via CSS Variables & Tailwind
- **Status**: Accepted
- **Context**: The application requires light and dark modes, consistent clinical teal/emerald branding (`#0D9488`), and strict elimination of hardcoded inline hex colors.
- **Decision**: Define HSL/Hex CSS custom properties in `src/styles/theme.css` and map them into `tailwind.config.js` (`colors.primary`, `colors.secondary`, `colors.card`, etc.).
- **Consequences**: Theme changes, dark mode toggling, and future branding adjustments can be done globally in a single file.

## ADR 004: Internationalization with English and Urdu (RTL)
- **Status**: Accepted
- **Context**: The app requires multi-lingual support (English + Urdu) with proper RTL layout support.
- **Decision**: Use `i18next` with `react-i18next`. Dynamically update `document.documentElement.dir` (`ltr` or `rtl`) and `document.documentElement.lang` on language change. Use logical CSS properties (`ms-*`, `me-*`, `start-*`, `end-*`) to ensure seamless mirroring.
- **Consequences**: Native, fully localized experience with zero visual glitches in Urdu.

## ADR 005: Strict Execution Policy on Windows Host
- **Status**: Accepted
- **Context**: On Windows PowerShell, running bare `npm` or `npx` triggers a security execution error (`PSSecurityException` on `npm.ps1`).
- **Decision**: All command executions must explicitly invoke `npm.cmd` and `npx.cmd`.
- **Consequences**: Build and scripts execute reliably without requiring user system policy changes.
