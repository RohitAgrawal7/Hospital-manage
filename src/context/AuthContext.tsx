import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { AuthSession, DoctorAccount, PlanId, RegisterFormData } from '../types/auth';
import { getPlanById } from '../data/plans';

const DOCTORS_KEY = 'hsp_doctors';
const SESSION_KEY = 'hsp_session';

interface AuthContextType {
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  registerDoctor: (
    form: RegisterFormData,
    planId: PlanId,
  ) => Promise<{ success: boolean; error?: string; doctorId?: string }>;
  completePayment: (doctorId: string) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | null>(null);

function getDoctors(): DoctorAccount[] {
  try {
    const raw = localStorage.getItem(DOCTORS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveDoctors(doctors: DoctorAccount[]) {
  localStorage.setItem(DOCTORS_KEY, JSON.stringify(doctors));
}

function getSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(session: AuthSession | null) {
  if (session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setSession(getSession());
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const doctors = getDoctors();
    const doctor = doctors.find(
      (d) => d.email.toLowerCase() === email.toLowerCase() && d.password === password,
    );

    if (!doctor) {
      return { success: false, error: 'Invalid email or password' };
    }

    if (doctor.paymentStatus !== 'paid') {
      return { success: false, error: 'Payment not completed. Please finish registration.' };
    }

    const newSession: AuthSession = {
      doctorId: doctor.id,
      email: doctor.email,
      name: doctor.name,
      planId: doctor.planId,
    };

    saveSession(newSession);
    setSession(newSession);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    saveSession(null);
    setSession(null);
  }, []);

  const registerDoctor = useCallback(async (form: RegisterFormData, planId: PlanId) => {
    const doctors = getDoctors();

    if (doctors.some((d) => d.email.toLowerCase() === form.email.toLowerCase())) {
      return { success: false, error: 'An account with this email already exists' };
    }

    const plan = getPlanById(planId);
    if (!plan) {
      return { success: false, error: 'Invalid plan selected' };
    }

    const doctor: DoctorAccount = {
      id: `DOC-${Date.now()}`,
      name: form.name,
      email: form.email.toLowerCase(),
      password: form.password,
      phone: form.phone,
      specialty: form.specialty,
      clinic: form.clinic,
      planId,
      planPrice: plan.price,
      paymentStatus: 'pending',
      registeredAt: new Date().toISOString(),
    };

    doctors.push(doctor);
    saveDoctors(doctors);
    return { success: true, doctorId: doctor.id };
  }, []);

  const completePayment = useCallback(async (doctorId: string) => {
    const doctors = getDoctors();
    const index = doctors.findIndex((d) => d.id === doctorId);

    if (index === -1) {
      return { success: false, error: 'Doctor account not found' };
    }

    doctors[index] = { ...doctors[index], paymentStatus: 'paid' };
    saveDoctors(doctors);
    return { success: true };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated: !!session,
        isLoading,
        login,
        logout,
        registerDoctor,
        completePayment,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
