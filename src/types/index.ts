export type PaymentStatus = 'paid' | 'pending' | 'partial' | 'overdue';
export type AppointmentStatus = 'scheduled' | 'completed' | 'cancelled' | 'in-progress';
export type Gender = 'male' | 'female' | 'other';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  phone: string;
  email: string;
  bloodGroup: string;
  condition: string;
  lastVisit: string;
  status: 'active' | 'inactive';
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  dosage: string;
  stock: number;
  unit: string;
  price: number;
  expiryDate: string;
  manufacturer: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  type: string;
  status: AppointmentStatus;
  notes: string;
  fee: number;
}

export interface Payment {
  id: string;
  patientId: string;
  patientName: string;
  appointmentId: string;
  amount: number;
  paidAmount: number;
  status: PaymentStatus;
  method: string;
  date: string;
  description: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  type: 'appointment' | 'surgery' | 'meeting' | 'break';
  patientName?: string;
  color: string;
}

export interface DashboardStats {
  totalPatients: number;
  todayAppointments: number;
  pendingPayments: number;
  lowStockMedicines: number;
  todayRevenue: number;
  todayPaid: number;
  todayPending: number;
  completedAppointments: number;
}
