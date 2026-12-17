import { Prescription } from '../../../mocks/mockData';
import { mockStorage } from '../../../mocks/mockStorage';

const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

export const prescriptionService = {
  async getPrescriptions(): Promise<Prescription[]> {
    await delay(150);
    return mockStorage.getPrescriptions();
  },

  async getPrescriptionById(id: string): Promise<Prescription | null> {
    await delay(100);
    const list = mockStorage.getPrescriptions();
    return list.find((p) => p.id === id) || null;
  },
};
