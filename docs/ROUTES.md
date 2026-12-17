# ROUTES.md — Route Table & Access Controls

## Global & Public Routes
| Route | Component | Permitted Roles | Description | Status |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `RootRedirect` | All | Redirects to role home dashboard based on active session | Phase 1 |
| `/login` | `LoginPage` | Public | Interactive role picker / mock login page | Phase 1 |
| `/display/:clinicId` | `WaitingRoomDisplayPage` | Public / TV | Dedicated full-screen waiting room queue display | Phase 3 |

---

## Patient Routes (`/patient/*`)
*Protected by RoleGuard for role `patient` (or previewable via Role Switcher).*

| Route | Page Component | Description | Status |
| :--- | :--- | :--- | :--- |
| `/patient/dashboard` | `PatientDashboardPage` | Main redesigned dashboard (Queue Hero, KPIs, Appointments, Vitals, Doctors) | Phase 2 |
| `/patient/doctors` | `FindDoctorsPage` | Directory with specialty filters, search, rating, and fee sorting | Phase 2 |
| `/patient/doctors/:id`| `DoctorProfilePage` | Detailed biography, verified credentials, patient reviews, book CTA | Phase 2 |
| `/patient/book` | `BookAppointmentPage` | Step-by-step wizard (Doctor, Date, Slot, Family Member, Reason) | Phase 2 |
| `/patient/appointments`| `MyAppointmentsPage` | Tabbed view of Upcoming, Past, and Cancelled bookings | Phase 2 |
| `/patient/queue` | `PatientLiveQueuePage`| Dedicated live tracking page with ETA, position, and check-in | Phase 3 |
| `/patient/prescriptions`| `PrescriptionsPage` | Active & historical prescriptions with PDF download simulation | Phase 2 |
| `/patient/invoices` | `InvoicesPage` | Itemized bills, payment status badges, download receipts | Phase 2 |
| `/patient/settings` | `PatientSettingsPage` | Notification preferences, language, profile details | Phase 2 |

---

## Doctor Routes (`/doctor/*`)
*Protected by RoleGuard for role `doctor`.*

| Route | Page Component | Description | Status |
| :--- | :--- | :--- | :--- |
| `/doctor/dashboard` | `DoctorDashboardPage` | Overview of today's consults, revenue, patient queue overview | Phase 4 |
| `/doctor/queue` | `DoctorQueuePage` | Interactive queue desk: Call Next, Skip, No-Show, Complete | Phase 3 |
| `/doctor/schedule` | `DoctorSchedulePage` | Configure weekly hours, break slots, vacation days | Phase 4 |
| `/doctor/patients` | `DoctorPatientsPage` | Patient registry with consultation history | Phase 4 |
| `/doctor/consultation/:id`| `ConsultationNotesPage`| Clinical examination, diagnostic notes, digital prescription builder | Phase 4 |

---

## Receptionist Routes (`/receptionist/*`)
*Protected by RoleGuard for role `receptionist`.*

| Route | Page Component | Description | Status |
| :--- | :--- | :--- | :--- |
| `/receptionist/desk` | `WalkInDeskPage` | Quick walk-in registration, doctor assignment, instant token generator | Phase 3 |
| `/receptionist/queue` | `ClinicQueueOverviewPage`| Master queue oversight across all active clinic doctors | Phase 3 |

---

## Admin Routes (`/admin/*`)
*Protected by RoleGuard for role `admin`.*

| Route | Page Component | Description | Status |
| :--- | :--- | :--- | :--- |
| `/admin/dashboard` | `AdminDashboardPage` | Clinic operations summary, traffic, utilization rate, revenue | Phase 5 |
| `/admin/doctors` | `AdminDoctorsPage` | Doctor credential verification and directory administration | Phase 5 |
| `/admin/staff` | `AdminStaffPage` | Receptionists, nurses, and medical staff directory | Phase 5 |
| `/admin/departments` | `AdminDepartmentsPage`| Clinical specialties, consultation room allocations | Phase 5 |
| `/admin/reports` | `AdminReportsPage` | Multi-metric interactive Recharts analytics with date range filters | Phase 5 |
