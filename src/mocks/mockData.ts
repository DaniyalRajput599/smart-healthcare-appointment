export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  rating: number;
  reviewCount: number;
  experienceYears: number;
  consultationFee: number;
  avatarUrl: string;
  clinicName: string;
  roomNumber: string;
  availableDays: string[];
  bio: string;
  qualifications: string[];
  gender: 'male' | 'female';
  nextAvailableSlot: string;
}

export interface TimeSlot {
  id: string;
  time: string;
  period: 'morning' | 'afternoon' | 'evening';
  available: boolean;
}

export type AppointmentStatus =
  | 'pending'
  | 'confirmed'
  | 'checked_in'
  | 'in_consultation'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export type ConsultationType = 'in_clinic' | 'teleconsult';

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAge?: number;
  patientGender?: 'male' | 'female' | 'other';
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatarUrl: string;
  date: string; // YYYY-MM-DD
  time: string;
  type: ConsultationType;
  status: AppointmentStatus;
  tokenNumber?: string;
  reason: string;
  roomNumber: string;
}

export interface Prescription {
  id: string;
  appointmentId: string;
  doctorName: string;
  specialty: string;
  doctorAvatarUrl: string;
  date: string;
  diagnosis: string;
  medicines: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }[];
  advice: string;
}

export interface InvoiceItem {
  description: string;
  amount: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  appointmentId: string;
  date: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue';
  items: InvoiceItem[];
  doctorName: string;
  paymentMethod?: string;
}

export interface PatientVitals {
  bloodPressure: { systolic: number; diastolic: number; unit: 'mmHg'; status: 'normal' | 'elevated' | 'high' };
  heartRate: { value: number; unit: 'bpm'; status: 'normal' | 'elevated' };
  bloodGlucose: { value: number; unit: 'mg/dL'; status: 'normal' | 'high' };
  bodyWeight: { value: number; unit: 'kg' };
  temperature: { value: number; unit: '°F' };
  history: { date: string; bpSystolic: number; bpDiastolic: number; hr: number; glucose: number }[];
}

