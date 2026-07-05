import type { SubscriptionPlan } from '../types/auth';

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 499,
    duration: 'month',
    features: [
      'Up to 50 patients',
      'Appointment scheduling',
      'Basic dashboard',
      'Email support',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 999,
    duration: 'month',
    popular: true,
    features: [
      'Up to 200 patients',
      'Medicine inventory',
      'Payment tracking',
      'Calendar view',
      'Priority support',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 1499,
    duration: 'month',
    features: [
      'Unlimited patients',
      'Full analytics',
      'Multi-clinic support',
      'SMS reminders',
      '24/7 support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 7999,
    duration: 'month',
    features: [
      'Everything in Professional',
      'Custom integrations',
      'Dedicated account manager',
      'API access',
      'Staff accounts (up to 20)',
      'On-site training',
    ],
  },
];

export function getPlanById(id: string) {
  return subscriptionPlans.find((p) => p.id === id);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
