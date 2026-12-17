# DESIGN.md — Brand, Design Tokens & Aesthetics

## Design Philosophy
The "Healthcare" aesthetic is calm, authoritative, sterile yet welcoming. It moves away from overly clinical blue tones into refined healthcare teal/emerald paired with deep navy for contrast and readability.

## Color Palette & CSS Variables

All colors are exposed through CSS custom properties in `src/styles/theme.css` and mapped into `tailwind.config.js`. Components must never use raw hex values.

### Light Mode Palette
| Token | Variable | Value | Purpose |
| :--- | :--- | :--- | :--- |
| **Primary** | `--primary` | `#0D9488` (Teal 600) | Main action buttons, active navigation, brand accents |
| **Primary Hover** | `--primary-hover` | `#0F766E` (Teal 700) | Button hover states |
| **Primary Light** | `--primary-light` | `#CCFBF1` (Teal 100) | Soft badge backgrounds, selected card highlights |
| **Secondary** | `--secondary` | `#0F172A` (Slate 900) | Primary typography, headers, high-contrast dark accents |
| **Background** | `--background` | `#F6FAFA` (Soft medical off-white) | Global app canvas background |
| **Surface / Card**| `--card` | `#FFFFFF` | Card surfaces, modals, popovers |
| **Card Border** | `--border` | `#E2E8F0` | Subtle structural division |
| **Muted Text** | `--text-muted` | `#64748B` (Slate 500) | Captions, timestamps, secondary labels |
| **Accent Queue** | `--accent-amber`| `#F59E0B` (Amber 500) | Waiting tokens, queue warnings, pending statuses |
| **Accent Urgency**| `--accent-red` | `#EF4444` (Red 500) | Emergency triage, cancellations, critical vitals |
| **Accent Success**| `--accent-green`| `#10B981` (Emerald 500) | Completed appointments, active presence, normal vitals |

### Dark Mode Palette
| Token | Variable | Value | Purpose |
| :--- | :--- | :--- | :--- |
| **Background** | `--background` | `#0A0F1D` (Deep clinical dark) | App canvas background in dark mode |
| **Surface / Card**| `--card` | `#111827` (Gray 900) | Elevated panels and cards |
| **Card Border** | `--border` | `#1F2937` (Gray 800) | Border dividers |
| **Primary** | `--primary` | `#14B8A6` (Teal 500) | Slightly lighter teal for high dark contrast |
| **Text Primary** | `--text-primary`| `#F8FAFC` (Slate 50) | Main typography |
| **Text Muted** | `--text-muted` | `#94A3B8` (Slate 400) | Secondary typography |

---

## Typography
- **Headings Font**: `Plus Jakarta Sans`, sans-serif (Weights: 600, 700)
- **Body Font**: `Inter`, sans-serif (Weights: 400, 500, 600)
- **Monospace (Tokens/Metrics)**: `JetBrains Mono` or tabular figures (`font-variant-numeric: tabular-nums`) for queue numbers, countdown timers, and vitals.

---

## Geometry, Spacing & Elevation
- **Border Radius**: Cards & Modals: `16px` (`rounded-2xl`). Buttons & Inputs: `10px` (`rounded-xl`). Badges & Pills: `9999px` (`rounded-full`).
- **Shadows**:
  - Subtle card shadow: `0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px -1px rgba(15, 23, 42, 0.04)`
  - Elevated hover shadow: `0 10px 15px -3px rgba(13, 148, 136, 0.08), 0 4px 6px -4px rgba(13, 148, 136, 0.05)`
  - Active Queue glow: `0 0 20px -3px rgba(13, 148, 136, 0.25)`

---

## Original Brand Logo
- **Symbol**: A modern geometric emblem uniting a medical cross with an integrated electrocardiogram (heart-pulse) rhythm line.
- **Wordmark**: `Healthcare` rendered in bold Plus Jakarta Sans with a subtle gradient on `Health` and solid `care`.
- Implemented as `<HealthcareLogo />` in `src/components/common/HealthcareLogo.tsx` and mirrored in `/public/favicon.svg`.

---

## Accessibility & Internationalization (RTL)
- **Contrast**: Tested for minimum WCAG AA contrast ratio of 4.5:1 for normal text and 3:1 for large text and interactive components.
- **Urdu / RTL**: Automatic direction toggling (`dir="rtl"` vs `dir="ltr"`) via i18next language detector. Logical CSS properties (`ms-*`, `me-*`, `start-*`, `end-*`) ensure mirror-perfect rendering in Urdu.
