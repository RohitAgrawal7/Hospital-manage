import type {
  Patient,
  Medicine,
  Appointment,
  Payment,
  CalendarEvent,
  DashboardStats,
} from '../types';

export const doctorInfo = {
  name: 'Dr. Sarah Mitchell',
  specialty: 'General Physician',
  email: 'sarah.mitchell@hsp-mng.com',
  phone: '+1 (555) 234-5678',
  avatar: 'SM',
  clinic: 'City Health Clinic',
};

export const patients: Patient[] = [
  { id: 'P001', name: 'John Anderson', age: 45, gender: 'male', phone: '+1 555-0101', email: 'john.a@email.com', bloodGroup: 'A+', condition: 'Hypertension', lastVisit: '2026-07-01', status: 'active' },
  { id: 'P002', name: 'Emily Roberts', age: 32, gender: 'female', phone: '+1 555-0102', email: 'emily.r@email.com', bloodGroup: 'O-', condition: 'Diabetes Type 2', lastVisit: '2026-06-28', status: 'active' },
  { id: 'P003', name: 'Michael Chen', age: 58, gender: 'male', phone: '+1 555-0103', email: 'michael.c@email.com', bloodGroup: 'B+', condition: 'Arthritis', lastVisit: '2026-06-30', status: 'active' },
  { id: 'P004', name: 'Sarah Williams', age: 27, gender: 'female', phone: '+1 555-0104', email: 'sarah.w@email.com', bloodGroup: 'AB+', condition: 'Asthma', lastVisit: '2026-07-02', status: 'active' },
  { id: 'P005', name: 'David Thompson', age: 63, gender: 'male', phone: '+1 555-0105', email: 'david.t@email.com', bloodGroup: 'O+', condition: 'Heart Disease', lastVisit: '2026-06-25', status: 'active' },
  { id: 'P006', name: 'Lisa Martinez', age: 41, gender: 'female', phone: '+1 555-0106', email: 'lisa.m@email.com', bloodGroup: 'A-', condition: 'Migraine', lastVisit: '2026-06-20', status: 'inactive' },
  { id: 'P007', name: 'James Wilson', age: 35, gender: 'male', phone: '+1 555-0107', email: 'james.w@email.com', bloodGroup: 'B-', condition: 'Back Pain', lastVisit: '2026-07-02', status: 'active' },
  { id: 'P008', name: 'Anna Garcia', age: 52, gender: 'female', phone: '+1 555-0108', email: 'anna.g@email.com', bloodGroup: 'O+', condition: 'Thyroid', lastVisit: '2026-06-29', status: 'active' },
];

export const medicines: Medicine[] = [
  { id: 'M001', name: 'Amoxicillin 500mg', category: 'Antibiotic', dosage: '500mg', stock: 450, unit: 'tablets', price: 12.5, expiryDate: '2027-03-15', manufacturer: 'PharmaCorp', status: 'in-stock' },
  { id: 'M002', name: 'Metformin 850mg', category: 'Diabetes', dosage: '850mg', stock: 28, unit: 'tablets', price: 8.0, expiryDate: '2026-12-01', manufacturer: 'MediLife', status: 'low-stock' },
  { id: 'M003', name: 'Lisinopril 10mg', category: 'Cardiovascular', dosage: '10mg', stock: 320, unit: 'tablets', price: 15.0, expiryDate: '2027-06-20', manufacturer: 'HeartCare', status: 'in-stock' },
  { id: 'M004', name: 'Ibuprofen 400mg', category: 'Pain Relief', dosage: '400mg', stock: 0, unit: 'tablets', price: 5.5, expiryDate: '2026-08-10', manufacturer: 'PainFree Inc', status: 'out-of-stock' },
  { id: 'M005', name: 'Albuterol Inhaler', category: 'Respiratory', dosage: '90mcg', stock: 85, unit: 'units', price: 45.0, expiryDate: '2027-01-30', manufacturer: 'BreathEasy', status: 'in-stock' },
  { id: 'M006', name: 'Atorvastatin 20mg', category: 'Cardiovascular', dosage: '20mg', stock: 15, unit: 'tablets', price: 22.0, expiryDate: '2026-11-05', manufacturer: 'HeartCare', status: 'low-stock' },
  { id: 'M007', name: 'Omeprazole 20mg', category: 'Gastro', dosage: '20mg', stock: 200, unit: 'capsules', price: 10.0, expiryDate: '2027-04-18', manufacturer: 'GastroMed', status: 'in-stock' },
  { id: 'M008', name: 'Levothyroxine 50mcg', category: 'Thyroid', dosage: '50mcg', stock: 180, unit: 'tablets', price: 18.0, expiryDate: '2027-02-28', manufacturer: 'ThyroidPlus', status: 'in-stock' },
];

const today = '2026-07-02';

export const appointments: Appointment[] = [
  { id: 'A001', patientId: 'P001', patientName: 'John Anderson', date: today, time: '09:00', type: 'Follow-up', status: 'completed', notes: 'Blood pressure check', fee: 150 },
  { id: 'A002', patientId: 'P004', patientName: 'Sarah Williams', date: today, time: '10:30', type: 'Consultation', status: 'in-progress', notes: 'Asthma review', fee: 200 },
  { id: 'A003', patientId: 'P007', patientName: 'James Wilson', date: today, time: '11:30', type: 'New Patient', status: 'scheduled', notes: 'Back pain assessment', fee: 250 },
  { id: 'A004', patientId: 'P002', patientName: 'Emily Roberts', date: today, time: '14:00', type: 'Follow-up', status: 'scheduled', notes: 'Diabetes monitoring', fee: 150 },
  { id: 'A005', patientId: 'P003', patientName: 'Michael Chen', date: today, time: '15:30', type: 'Consultation', status: 'scheduled', notes: 'Arthritis treatment', fee: 200 },
  { id: 'A006', patientId: 'P005', patientName: 'David Thompson', date: '2026-07-03', time: '09:30', type: 'Follow-up', status: 'scheduled', notes: 'Heart checkup', fee: 175 },
  { id: 'A007', patientId: 'P008', patientName: 'Anna Garcia', date: '2026-07-03', time: '11:00', type: 'Consultation', status: 'scheduled', notes: 'Thyroid review', fee: 200 },
  { id: 'A008', patientId: 'P006', patientName: 'Lisa Martinez', date: '2026-06-30', time: '10:00', type: 'Consultation', status: 'cancelled', notes: 'Patient rescheduled', fee: 200 },
];

