import {
  Doctor,
  Appointment,
  Prescription,
  Invoice,
  PatientVitals,
  FamilyMember,
  INITIAL_DOCTORS,
  INITIAL_APPOINTMENTS,
  INITIAL_PRESCRIPTIONS,
  INITIAL_INVOICES,
  INITIAL_VITALS,
  INITIAL_FAMILY_MEMBERS,
} from './mockData';

const STORAGE_KEYS = {
  DOCTORS: 'healthcare_mock_doctors',
  APPOINTMENTS: 'healthcare_mock_appointments',
  PRESCRIPTIONS: 'healthcare_mock_prescriptions',
  INVOICES: 'healthcare_mock_invoices',
  VITALS: 'healthcare_mock_vitals',
  FAMILY: 'healthcare_mock_family_members',
};

function getStoredItem<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setStoredItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('Storage save failed:', err);
  }
}

export const mockStorage = {
  getDoctors: (): Doctor[] => getStoredItem(STORAGE_KEYS.DOCTORS, INITIAL_DOCTORS),
  setDoctors: (doctors: Doctor[]) => setStoredItem(STORAGE_KEYS.DOCTORS, doctors),

  getAppointments: (): Appointment[] => getStoredItem(STORAGE_KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS),
  setAppointments: (appointments: Appointment[]) =>
    setStoredItem(STORAGE_KEYS.APPOINTMENTS, appointments),

  getPrescriptions: (): Prescription[] =>
    getStoredItem(STORAGE_KEYS.PRESCRIPTIONS, INITIAL_PRESCRIPTIONS),
  setPrescriptions: (prescriptions: Prescription[]) =>
    setStoredItem(STORAGE_KEYS.PRESCRIPTIONS, prescriptions),

  getInvoices: (): Invoice[] => getStoredItem(STORAGE_KEYS.INVOICES, INITIAL_INVOICES),
  setInvoices: (invoices: Invoice[]) => setStoredItem(STORAGE_KEYS.INVOICES, invoices),

  getVitals: (): PatientVitals => getStoredItem(STORAGE_KEYS.VITALS, INITIAL_VITALS),
  setVitals: (vitals: PatientVitals) => setStoredItem(STORAGE_KEYS.VITALS, vitals),

  getFamilyMembers: (): FamilyMember[] =>
    getStoredItem(STORAGE_KEYS.FAMILY, INITIAL_FAMILY_MEMBERS),
  setFamilyMembers: (members: FamilyMember[]) =>
    setStoredItem(STORAGE_KEYS.FAMILY, members),
};
