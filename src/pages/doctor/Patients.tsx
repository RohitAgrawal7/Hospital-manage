import { useState, useMemo } from 'react';
import { UserPlus, Filter } from 'lucide-react';
import { PageHeader, SearchBar, DataTable, StatusBadge } from '../../components/ui';
import { patients } from '../../data/mockData';
import type { Patient } from '../../types';

export default function Patients() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  const filtered = useMemo(() => {
    return patients.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.id.toLowerCase().includes(search.toLowerCase()) ||
        p.condition.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const columns = [
    {
      key: 'id',
      header: 'ID',
      render: (row: Patient) => (
        <span className="font-mono text-xs text-slate-500">{row.id}</span>
      ),
    },
    {
      key: 'name',
      header: 'Patient',
      render: (row: Patient) => (
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
            {row.name.split(' ').map((n) => n[0]).join('')}
          </div>
          <div>
            <p className="font-medium text-slate-900">{row.name}</p>
            <p className="text-xs text-slate-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'age', header: 'Age' },
    {
      key: 'gender',
      header: 'Gender',
      render: (row: Patient) => <span className="capitalize">{row.gender}</span>,
    },
    { key: 'bloodGroup', header: 'Blood Group' },
    { key: 'condition', header: 'Condition' },
    { key: 'phone', header: 'Phone' },
    {
      key: 'lastVisit',
      header: 'Last Visit',
      render: (row: Patient) => new Date(row.lastVisit + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: Patient) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Patient Records"
        subtitle={`${patients.length} total patients · ${patients.filter((p) => p.status === 'active').length} active`}
        action={
          <button className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700">
            <UserPlus className="h-4 w-4" />
            Add Patient
          </button>
        }
      />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by name, ID, or condition..." />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-400" />
          {(['all', 'active', 'inactive'] as const).map((s) => (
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
