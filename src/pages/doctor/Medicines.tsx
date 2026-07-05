import { useState, useMemo } from 'react';
import { Plus, AlertTriangle } from 'lucide-react';
import StatCard, { PageHeader, SearchBar, DataTable, StatusBadge } from '../../components/ui';
import { medicines, formatCurrency } from '../../data/mockData';
import type { Medicine } from '../../types';

export default function Medicines() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = useMemo(
    () => ['all', ...new Set(medicines.map((m) => m.category))],
    [],
  );

  const filtered = useMemo(() => {
    return medicines.filter((m) => {
      const matchesSearch =
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.category.toLowerCase().includes(search.toLowerCase()) ||
        m.manufacturer.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || m.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [search, categoryFilter]);

  const inStock = medicines.filter((m) => m.status === 'in-stock').length;
  const lowStock = medicines.filter((m) => m.status === 'low-stock').length;
  const outOfStock = medicines.filter((m) => m.status === 'out-of-stock').length;

  const columns = [
    {
      key: 'id',
      header: 'ID',
      render: (row: Medicine) => <span className="font-mono text-xs text-slate-500">{row.id}</span>,
    },
    {
      key: 'name',
      header: 'Medicine',
      render: (row: Medicine) => (
        <div>
          <p className="font-medium text-slate-900">{row.name}</p>
          <p className="text-xs text-slate-400">{row.manufacturer}</p>
        </div>
      ),
    },
    { key: 'category', header: 'Category' },
    { key: 'dosage', header: 'Dosage' },
    {
      key: 'stock',
      header: 'Stock',
      render: (row: Medicine) => (
        <span className={row.stock <= 20 ? 'font-semibold text-red-600' : ''}>
          {row.stock} {row.unit}
        </span>
      ),
    },
    {
      key: 'price',
      header: 'Price',
      render: (row: Medicine) => formatCurrency(row.price),
    },
    {
      key: 'expiryDate',
      header: 'Expiry',
      render: (row: Medicine) =>
        new Date(row.expiryDate + 'T00:00:00').toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: Medicine) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Medicine Inventory"
        subtitle={`${medicines.length} medicines in inventory`}
        action={
          <button className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700">
            <Plus className="h-4 w-4" />
            Add Medicine
          </button>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="In Stock" value={inStock} icon={Plus} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
        <StatCard title="Low Stock" value={lowStock} icon={AlertTriangle} iconBg="bg-amber-50" iconColor="text-amber-600" />
        <StatCard title="Out of Stock" value={outOfStock} icon={AlertTriangle} iconBg="bg-red-50" iconColor="text-red-600" />
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} placeholder="Search medicines..." />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'All Categories' : cat}
            </option>
          ))}
        </select>
      </div>

      <DataTable columns={columns} data={filtered} keyField="id" />
    </div>
  );
}
