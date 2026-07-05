import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope } from 'lucide-react';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen">
      {/* Left Panel */}
      <div className="hidden w-1/2 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div>
          <Link to="/" className="flex items-center gap-3 text-white">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <Stethoscope className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xl font-bold">HSP-MNG</p>
              <p className="text-sm text-emerald-100">Hospital Management System</p>
            </div>
          </Link>
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl font-bold leading-tight text-white">
            Manage your clinic smarter, not harder.
          </h2>
          <p className="text-lg text-emerald-100">
            Patients, appointments, medicines, payments — all in one doctor portal.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {['Patient Records', 'Appointments', 'Medicine Stock', 'Payment Tracking'].map(
              (item) => (
                <div
                  key={item}
                  className="rounded-xl bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur-sm"
                >
                  {item}
                </div>
              ),
            )}
          </div>
        </div>

        <p className="text-sm text-emerald-200/70">
          &copy; 2026 HSP-MNG. All rights reserved.
        </p>
      </div>

      {/* Right Panel */}
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500">
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900">HSP-MNG</span>
            </Link>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
            {subtitle && <p className="mt-2 text-sm text-slate-500">{subtitle}</p>}
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
