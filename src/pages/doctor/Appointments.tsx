import { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import StatCard, { PageHeader, SearchBar, DataTable, StatusBadge } from '../../components/ui';
import { appointments, formatCurrency } from '../../data/mockData';
import type { Appointment } from '../../types';

const today = '2026-07-02';

export default function AppointmentsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  const filtered = useMemo(() => {
    return appointments.filter((a) => {
      const matchesSearch =
        a.patientName.toLowerCase().includes(search.toLowerCase()) ||
        a.type.toLowerCase().includes(search.toLowerCase()) ||
        a.id.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
      const matchesDate =
        dateFilter === 'all' ||
        (dateFilter === 'today' && a.date === today) ||
        (dateFilter === 'upcoming' && a.date >= today);
      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [search, statusFilter, dateFilter]);

  const todayCount = appointments.filter((a) => a.date === today).length;
  const completedCount = appointments.filter((a) => a.status === 'completed').length;
  const scheduledCount = appointments.filter((a) => a.status === 'scheduled').length;

  const columns = [
    {
      key: 'id',
      header: 'ID',
      render: (row: Appointment) => <span className="font-mono text-xs text-slate-500">{row.id}</span>,
    },
    {
      key: 'patientName',
      header: 'Patient',
      render: (row: Appointment) => (
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
            {row.patientName.split(' ').map((n) => n[0]).join('')}
          </div>
          <p className="font-medium text-slate-900">{row.patientName}</p>
        </div>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      render: (row: Appointment) =>
        new Date(row.date + 'T00:00:00').toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }),
    },
    { key: 'time', header: 'Time' },
    { key: 'type', header: 'Type' },
    { key: 'notes', header: 'Notes' },
    {
      key: 'fee',
      header: 'Fee',
      render: (row: Appointment) => (
        <span className="font-medium">{formatCurrency(row.fee)}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: Appointment) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Appointments"
        subtitle={`${appointments.length} total appointments`}
        action={
          <button className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700">
            <Plus className="h-4 w-4" />
            New Appointment
          </button>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="Today" value={todayCount} subtitle="Appointments today" icon={Plus} iconBg="bg-blue-50" iconColor="text-blue-600" />
        <StatCard title="Completed" value={completedCount} subtitle="Finished visits" icon={Plus} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
        <StatCard title="Scheduled" value={scheduledCount} subtitle="Upcoming visits" icon={Plus} iconBg="bg-violet-50" iconColor="text-violet-600" />
      </div>

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} placeholder="Search appointments..." />
        </div>
        <div className="flex flex-wrap gap-2">
          {(['all', 'today', 'upcoming'] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDateFilter(d)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                dateFilter === d ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {d}
            </button>
          ))}
          <div className="mx-1 hidden h-6 w-px bg-slate-200 lg:block" />
          {(['all', 'scheduled', 'in-progress', 'completed', 'cancelled'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                statusFilter === s ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {s.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      <DataTable columns={columns} data={filtered} keyField="id" />
    </div>
  );
}