export interface FamilyMember {
  id: string;
  name: string;
  relationship: 'Self' | 'Spouse' | 'Child' | 'Parent' | 'Other';
  age: number;
  gender: 'male' | 'female' | 'other';
}

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Sarah Johnson',
    title: 'Senior Consultant Cardiologist',
    specialty: 'Cardiology',
    rating: 4.9,
    reviewCount: 142,
    experienceYears: 14,
    consultationFee: 120,
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=250&auto=format&fit=crop&q=80',
    clinicName: 'Healthcare Central Medical Pavilion',
    roomNumber: 'Room 302, 3rd Floor',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    bio: 'Board-certified cardiologist specializing in preventive cardiology, coronary artery disease, and advanced cardiac ultrasound.',
    qualifications: ['MD - Harvard Medical School', 'Fellowship in Cardiovascular Medicine - Mayo Clinic', 'FACC'],
    gender: 'female',
    nextAvailableSlot: 'Today, 02:30 PM',
  },
  {
    id: 'doc-2',
    name: 'Dr. Mick Thompson',
    title: 'Lead Orthopedic Surgeon',
    specialty: 'Orthopedics',
    rating: 4.8,
    reviewCount: 118,
    experienceYears: 16,
    consultationFee: 140,
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=250&auto=format&fit=crop&q=80',
    clinicName: 'Healthcare Sports & Joint Institute',
    roomNumber: 'Room 105, 1st Floor',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat'],
    bio: 'Specialist in sports medicine, arthroscopic knee reconstruction, and minimally invasive joint replacements.',
    qualifications: ['MBBS', 'MS (Orthopedics) - Johns Hopkins', 'FRCS (Orth)'],
    gender: 'male',
    nextAvailableSlot: 'Tomorrow, 10:00 AM',
  },
  {
    id: 'doc-3',
    name: 'Dr. Emily Carter',
    title: 'Consultant Pediatrician',
    specialty: 'Pediatrics',
    rating: 4.95,
    reviewCount: 204,
    experienceYears: 11,
    consultationFee: 95,
    avatarUrl: 'https://images.unsplash.com/photo-1594824813583-05df963c64c7?w=250&auto=format&fit=crop&q=80',
    clinicName: 'Healthcare Child Wellness Wing',
    roomNumber: 'Room 210, 2nd Floor',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Sat'],
    bio: 'Compassionate care for infants, children, and adolescents with focus on developmental pediatric health and nutrition.',
    qualifications: ['MD - Columbia University', 'FAAP (Pediatrics)'],
    gender: 'female',
    nextAvailableSlot: 'Today, 04:00 PM',
  },
  {
    id: 'doc-4',
    name: 'Dr. David Lee',
    title: 'Senior Dermatologist',
    specialty: 'Dermatology',
    rating: 4.75,
    reviewCount: 89,
    experienceYears: 9,
    consultationFee: 110,
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=250&auto=format&fit=crop&q=80',
    clinicName: 'Healthcare Dermatology & Aesthetic Care',
    roomNumber: 'Room 401, 4th Floor',
    availableDays: ['Tue', 'Wed', 'Thu', 'Fri'],
    bio: 'Expert in clinical dermatology, acne therapies, eczema management, and screening for skin malignancies.',
    qualifications: ['MD - Stanford University', 'American Board of Dermatology'],
    gender: 'male',
    nextAvailableSlot: 'Tomorrow, 11:30 AM',
  },
  {
    id: 'doc-5',
    name: 'Dr. Anna Kim',
    title: 'Consultant Psychiatrist',
    specialty: 'Psychiatry',
    rating: 4.9,
    reviewCount: 76,
    experienceYears: 12,
    consultationFee: 130,
    avatarUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=250&auto=format&fit=crop&q=80',
    clinicName: 'Healthcare Mind Health Pavilion',
    roomNumber: 'Room 502, 5th Floor',
    availableDays: ['Mon', 'Tue', 'Thu', 'Fri'],
    bio: 'Specializing in adult psychiatry, stress management, anxiety disorders, and evidence-based psychotherapy integration.',
    qualifications: ['MD - Yale School of Medicine', 'ABPN Certified'],
    gender: 'female',
    nextAvailableSlot: 'Thu, 01:00 PM',
  },
  {
    id: 'doc-6',
    name: 'Dr. Tariq Mahmood',
    title: 'Consultant Neurologist',
    specialty: 'Neurology',
    rating: 4.88,
    reviewCount: 94,
    experienceYears: 18,
    consultationFee: 150,
    avatarUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=250&auto=format&fit=crop&q=80',
    clinicName: 'Healthcare Neurosciences Center',
    roomNumber: 'Room 315, 3rd Floor',
    availableDays: ['Mon', 'Wed', 'Thu'],
    bio: 'Leading specialist in headache disorders, epilepsy management, stroke prevention, and peripheral neuropathies.',
    qualifications: ['MBBS', 'MRCP (UK)', 'Fellowship in Neurology - Oxford'],
    gender: 'male',
    nextAvailableSlot: 'Wed, 09:30 AM',
  },
  {
    id: 'doc-7',
    name: 'Dr. Ayesha Khan',
    title: 'General Physician & Diabetologist',
    specialty: 'General Medicine',
    rating: 4.92,
    reviewCount: 165,
    experienceYears: 13,
    consultationFee: 85,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=250&auto=format&fit=crop&q=80',
    clinicName: 'Healthcare Central Medical Pavilion',
    roomNumber: 'Room 201, 2nd Floor',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    bio: 'Comprehensive internal medicine, diabetes care, hypertension management, and preventive wellness checkups.',
    qualifications: ['MD - King Edward Medical University', 'FCPS Internal Medicine'],
    gender: 'female',
    nextAvailableSlot: 'Today, 03:00 PM',
  },
  {
    id: 'doc-8',
    name: 'Dr. Robert Chen',
    title: 'Senior Dental Surgeon',
    specialty: 'Dentistry',
    rating: 4.79,
    reviewCount: 112,
    experienceYears: 10,
    consultationFee: 90,
    avatarUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=250&auto=format&fit=crop&q=80',
    clinicName: 'Healthcare Dental & Maxillofacial Suite',
    roomNumber: 'Room 110, 1st Floor',
    availableDays: ['Mon', 'Tue', 'Wed', 'Fri'],
    bio: 'Restorative dentistry, painless root canal therapy, teeth whitening, and preventive oral healthcare.',
    qualifications: ['DDS - University of Washington', 'AAID Implantology'],
    gender: 'male',
    nextAvailableSlot: 'Tomorrow, 02:00 PM',
  },
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-101',
    patientId: 'usr-patient-1',
    patientName: 'Alex Johnson',
    patientAge: 32,
    patientGender: 'male',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Johnson',
    doctorSpecialty: 'Cardiology',
    doctorAvatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=250&auto=format&fit=crop&q=80',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    time: '10:30 AM',
    type: 'in_clinic',
    status: 'confirmed',
    tokenNumber: 'A-14',
    reason: 'Routine quarterly cardiovascular review & lipid panel follow-up',
    roomNumber: 'Room 302, 3rd Floor',
  },
  {
    id: 'apt-102',
    patientId: 'usr-patient-1',
    patientName: 'Leo Johnson',
    patientAge: 8,
    patientGender: 'male',
    doctorId: 'doc-3',
    doctorName: 'Dr. Emily Carter',
    doctorSpecialty: 'Pediatrics',
    doctorAvatarUrl: 'https://images.unsplash.com/photo-1594824813583-05df963c64c7?w=250&auto=format&fit=crop&q=80',
    date: new Date(Date.now() + 86400000 * 4).toISOString().split('T')[0],
    time: '03:15 PM',
    type: 'teleconsult',
    status: 'confirmed',
    reason: 'Seasonal allergy follow-up and pediatric wellness check',
    roomNumber: 'Virtual Teleconsult',
  },
  {
    id: 'apt-103',
    patientId: 'usr-patient-1',
    patientName: 'Alex Johnson',
    doctorId: 'doc-7',
    doctorName: 'Dr. Ayesha Khan',
    doctorSpecialty: 'General Medicine',
    doctorAvatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=250&auto=format&fit=crop&q=80',
    date: new Date(Date.now() - 86400000 * 8).toISOString().split('T')[0],
    time: '11:00 AM',
    type: 'in_clinic',
    status: 'completed',
    tokenNumber: 'G-08',
    reason: 'Annual blood glucose check and health clearance',
    roomNumber: 'Room 201, 2nd Floor',
  },
  {
    id: 'apt-104',
    patientId: 'usr-patient-1',
    patientName: 'Alex Johnson',
    doctorId: 'doc-8',
    doctorName: 'Dr. Robert Chen',
    doctorSpecialty: 'Dentistry',
    doctorAvatarUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=250&auto=format&fit=crop&q=80',
    date: new Date(Date.now() - 86400000 * 20).toISOString().split('T')[0],
    time: '02:00 PM',
    type: 'in_clinic',
    status: 'completed',
    tokenNumber: 'D-03',
    reason: 'Dental cleaning & tartar removal',
    roomNumber: 'Room 110, 1st Floor',
  },
  {
    id: 'apt-105',
    patientId: 'usr-patient-1',
    patientName: 'Alex Johnson',
    doctorId: 'doc-2',
    doctorName: 'Dr. Mick Thompson',
    doctorSpecialty: 'Orthopedics',
    doctorAvatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=250&auto=format&fit=crop&q=80',
    date: new Date(Date.now() - 86400000 * 35).toISOString().split('T')[0],
    time: '04:30 PM',
    type: 'in_clinic',
    status: 'cancelled',
    reason: 'Mild knee sprain consultation (patient rescheduled)',
    roomNumber: 'Room 105, 1st Floor',
  },
];