export const payments: Payment[] = [
  { id: 'PY001', patientId: 'P001', patientName: 'John Anderson', appointmentId: 'A001', amount: 150, paidAmount: 150, status: 'paid', method: 'Card', date: today, description: 'Follow-up consultation' },
  { id: 'PY002', patientId: 'P004', patientName: 'Sarah Williams', appointmentId: 'A002', amount: 200, paidAmount: 100, status: 'partial', method: 'Cash', date: today, description: 'Asthma review' },
  { id: 'PY003', patientId: 'P007', patientName: 'James Wilson', appointmentId: 'A003', amount: 250, paidAmount: 0, status: 'pending', method: '-', date: today, description: 'New patient consultation' },
  { id: 'PY004', patientId: 'P002', patientName: 'Emily Roberts', appointmentId: 'A004', amount: 150, paidAmount: 0, status: 'pending', method: '-', date: today, description: 'Diabetes monitoring' },
  { id: 'PY005', patientId: 'P003', patientName: 'Michael Chen', appointmentId: 'A005', amount: 200, paidAmount: 0, status: 'pending', method: '-', date: today, description: 'Arthritis treatment' },
  { id: 'PY006', patientId: 'P005', patientName: 'David Thompson', appointmentId: 'A006', amount: 175, paidAmount: 0, status: 'pending', method: '-', date: '2026-07-03', description: 'Heart checkup' },
  { id: 'PY007', patientId: 'P008', patientName: 'Anna Garcia', appointmentId: 'A007', amount: 200, paidAmount: 200, status: 'paid', method: 'Insurance', date: '2026-06-29', description: 'Thyroid review' },
  { id: 'PY008', patientId: 'P006', patientName: 'Lisa Martinez', appointmentId: 'A008', amount: 200, paidAmount: 0, status: 'overdue', method: '-', date: '2026-06-30', description: 'Cancelled appointment fee' },
];

export const calendarEvents: CalendarEvent[] = [
  { id: 'C001', title: 'Morning Rounds', date: today, startTime: '08:00', endTime: '08:45', type: 'meeting', color: 'bg-blue-500' },
  { id: 'C002', title: 'John Anderson - Follow-up', date: today, startTime: '09:00', endTime: '09:30', type: 'appointment', patientName: 'John Anderson', color: 'bg-emerald-500' },
  { id: 'C003', title: 'Sarah Williams - Consultation', date: today, startTime: '10:30', endTime: '11:00', type: 'appointment', patientName: 'Sarah Williams', color: 'bg-emerald-500' },
  { id: 'C004', title: 'Lunch Break', date: today, startTime: '12:00', endTime: '13:00', type: 'break', color: 'bg-gray-400' },
  { id: 'C005', title: 'James Wilson - New Patient', date: today, startTime: '11:30', endTime: '12:00', type: 'appointment', patientName: 'James Wilson', color: 'bg-emerald-500' },
  { id: 'C006', title: 'Emily Roberts - Follow-up', date: today, startTime: '14:00', endTime: '14:30', type: 'appointment', patientName: 'Emily Roberts', color: 'bg-emerald-500' },
  { id: 'C007', title: 'Staff Meeting', date: today, startTime: '16:30', endTime: '17:00', type: 'meeting', color: 'bg-blue-500' },
  { id: 'C008', title: 'Michael Chen - Consultation', date: today, startTime: '15:30', endTime: '16:00', type: 'appointment', patientName: 'Michael Chen', color: 'bg-emerald-500' },
  { id: 'C009', title: 'David Thompson - Heart Checkup', date: '2026-07-03', startTime: '09:30', endTime: '10:15', type: 'appointment', patientName: 'David Thompson', color: 'bg-emerald-500' },
  { id: 'C010', title: 'Anna Garcia - Thyroid Review', date: '2026-07-03', startTime: '11:00', endTime: '11:45', type: 'appointment', patientName: 'Anna Garcia', color: 'bg-emerald-500' },
];

export function getDashboardStats(): DashboardStats {
  const todayAppts = appointments.filter((a) => a.date === today);
  const todayPayments = payments.filter((p) => p.date === today);

  return {
    totalPatients: patients.filter((p) => p.status === 'active').length,
    todayAppointments: todayAppts.length,
    pendingPayments: payments.filter((p) => p.status === 'pending' || p.status === 'partial' || p.status === 'overdue').length,
    lowStockMedicines: medicines.filter((m) => m.status === 'low-stock' || m.status === 'out-of-stock').length,
    todayRevenue: todayAppts.reduce((sum, a) => sum + a.fee, 0),
    todayPaid: todayPayments.reduce((sum, p) => sum + p.paidAmount, 0),
    todayPending: todayPayments.reduce((sum, p) => sum + (p.amount - p.paidAmount), 0),
    completedAppointments: todayAppts.filter((a) => a.status === 'completed').length,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
