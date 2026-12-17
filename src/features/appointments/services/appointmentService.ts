import { Appointment, AppointmentStatus, ConsultationType } from '../../../mocks/mockData';
import { mockStorage } from '../../../mocks/mockStorage';

export interface CreateAppointmentDTO {
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatarUrl: string;
  date: string;
  time: string;
  type: ConsultationType;
  patientId: string;
  patientName: string;
  patientAge?: number;
  patientGender?: 'male' | 'female' | 'other';
  reason: string;
  roomNumber: string;
}

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const appointmentService = {
  async getAppointments(patientId?: string): Promise<Appointment[]> {
    await delay(150);
    const appointments = mockStorage.getAppointments();
    if (patientId) {
      return appointments.filter((apt) => apt.patientId === patientId);
    }
    return appointments;
  },

  async getUpcomingAppointment(patientId?: string): Promise<Appointment | null> {
    const appointments = await this.getAppointments(patientId);
    return appointments.find((apt) => apt.status === 'confirmed' || apt.status === 'checked_in') || null;
  },

  async createAppointment(dto: CreateAppointmentDTO): Promise<Appointment> {
    await delay(300);
    const appointments = mockStorage.getAppointments();
    const tokenLetter = dto.doctorSpecialty.charAt(0).toUpperCase();
    const tokenNum = String(Math.floor(Math.random() * 80) + 10);
    const tokenNumber = `${tokenLetter}-${tokenNum}`;

    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      patientId: dto.patientId,
      patientName: dto.patientName,
      patientAge: dto.patientAge || 32,
      patientGender: dto.patientGender || 'male',
      doctorId: dto.doctorId,
      doctorName: dto.doctorName,
      doctorSpecialty: dto.doctorSpecialty,
      doctorAvatarUrl: dto.doctorAvatarUrl,
      date: dto.date,
      time: dto.time,
      type: dto.type,
      status: 'confirmed',
      tokenNumber,
      reason: dto.reason,
      roomNumber: dto.roomNumber,
    };

    const updated = [newAppointment, ...appointments];
    mockStorage.setAppointments(updated);
    return newAppointment;
  },

  async rescheduleAppointment(id: string, date: string, time: string): Promise<Appointment> {
    await delay(250);
    const appointments = mockStorage.getAppointments();
    const index = appointments.findIndex((apt) => apt.id === id);
    if (index === -1) throw new Error('Appointment not found');

    const updatedAppointment: Appointment = {
      ...appointments[index],
      date,
      time,
      status: 'confirmed',
    };

    appointments[index] = updatedAppointment;
    mockStorage.setAppointments([...appointments]);
    return updatedAppointment;
  },

  async cancelAppointment(id: string, reason?: string): Promise<Appointment> {
    await delay(200);
    const appointments = mockStorage.getAppointments();
    const index = appointments.findIndex((apt) => apt.id === id);
    if (index === -1) throw new Error('Appointment not found');

    const updatedAppointment: Appointment = {
      ...appointments[index],
      status: 'cancelled',
      reason: reason ? `${appointments[index].reason} (Cancelled: ${reason})` : appointments[index].reason,
    };

    appointments[index] = updatedAppointment;
    mockStorage.setAppointments([...appointments]);
    return updatedAppointment;
  },

  async checkInAppointment(id: string): Promise<Appointment> {
    await delay(200);
    const appointments = mockStorage.getAppointments();
    const index = appointments.findIndex((apt) => apt.id === id);
    if (index === -1) throw new Error('Appointment not found');

    const updatedAppointment: Appointment = {
      ...appointments[index],
      status: 'checked_in',
    };

    appointments[index] = updatedAppointment;
    mockStorage.setAppointments([...appointments]);
    return updatedAppointment;
  },
};