export const INITIAL_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'rx-201',
    appointmentId: 'apt-103',
    doctorName: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    doctorAvatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=250&auto=format&fit=crop&q=80',
    date: '2026-10-18',
    diagnosis: 'Mild Hyperlipidemia & Stage 1 Blood Pressure',
    medicines: [
      {
        name: 'Atorvastatin',
        dosage: '20mg',
        frequency: '1 tablet once daily',
        duration: '30 days',
        instructions: 'Take at bedtime after food with water.',
      },
      {
        name: 'CoQ10 Supplement',
        dosage: '100mg',
        frequency: '1 capsule morning',
        duration: '30 days',
        instructions: 'Take with morning breakfast.',
      },
      {
        name: 'Vitamin D3 (Cholecalciferol)',
        dosage: '1000 IU',
        frequency: '1 tablet daily',
        duration: '60 days',
        instructions: 'Take with fat-containing meal for absorption.',
      },
    ],
    advice: 'Maintain low-sodium dietary habits, 30 minutes brisk walking daily, and monitor home blood pressure twice weekly.',
  },
  {
    id: 'rx-202',
    appointmentId: 'apt-104',
    doctorName: 'Dr. Robert Chen',
    specialty: 'Dentistry',
    doctorAvatarUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=250&auto=format&fit=crop&q=80',
    date: '2026-10-02',
    diagnosis: 'Gingival Sensitivity & Post-cleaning care',
    medicines: [
      {
        name: 'Chlorhexidine Gluconate 0.12%',
        dosage: '15ml',
        frequency: 'Twice daily',
        duration: '7 days',
        instructions: 'Rinse thoroughly for 30 seconds after brushing, do not swallow.',
      },
      {
        name: 'Potassium Nitrate Sensitive Gel',
        dosage: 'Pea size',
        frequency: 'Twice daily',
        duration: '14 days',
        instructions: 'Apply directly to sensitive enamel surfaces before sleep.',
      },
    ],
    advice: 'Use soft-bristled toothbrush and avoid overly cold or acidic beverages for 48 hours.',
  },
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv-301',
    invoiceNumber: 'INV-2026-0042',
    appointmentId: 'apt-101',
    date: '2026-10-26',
    amount: 120,
    status: 'pending',
    doctorName: 'Dr. Sarah Johnson',
    items: [
      { description: 'Cardiology Specialist Consultation', amount: 100 },
      { description: 'ECG Diagnostics Interpretation', amount: 20 },
    ],
  },
  {
    id: 'inv-302',
    invoiceNumber: 'INV-2026-0038',
    appointmentId: 'apt-103',
    date: '2026-10-18',
    amount: 85,
    status: 'paid',
    doctorName: 'Dr. Ayesha Khan',
    paymentMethod: 'Credit Card (**** 4242)',
    items: [
      { description: 'General Practice Consultation', amount: 65 },
      { description: 'Fasting Blood Glucose Screen', amount: 20 },
    ],
  },
  {
    id: 'inv-303',
    invoiceNumber: 'INV-2026-0021',
    appointmentId: 'apt-104',
    date: '2026-10-02',
    amount: 90,
    status: 'paid',
    doctorName: 'Dr. Robert Chen',
    paymentMethod: 'Health Insurance Copay',
    items: [
      { description: 'Dental Prophylaxis & Scaling', amount: 75 },
      { description: 'Fluoride Protective Enamel Coat', amount: 15 },
    ],
  },
];

