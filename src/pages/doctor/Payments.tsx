import { useState, useMemo } from 'react';
import {
  DollarSign,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import StatCard, { PageHeader, SearchBar, DataTable, StatusBadge } from '../../components/ui';
import { payments, formatCurrency } from '../../data/mockData';
import type { Payment } from '../../types';

const today = '2026-07-02';

export default function PaymentsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = useMemo(() => {
    return payments.filter((p) => {
      const matchesSearch =
        p.patientName.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.id.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalPaid = payments.reduce((sum, p) => sum + p.paidAmount, 0);
  const totalPending = payments.reduce((sum, p) => sum + (p.amount - p.paidAmount), 0);

  const todayPayments = payments.filter((p) => p.date === today);
  const todayRevenue = todayPayments.reduce((sum, p) => sum + p.amount, 0);
  const todayCollected = todayPayments.reduce((sum, p) => sum + p.paidAmount, 0);
  const todayOutstanding = todayPayments.reduce((sum, p) => sum + (p.amount - p.paidAmount), 0);

  const columns = [
    {
      key: 'id',
      header: 'ID',
      render: (row: Payment) => <span className="font-mono text-xs text-slate-500">{row.id}</span>,
    },
    {
      key: 'patientName',
      header: 'Patient',
      render: (row: Payment) => (
        <p className="font-medium text-slate-900">{row.patientName}</p>
      ),
    },
    { key: 'description', header: 'Description' },
    {
      key: 'date',
      header: 'Date',
      render: (row: Payment) =>
        new Date(row.date + 'T00:00:00').toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (row: Payment) => (
        <span className="font-medium">{formatCurrency(row.amount)}</span>
      ),
    },
    {
      key: 'paidAmount',
      header: 'Paid',
      render: (row: Payment) => formatCurrency(row.paidAmount),
    },
    {
      key: 'balance',
      header: 'Balance',
      render: (row: Payment) => {
        const balance = row.amount - row.paidAmount;
        return (
          <span className={balance > 0 ? 'font-medium text-amber-600' : 'text-emerald-600'}>
            {formatCurrency(balance)}
          </span>
        );
      },
    },
    { key: 'method', header: 'Method' },
    {
      key: 'status',
      header: 'Status',
      render: (row: Payment) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Payment Status"
        subtitle="Track all payments and billing"
      />

      {/* Today's Business Summary */}
      <div className="mb-6 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-5">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-emerald-700">
          Today's Business Summary
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm text-emerald-600">Total Billed</p>
            <p className="text-2xl font-bold text-emerald-900">{formatCurrency(todayRevenue)}</p>
          </div>
          <div>
            <p className="text-sm text-emerald-600">Collected</p>
            <p className="text-2xl font-bold text-emerald-900">{formatCurrency(todayCollected)}</p>
          </div>
          <div>
            <p className="text-sm text-emerald-600">Outstanding</p>
            <p className="text-2xl font-bold text-amber-700">{formatCurrency(todayOutstanding)}</p>
          </div>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Amount"
          value={formatCurrency(totalAmount)}
          subtitle="All time billing"
          icon={DollarSign}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />
        <StatCard
          title="Total Collected"
          value={formatCurrency(totalPaid)}
          subtitle={`${Math.round((totalPaid / totalAmount) * 100)}% collection rate`}
          icon={CheckCircle2}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />
        <StatCard
          title="Pending Amount"
          value={formatCurrency(totalPending)}
          subtitle="Awaiting payment"
          icon={Clock}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />
        <StatCard
          title="Overdue"
          value={payments.filter((p) => p.status === 'overdue').length}
          subtitle="Requires follow-up"
          icon={AlertCircle}
          iconBg="bg-red-50"
          iconColor="text-red-600"
        />
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} placeholder="Search payments..." />
        </div>
        <div className="flex flex-wrap gap-2">
          {(['all', 'paid', 'pending', 'partial', 'overdue'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                statusFilter === s
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <DataTable columns={columns} data={filtered} keyField="id" />
    </div>
  );
}
