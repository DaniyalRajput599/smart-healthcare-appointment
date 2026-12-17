# COMPONENTS.md — Reusable Component Catalog

All components adhere to strict TypeScript typing, pass accessibility checks, and support light/dark modes.

## 1. Brand & Shell Components

### `<HealthcareLogo />`
- **Location**: `src/components/common/HealthcareLogo.tsx`
- **Props**:
  - `variant?: 'full' | 'symbol' | 'wordmark'` (default: `'full'`)
  - `size?: 'sm' | 'md' | 'lg' | 'xl'` (default: `'md'`)
  - `className?: string`
- **Description**: Rendered SVG with emerald pulse heart-line combined with a surgical cross, alongside Plus Jakarta Sans typography.

### `<PageHeader />`
- **Location**: `src/components/common/PageHeader.tsx`
- **Props**:
  - `title: string`
  - `description?: string`
  - `badge?: { label: string; variant: 'teal' | 'amber' | 'green' | 'red' }`
  - `actions?: React.ReactNode`
- **Description**: Consistent page header across all role dashboards with optional breadcrumbs and primary CTA buttons.

---

## 2. Dashboard & Analytic Cards

### `<StatCard />`
- **Location**: `src/components/common/StatCard.tsx`
- **Props**:
  - `title: string`
  - `value: string | number`
  - `change?: { value: string; isPositive: boolean; timeframe: string }`
  - `icon: LucideIcon`
  - `accent?: 'teal' | 'navy' | 'amber' | 'emerald' | 'crimson'`
  - `chartData?: { value: number }[]` (mini sparkline)
- **Description**: Primary KPI card with trend pill, sparkline, and iconography.

### `<LiveQueueHero />`
- **Location**: `src/features/queue/components/LiveQueueHero.tsx`
- **Props**:
  - `tokenNumber: string`
  - `nowServing: string`
  - `peopleAhead: number`
  - `estimatedMinutes: number`
  - `checkedIn: boolean`
  - `onCheckIn: () => void`
  - `status: 'waiting' | 'called' | 'in_progress' | 'completed'`
- **Description**: The centerpiece card for the Patient Dashboard. Shows circular SVG progress ring, dynamic ETA countdown, and interactive "I'm Here" check-in button with celebratory micro-animation.

---

## 3. Feedback & State Display

### `<EmptyState />`
- **Location**: `src/components/common/EmptyState.tsx`
- **Props**:
  - `title: string`
  - `description: string`
  - `icon?: LucideIcon`
  - `action?: { label: string; onClick: () => void }`
- **Description**: Graceful empty view illustrated with clean iconography and action trigger.

### `<LoadingSkeleton />`
- **Location**: `src/components/common/LoadingSkeleton.tsx`
- **Props**:
  - `type: 'card' | 'table' | 'profile' | 'queue' | 'stat'`
  - `count?: number`
- **Description**: Shimmering bone-structure loader preserving layout stability during async fetches.

### `<ErrorState />`
- **Location**: `src/components/common/ErrorState.tsx`
- **Props**:
  - `title?: string`
  - `message: string`
  - `onRetry?: () => void`
- **Description**: Alert card with retry action button for failed queries.

---

## 4. Primitives (Radix / shadcn style)
Found in `src/components/ui/`:
- `Button`: Primary, Secondary, Ghost, Outline, Destructive, Teal-Glow
- `Dialog` & `AlertDialog`: Accessible modals with smooth backdrop blur
- `DropdownMenu`: Filter options, action menus, role selector
- `Tabs`: Accessible tabs for navigation between views
- `Badge`: Status tags (`Upcoming`, `In-Progress`, `Completed`, `Cancelled`, `Emergency`)
- `Input` & `Select`: Form controls with built-in validation states and error text
- `Avatar`: Fallback monogram and image avatars for doctors and patients
