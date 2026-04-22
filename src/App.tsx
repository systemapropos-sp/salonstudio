import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Stylists from '@/pages/public/Stylists';
import Booking from '@/pages/public/Booking';
import Gallery from '@/pages/public/Gallery';
import { Login, Register } from '@/pages/public/Auth';
import Dashboard from '@/pages/Dashboard';
import ClientDashboard from '@/pages/client/ClientDashboard';
import StylistDashboard from '@/pages/stylist/StylistDashboard';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import { useAuth } from '@/context/AuthContext';
import type { UserRole } from '@/types';

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode; allowedRoles: UserRole[] }) {
  const { user, role } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!role || !allowedRoles.includes(role)) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/stylists" element={<Stylists />} />
        <Route path="/reservar" element={<Booking />} />
        <Route path="/reservar/:stylistId" element={<Booking />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/client" element={<ProtectedRoute allowedRoles={['client']}><ClientDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/stylist" element={<ProtectedRoute allowedRoles={['stylist']}><StylistDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
