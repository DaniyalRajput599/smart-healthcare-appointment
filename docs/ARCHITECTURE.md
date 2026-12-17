# ARCHITECTURE.md — Data Flow, State & Real-Time Engine

## Architectural Overview
"Healthcare" adopts an asynchronous, client-driven architecture simulating a real-world enterprise healthcare SaaS. No UI component directly inspects static arrays; all reads and writes flow through a standardized Service Layer and TanStack Query cache.

```
┌────────────────────────────────────────────────────────┐
│                   React 18 UI Layer                    
│   (Patient, Doctor, Receptionist, Admin, TV Display)   │
└───────────────────────────┬────────────────────────────┘
                            │
            ┌───────────────┴───────────────┐
            ▼                               ▼
┌───────────────────────┐       ┌───────────────────────┐
│     Zustand Store     │       │   TanStack Query v5   │
│  (Auth, Active Role,  │       │ (Data Cache, Mutation,│
│   Theme, Urdu RTL)    │       │  Optimistic Updates)  │
└───────────────────────┘       └───────────┬───────────┘
                                            │
                                            ▼
                                ┌───────────────────────┐
                                │   Mock Service Layer  │
                                │ (Typed async promises,│
                                │  150-400ms delay, Zod)│
                                └───────────┬───────────┘
                                            │
                     ┌──────────────────────┴──────────────────────┐
                     ▼                                             ▼
          ┌────────────────────┐                        ┌────────────────────┐
          │   In-Memory Mock   │                        │   Mock Live Bus    │
          │  Storage / Dataset │                        │ (QueueEventEmitter │
          │ (LocalStorage sync)│                        │ + BroadcastChannel)│
          └────────────────────┘                        └────────────────────┘
```

---

## 1. Mock Service Layer & Future Backend Swapping
- Every feature calls services located in `src/features/<feature>/services/`.
- Each service method returns `Promise<ApiResponse<T>>` with standardized pagination and metadata.
- When an actual backend is ready, developers replace the body of `mockService.ts` with standard `fetch` or `axios` calls to the base API endpoint. **Zero UI components or hooks require changes.**

---

## 2. Real-Time Queue Simulation Engine (`useQueueSocket`)
The Queue system is the centerpiece of the application. To achieve true real-time synchronization between the Patient Live Tracker, Doctor Queue Desk, Receptionist Desk, and the Waiting Room TV Display, we implement an event-driven pub/sub architecture:

- **Engine**: `src/mocks/eventEmitter.ts` combines a custom TypeScript typed event emitter with the browser's native `BroadcastChannel('healthcare_queue_events')`.
- **Cross-Tab Synchronization**: When a Doctor clicks `Call Next` in one browser tab or window, the `BroadcastChannel` instantly alerts other tabs (the Patient dashboard and the TV display).
- **Hook Interface**:
  ```ts
  const { queueState, callNext, checkIn, skipToken, markCompleted } = useQueueSocket(clinicId);
  ```
- **Events Emitted**:
  - `TOKEN_ISSUED`: Walk-in or booked patient assigned token.
  - `TOKEN_CALLED`: Patient token called into doctor's consultation room (triggers audio chime).
  - `PATIENT_CHECKED_IN`: Patient flagged as present in the waiting room.
  - `TOKEN_COMPLETED`: Consultation ended, advancing the queue.
  - `TOKEN_SKIPPED` / `TOKEN_NO_SHOW`: Patient moved to deferred queue or marked absent.

---

## 3. Client State Management (Zustand)
Zustand is used for client-owned, transient, and session state:
- `useAuthStore`: Holds current active user profile (`id`, `name`, `role`, `avatar`, `email`, `clinicId`), role switcher toggle, and login/logout simulation.
- `useUIStore`: Manages sidebar collapsed state, active modals, notification toast queue, and global search overlay.
- `useLanguageStore`: Manages current active language (`en` vs `ur`), text direction (`ltr` vs `rtl`), and font preference.

---

## 4. Route Protection & Multi-Role Layouts
- **Shell Layout (`DashboardLayout`)**: Shared responsive frame featuring an auto-collapsing sidebar, top command bar with global quick search, theme toggle, language switch, role switcher dropdown, and bottom mobile navigation bar.
- **TV Display Layout (`DisplayLayout`)**: Chrome-less, fullscreen, high-legibility layout for `/display/:clinicId`.
- **Role Guard (`RoleGuard`)**: Intercepts route navigation and validates that `currentUser.role` possesses sufficient permissions to view the requested route, redirecting to the user's home dashboard if unauthorized.
