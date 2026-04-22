import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export default function Dashboard() {
  const { role } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (role === 'admin') navigate('/dashboard/admin', { replace: true });
    else if (role === 'stylist') navigate('/dashboard/stylist', { replace: true });
    else if (role === 'client') navigate('/dashboard/client', { replace: true });
    else navigate('/login', { replace: true });
  }, [role, navigate]);
  return <div className="min-h-screen bg-white flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-[#E07A5F] border-t-transparent rounded-full" /></div>;
}
