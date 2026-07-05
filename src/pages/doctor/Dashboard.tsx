import { Link } from 'react-router-dom';
import {
  Users,
  CalendarDays,
  CreditCard,
  Pill,
  DollarSign,
  TrendingUp,
  Clock,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import StatCard, { StatusBadge } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import {
  getDashboardStats,
  appointments,
  payments,
  calendarEvents,
  formatCurrency,
  formatDate,
} from '../../data/mockData';

const today = '2026-07-02';

export default function Dashboard() {
  const { session } = useAuth();
  const stats = getDashboardStats();
  const todayAppts = appointments.filter((a) => a.date === today);
  const todayPayments = payments.filter((p) => p.date === today);
  const todayEvents = calendarEvents.filter((e) => e.date === today);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white shadow-lg">
        <div className="relative z-10">
          <h1 className="text-2xl font-bold">Good Morning, {session?.name ?? 'Doctor'}!</h1>
          <p className="mt-1 text-emerald-100">
            You have {stats.todayAppointments} appointments today and {stats.pendingPayments} pending payments.
          </p>
        </div>
        <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-white/10" />
        <div className="absolute -bottom-8 right-20 h-24 w-24 rounded-full bg-white/5" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Patients"
          value={stats.totalPatients}
          subtitle="Active patients"
          icon={Users}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
          trend={{ value: '+2 this week', positive: true }}
        />
        <StatCard
          title="Today's Appointments"
          value={stats.todayAppointments}
          subtitle={`${stats.completedAppointments} completed`}
          icon={CalendarDays}
          iconBg="bg-violet-50"
          iconColor="text-violet-600"
        />
        <StatCard
          title="Pending Payments"
          value={stats.pendingPayments}
          subtitle="Requires attention"
          icon={CreditCard}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />
        <StatCard
          title="Low Stock Medicines"
          value={stats.lowStockMedicines}
          subtitle="Need restocking"
          icon={Pill}
          iconBg="bg-red-50"
          iconColor="text-red-600"
        />
      </div>

      {/* Today's Business */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
              <DollarSign className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Today's Business</h2>
              <p className="text-sm text-slate-500">{formatDate(today)}</p>
            </div>
          </div>
          <Link
            to="/doctor/payments"
            className="flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <TrendingUp className="h-4 w-4" />
              Total Revenue
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">{formatCurrency(stats.todayRevenue)}</p>
            <p className="mt-1 text-xs text-slate-400">From {stats.todayAppointments} appointments</p>
          </div>
          <div className="rounded-xl bg-emerald-50 p-4">
            <div className="flex items-center gap-2 text-sm text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
              Amount Collected
            </div>
            <p className="mt-2 text-2xl font-bold text-emerald-700">{formatCurrency(stats.todayPaid)}</p>
            <p className="mt-1 text-xs text-emerald-500">
              {stats.todayRevenue > 0
                ? `${Math.round((stats.todayPaid / stats.todayRevenue) * 100)}% collected`
                : 'No revenue yet'}
            </p>
          </div>
          <div className="rounded-xl bg-amber-50 p-4">
            <div className="flex items-center gap-2 text-sm text-amber-600">
              <Clock className="h-4 w-4" />
              Pending Amount
            </div>
            <p className="mt-2 text-2xl font-bold text-amber-700">{formatCurrency(stats.todayPending)}</p>
            <p className="mt-1 text-xs text-amber-500">Awaiting payment</p>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Today's Appointments */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h3 className="font-semibold text-slate-900">Today's Appointments</h3>
            <Link to="/doctor/appointments" className="text-sm text-emerald-600 hover:text-emerald-700">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {todayAppts.map((appt) => (
              <div key={appt.id} className="flex items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                    {appt.patientName.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{appt.patientName}</p>
                    <p className="text-xs text-slate-400">{appt.time} · {appt.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <StatusBadge status={appt.status} />
                  <p className="mt-1 text-xs font-medium text-slate-600">{formatCurrency(appt.fee)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h3 className="font-semibold text-slate-900">Today's Schedule</h3>
            <Link to="/doctor/calendar" className="text-sm text-emerald-600 hover:text-emerald-700">
              View calendar
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {todayEvents.map((event) => (
              <div key={event.id} className="flex items-center gap-3 px-5 py-3.5">
                <div className={`h-10 w-1 rounded-full ${event.color}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">{event.title}</p>
                  <p className="text-xs text-slate-400">
                    {event.startTime} - {event.endTime}
                    {event.patientName && ` · ${event.patientName}`}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs capitalize text-slate-500">
                  {event.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Payments */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h3 className="font-semibold text-slate-900">Today's Payments</h3>
          <Link to="/doctor/payments" className="text-sm text-emerald-600 hover:text-emerald-700">
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80">
                <th className="px-5 py-3 text-xs font-semibold uppercase text-slate-500">Patient</th>
                <th className="px-5 py-3 text-xs font-semibold uppercase text-slate-500">Description</th>
                <th className="px-5 py-3 text-xs font-semibold uppercase text-slate-500">Amount</th>
                <th className="px-5 py-3 text-xs font-semibold uppercase text-slate-500">Paid</th>
                <th className="px-5 py-3 text-xs font-semibold uppercase text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {todayPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3 font-medium text-slate-900">{payment.patientName}</td>
                  <td className="px-5 py-3 text-slate-600">{payment.description}</td>
                  <td className="px-5 py-3 text-slate-600">{formatCurrency(payment.amount)}</td>
                  <td className="px-5 py-3 text-slate-600">{formatCurrency(payment.paidAmount)}</td>
                  <td className="px-5 py-3"><StatusBadge status={payment.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
