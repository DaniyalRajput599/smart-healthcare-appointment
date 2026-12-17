import { Invoice } from '../../../mocks/mockData';
import { mockStorage } from '../../../mocks/mockStorage';

const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

export const billingService = {
  async getInvoices(): Promise<Invoice[]> {
    await delay(150);
    return mockStorage.getInvoices();
  },

  async payInvoice(id: string, paymentMethod = 'Online Card Payment'): Promise<Invoice> {
    await delay(250);
    const invoices = mockStorage.getInvoices();
    const index = invoices.findIndex((inv) => inv.id === id);
    if (index === -1) throw new Error('Invoice not found');

    const updated: Invoice = {
      ...invoices[index],
      status: 'paid',
      paymentMethod,
    };

    invoices[index] = updated;
    mockStorage.setInvoices([...invoices]);
    return updated;
  },
};
