import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const pageTitles: Record<string, string> = {
  '/doctor': 'Dashboard',
  '/doctor/patients': 'Patients',
  '/doctor/medicines': 'Medicines',
  '/doctor/appointments': 'Appointments',
  '/doctor/calendar': 'Calendar',
  '/doctor/payments': 'Payments',
};

export default function DoctorLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const title = pageTitles[location.pathname] ?? 'Dashboard';

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div
        className={`transition-all duration-300 ${collapsed ? 'ml-[72px]' : 'ml-64'}`}
      >
        <Header title={title} />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
