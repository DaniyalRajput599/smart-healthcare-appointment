import { Doctor, TimeSlot, generateDoctorSlots } from '../../../mocks/mockData';
import { mockStorage } from '../../../mocks/mockStorage';

export interface DoctorFilters {
  search?: string;
  specialty?: string;
  availability?: string; // 'all' | 'today' | 'tomorrow'
  minRating?: number;
  maxFee?: number;
  gender?: 'all' | 'male' | 'female';
  sortBy?: 'recommended' | 'rating' | 'experience' | 'fee_asc' | 'fee_desc';
}

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const doctorService = {
  async getDoctors(filters: DoctorFilters = {}): Promise<Doctor[]> {
    await delay(180);
    let doctors = mockStorage.getDoctors();

    if (filters.search) {
      const q = filters.search.toLowerCase();
      doctors = doctors.filter(
        (doc) =>
          doc.name.toLowerCase().includes(q) ||
          doc.specialty.toLowerCase().includes(q) ||
          doc.clinicName.toLowerCase().includes(q)
      );
    }

    if (filters.specialty && filters.specialty !== 'all') {
      doctors = doctors.filter((doc) => doc.specialty.toLowerCase() === filters.specialty?.toLowerCase());
    }

    if (filters.gender && filters.gender !== 'all') {
      doctors = doctors.filter((doc) => doc.gender === filters.gender);
    }

    if (filters.minRating) {
      doctors = doctors.filter((doc) => doc.rating >= (filters.minRating || 0));
    }

    if (filters.maxFee) {
      doctors = doctors.filter((doc) => doc.consultationFee <= (filters.maxFee || 9999));
    }

    if (filters.availability && filters.availability !== 'all') {
      if (filters.availability === 'today') {
        doctors = doctors.filter((doc) => doc.nextAvailableSlot.toLowerCase().includes('today'));
      } else if (filters.availability === 'tomorrow') {
        doctors = doctors.filter((doc) => doc.nextAvailableSlot.toLowerCase().includes('tomorrow'));
      }
    }

    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'rating':
          doctors.sort((a, b) => b.rating - a.rating);
          break;
        case 'experience':
          doctors.sort((a, b) => b.experienceYears - a.experienceYears);
          break;
        case 'fee_asc':
          doctors.sort((a, b) => a.consultationFee - b.consultationFee);
          break;
        case 'fee_desc':
          doctors.sort((a, b) => b.consultationFee - a.consultationFee);
          break;
        default:
          break;
      }
    }

    return doctors;
  },

  async getDoctorById(id: string): Promise<Doctor | null> {
    await delay(150);
    const doctors = mockStorage.getDoctors();
    return doctors.find((doc) => doc.id === id) || null;
  },

  async getDoctorSlots(doctorId: string, date: string): Promise<TimeSlot[]> {
    await delay(120);
    return generateDoctorSlots(doctorId, date);
  },
};
