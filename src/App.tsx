import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute, { PublicOnlyRoute } from './components/auth/ProtectedRoute';
import DoctorLayout from './components/layout/DoctorLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/doctor/Dashboard';
import Patients from './pages/doctor/Patients';
import Medicines from './pages/doctor/Medicines';
import Appointments from './pages/doctor/Appointments';
import Calendar from './pages/doctor/Calendar';
import Payments from './pages/doctor/Payments';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route
            path="/login"
            element={
              <PublicOnlyRoute>
                <Login />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicOnlyRoute>
                <Register />
              </PublicOnlyRoute>
            }
          />

          <Route
            path="/doctor"
            element={
              <ProtectedRoute>
                <DoctorLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="patients" element={<Patients />} />
            <Route path="medicines" element={<Medicines />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="payments" element={<Payments />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