export const INITIAL_VITALS: PatientVitals = {
  bloodPressure: { systolic: 118, diastolic: 76, unit: 'mmHg', status: 'normal' },
  heartRate: { value: 72, unit: 'bpm', status: 'normal' },
  bloodGlucose: { value: 96, unit: 'mg/dL', status: 'normal' },
  bodyWeight: { value: 74.5, unit: 'kg' },
  temperature: { value: 98.4, unit: '°F' },
  history: [
    { date: 'Mon', bpSystolic: 122, bpDiastolic: 78, hr: 74, glucose: 98 },
    { date: 'Tue', bpSystolic: 120, bpDiastolic: 76, hr: 72, glucose: 95 },
    { date: 'Wed', bpSystolic: 118, bpDiastolic: 75, hr: 71, glucose: 94 },
    { date: 'Thu', bpSystolic: 119, bpDiastolic: 77, hr: 73, glucose: 97 },
    { date: 'Fri', bpSystolic: 118, bpDiastolic: 76, hr: 72, glucose: 96 },
    { date: 'Sat', bpSystolic: 117, bpDiastolic: 74, hr: 70, glucose: 93 },
    { date: 'Sun', bpSystolic: 118, bpDiastolic: 76, hr: 72, glucose: 96 },
  ],
};

export const INITIAL_FAMILY_MEMBERS: FamilyMember[] = [
  { id: 'fam-1', name: 'Alex Johnson', relationship: 'Self', age: 32, gender: 'male' },
  { id: 'fam-2', name: 'Sarah Johnson', relationship: 'Spouse', age: 30, gender: 'female' },
  { id: 'fam-3', name: 'Leo Johnson', relationship: 'Child', age: 8, gender: 'male' },
  { id: 'fam-4', name: 'Maria Johnson', relationship: 'Parent', age: 64, gender: 'female' },
];

export const generateDoctorSlots = (_doctorId: string, date: string): TimeSlot[] => {
  // Generate realistic morning, afternoon, and evening slots
  const isWeekend = new Date(date).getDay() === 0;
  if (isWeekend) return [];

  return [
    { id: 's1', time: '09:00 AM', period: 'morning', available: true },
    { id: 's2', time: '09:30 AM', period: 'morning', available: false },
    { id: 's3', time: '10:00 AM', period: 'morning', available: true },
    { id: 's4', time: '10:30 AM', period: 'morning', available: false },
    { id: 's5', time: '11:00 AM', period: 'morning', available: true },
    { id: 's6', time: '11:30 AM', period: 'morning', available: true },
    { id: 's7', time: '02:00 PM', period: 'afternoon', available: true },
    { id: 's8', time: '02:30 PM', period: 'afternoon', available: true },
    { id: 's9', time: '03:00 PM', period: 'afternoon', available: false },
    { id: 's10', time: '03:30 PM', period: 'afternoon', available: true },
    { id: 's11', time: '04:00 PM', period: 'afternoon', available: true },
    { id: 's12', time: '05:00 PM', period: 'evening', available: true },
    { id: 's13', time: '05:30 PM', period: 'evening', available: false },
    { id: 's14', time: '06:00 PM', period: 'evening', available: true },
  ];
};
