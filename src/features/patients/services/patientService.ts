import { PatientVitals, FamilyMember } from '../../../mocks/mockData';
import { mockStorage } from '../../../mocks/mockStorage';

const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

export const patientService = {
  async getVitals(): Promise<PatientVitals> {
    await delay(120);
    return mockStorage.getVitals();
  },

  async getFamilyMembers(): Promise<FamilyMember[]> {
    await delay(120);
    return mockStorage.getFamilyMembers();
  },

  async addFamilyMember(member: Omit<FamilyMember, 'id'>): Promise<FamilyMember> {
    await delay(200);
    const members = mockStorage.getFamilyMembers();
    const newMember: FamilyMember = {
      id: `fam-${Date.now()}`,
      ...member,
    };
    const updated = [...members, newMember];
    mockStorage.setFamilyMembers(updated);
    return newMember;
  },

  async removeFamilyMember(id: string): Promise<void> {
    await delay(150);
    const members = mockStorage.getFamilyMembers();
    mockStorage.setFamilyMembers(members.filter((m) => m.id !== id));
  },
};
