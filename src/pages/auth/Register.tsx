import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Lock,
  Phone,
  Building2,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Check,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';
import AuthLayout from '../../components/auth/AuthLayout';
import { useAuth } from '../../context/AuthContext';
import { subscriptionPlans, formatINR, getPlanById } from '../../data/plans';
import type { PlanId, RegisterFormData } from '../../types/auth';

type Step = 'details' | 'plan' | 'payment' | 'success';

const STEPS: { key: Step; label: string }[] = [
  { key: 'details', label: 'Account' },
  { key: 'plan', label: 'Plan' },
  { key: 'payment', label: 'Payment' },
  { key: 'success', label: 'Done' },
];

const initialForm: RegisterFormData = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  specialty: '',
  clinic: '',
};

export default function Register() {
  const [step, setStep] = useState<Step>('details');
  const [form, setForm] = useState<RegisterFormData>(initialForm);
  const [selectedPlan, setSelectedPlan] = useState<PlanId | null>(null);
  const [doctorId, setDoctorId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const { registerDoctor, completePayment } = useAuth();
  const navigate = useNavigate();

  const updateForm = (field: keyof RegisterFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validateDetails = () => {
    if (!form.name || !form.email || !form.password || !form.phone || !form.specialty || !form.clinic) {
      setError('Please fill in all required fields');
      return false;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    return true;
  };

  const handleDetailsSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (validateDetails()) setStep('plan');
  };

  const handlePlanSelect = (planId: PlanId) => {
    setSelectedPlan(planId);
    setError('');
  };

  const handlePlanContinue = async () => {
    if (!selectedPlan) {
      setError('Please select a subscription plan');
      return;
    }

    setError('');
    setLoading(true);
    const result = await registerDoctor(form, selectedPlan);
    setLoading(false);

    if (result.success && result.doctorId) {
      setDoctorId(result.doctorId);
      setStep('payment');
    } else {
      setError(result.error ?? 'Registration failed');
    }
  };

  const handlePayment = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!cardNumber || !cardName || !cardExpiry || !cardCvv) {
      setError('Please fill in all payment details');
      return;
    }

    if (cardNumber.replace(/\s/g, '').length < 16) {
      setError('Please enter a valid card number');
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    const result = await completePayment(doctorId);
    setLoading(false);

    if (result.success) {
      setStep('success');
    } else {
      setError(result.error ?? 'Payment failed');
    }
  };

  const handleGoToLogin = () => {
    navigate('/login', {
      state: { message: 'Registration successful! Please sign in with your credentials.' },
    });
  };

  const plan = selectedPlan ? getPlanById(selectedPlan) : null;
  const stepIndex = STEPS.findIndex((s) => s.key === step);

  return (
    <AuthLayout
      title={
        step === 'success'
          ? 'Payment Successful!'
          : step === 'payment'
            ? 'Complete Payment'
            : step === 'plan'
              ? 'Choose Your Plan'
              : 'Doctor Registration'
      }
      subtitle={
        step === 'success'
          ? 'Your account is ready. Sign in to get started.'
          : step === 'payment'
            ? `Pay ${plan ? formatINR(plan.price) : ''} for ${plan?.name ?? ''} plan`
            : step === 'plan'
              ? 'Select a subscription plan that fits your practice'
              : 'Create your doctor account to get started'
      }
    >
      {/* Step Indicator */}
      {step !== 'success' && (
        <div className="mb-8 flex items-center justify-between">
          {STEPS.slice(0, 3).map((s, i) => (
            <div key={s.key} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                    i < stepIndex
                      ? 'bg-emerald-500 text-white'
                      : i === stepIndex
                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                        : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {i < stepIndex ? <Check className="h-4 w-4" /> : i + 1}
                </div>
                <span className="mt-1 text-xs text-slate-500">{s.label}</span>
              </div>
              {i < 2 && (
                <div
                  className={`mx-2 h-0.5 flex-1 ${i < stepIndex ? 'bg-emerald-500' : 'bg-slate-200'}`}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Step 1: Account Details */}
      {step === 'details' && (
        <form onSubmit={handleDetailsSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Full Name *</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={form.name}
                onChange={(e) => updateForm('name', e.target.value)}
                placeholder="Dr. John Smith"
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Email *</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateForm('email', e.target.value)}
                placeholder="doctor@clinic.com"
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Phone *</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateForm('phone', e.target.value)}
                  placeholder="+91 98765..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Specialty *</label>
              <input
                type="text"
                value={form.specialty}
                onChange={(e) => updateForm('specialty', e.target.value)}
                placeholder="General Physician"
                className="w-full rounded-xl border border-slate-200 py-2.5 px-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Clinic Name *</label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={form.clinic}
                onChange={(e) => updateForm('clinic', e.target.value)}
                placeholder="City Health Clinic"
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Password *</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => updateForm('password', e.target.value)}
                placeholder="Min 6 characters"
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-12 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Confirm Password *</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => updateForm('confirmPassword', e.target.value)}
                placeholder="Re-enter password"
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Continue to Plans
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      )}

      {/* Step 2: Plan Selection */}
      {step === 'plan' && (
        <div>
          <div className="space-y-3">
            {subscriptionPlans.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handlePlanSelect(p.id)}
                className={`relative w-full rounded-2xl border-2 p-4 text-left transition-all ${
                  selectedPlan === p.id
                    ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-white hover:border-emerald-300'
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-2.5 right-4 rounded-full bg-emerald-500 px-3 py-0.5 text-xs font-bold text-white">
                    Popular
                  </span>
                )}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{p.name}</p>
                    <ul className="mt-2 space-y-1">
                      {p.features.slice(0, 3).map((f) => (
                        <li key={f} className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Check className="h-3 w-3 text-emerald-500" />
                          {f}
                        </li>
                      ))}
                      {p.features.length > 3 && (
                        <li className="text-xs text-slate-400">+{p.features.length - 3} more</li>
                      )}
                    </ul>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-emerald-600">{formatINR(p.price)}</p>
                    <p className="text-xs text-slate-400">/ {p.duration}</p>
                  </div>
                </div>
                {selectedPlan === p.id && (
                  <div className="absolute right-4 top-4">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500">
                      <Check className="h-3.5 w-3.5 text-white" />
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => setStep('details')}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <button
              type="button"
              onClick={handlePlanContinue}
              disabled={loading || !selectedPlan}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              {loading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  Continue to Payment
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Payment */}
      {step === 'payment' && plan && (
        <div>
          <div className="mb-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Selected Plan</p>
                <p className="font-semibold text-slate-900">{plan.name}</p>
              </div>
              <p className="text-xl font-bold text-emerald-600">{formatINR(plan.price)}</p>
            </div>
          </div>

          <form onSubmit={handlePayment} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Cardholder Name</label>
              <input
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                placeholder="Name on card"
                className="w-full rounded-xl border border-slate-200 py-2.5 px-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Card Number</label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '').slice(0, 16);
                    setCardNumber(val.replace(/(.{4})/g, '$1 ').trim());
                  }}
                  placeholder="1234 5678 9012 3456"
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Expiry</label>
                <input
                  type="text"
                  value={cardExpiry}
                  onChange={(e) => {
                    let val = e.target.value.replace(/\D/g, '').slice(0, 4);
                    if (val.length >= 2) val = val.slice(0, 2) + '/' + val.slice(2);
                    setCardExpiry(val);
                  }}
                  placeholder="MM/YY"
                  className="w-full rounded-xl border border-slate-200 py-2.5 px-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">CVV</label>
                <input
                  type="password"
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                  placeholder="123"
                  className="w-full rounded-xl border border-slate-200 py-2.5 px-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-xs text-emerald-700">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              Your payment is secured with 256-bit SSL encryption (demo mode)
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep('plan')}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Processing...
                  </>
                ) : (
                  <>Pay {formatINR(plan.price)}</>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Step 4: Success */}
      {step === 'success' && plan && (
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
            <Check className="h-10 w-10 text-emerald-600" />
          </div>

          <p className="mb-2 text-lg font-semibold text-slate-900">
            Payment of {formatINR(plan.price)} successful!
          </p>
          <p className="mb-2 text-sm text-slate-500">
            Welcome, {form.name}! Your <strong>{plan.name}</strong> plan is now active.
          </p>
          <p className="mb-8 text-xs text-slate-400">
            Registered email: {form.email}
          </p>

          <button
            onClick={handleGoToLogin}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Go to Login
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {step !== 'success' && (
        <p className="mt-8 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-emerald-600 hover:text-emerald-700">
            Sign In
          </Link>
        </p>
      )}
    </AuthLayout>
  );
}
