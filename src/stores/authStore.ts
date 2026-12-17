import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'patient' | 'doctor' | 'receptionist' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  phone?: string;
  clinicId: string;
  clinicName: string;
  specialty?: string;
  roomNumber?: string;
  mrn?: string;
}

export const MOCK_USERS: Record<UserRole, UserProfile> = {
  patient: {
    id: 'usr-patient-1',
    name: 'Alex Johnson',
    email: 'alex.johnson@healthcare.io',
    role: 'patient',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 234-8901',
    clinicId: 'cln-central',
    clinicName: 'Healthcare Central Medical Pavilion',
    mrn: 'MRN-84920',
  },
  doctor: {
    id: 'usr-doctor-1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@healthcare.io',
    role: 'doctor',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 987-6543',
    clinicId: 'cln-central',
    clinicName: 'Healthcare Central Medical Pavilion',
    specialty: 'Cardiologist',
    roomNumber: 'Room 302, 3rd Floor',
  },
  receptionist: {
    id: 'usr-reception-1',
    name: 'Emily Parker',
    email: 'emily.parker@healthcare.io',
    role: 'receptionist',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 456-7890',
    clinicId: 'cln-central',
    clinicName: 'Healthcare Central Medical Pavilion',
  },
  admin: {
    id: 'usr-admin-1',
    name: 'Marcus Vance',
    email: 'marcus.vance@healthcare.io',
    role: 'admin',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 321-7654',
    clinicId: 'cln-central',
    clinicName: 'Healthcare Central Medical Pavilion',
  },
};

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  setRole: (role: UserRole) => void;
  setUser: (user: UserProfile | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: MOCK_USERS.patient,
      isAuthenticated: true,
      setRole: (role: UserRole) => {
        set({ user: MOCK_USERS[role], isAuthenticated: true });
      },
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'healthcare-auth-storage',
    }
  )
);
