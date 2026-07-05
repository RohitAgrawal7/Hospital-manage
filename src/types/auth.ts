export type PlanId = 'basic' | 'standard' | 'professional' | 'enterprise';

export interface SubscriptionPlan {
  id: PlanId;
  name: string;
  price: number;
  duration: string;
  features: string[];
  popular?: boolean;
}

export interface DoctorAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  specialty: string;
  clinic: string;
  planId: PlanId;
  planPrice: number;
  paymentStatus: 'paid' | 'pending';
  registeredAt: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  specialty: string;
  clinic: string;
}

export interface AuthSession {
  doctorId: string;
  email: string;
  name: string;
  planId: PlanId;
}
