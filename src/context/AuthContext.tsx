import { createContext, useContext, useState, useCallback } from 'react';
import type { Profile, UserRole } from '@/types';

interface AuthCtxType {
  user: Profile | null;
  role: UserRole | null;
  login: (phone: string, pin: string) => Promise<boolean>;
  register: (name: string, phone: string, pin: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthCtxType | undefined>(undefined);

const PIN_STORE: Record<string, { name: string; pin: string; role: UserRole }> = {
  '+15550000000': { name: 'Admin Salon', pin: '0000', role: 'admin' },
  '+15551234567': { name: 'Maria Gonzalez', pin: '1234', role: 'client' },
  '+15559876543': { name: 'Lucia Fernandez', pin: '5678', role: 'client' },
  '+15555678901': { name: 'Carmen Ruiz', pin: '9012', role: 'client' },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Profile | null>(() => { const s = localStorage.getItem('ss_user'); return s ? JSON.parse(s) : null; });
  const [role, setRole] = useState<UserRole | null>(() => localStorage.getItem('ss_role') as UserRole | null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (phone: string, pin: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 700));
    if (phone === '+15550000000' && pin === '0000') {
      const p: Profile = { id: 'admin1', name: 'Admin Salon', phone, role: 'admin', created_at: '2025-01-01' };
      setUser(p); setRole('admin'); localStorage.setItem('ss_user', JSON.stringify(p)); localStorage.setItem('ss_role', 'admin');
      setIsLoading(false); return true;
    }
    const e = PIN_STORE[phone];
    if (e && e.pin === pin) {
      const p: Profile = { id: `u_${phone}`, name: e.name, phone, role: e.role, created_at: new Date().toISOString() };
      setUser(p); setRole(e.role); localStorage.setItem('ss_user', JSON.stringify(p)); localStorage.setItem('ss_role', e.role);
      setIsLoading(false); return true;
    }
    setIsLoading(false); return false;
  }, []);

  const register = useCallback(async (name: string, phone: string, pin: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true); await new Promise(r => setTimeout(r, 700));
    if (PIN_STORE[phone]) { setIsLoading(false); return false; }
    PIN_STORE[phone] = { name, pin, role };
    const p: Profile = { id: `u_${phone}`, name, phone, role, created_at: new Date().toISOString() };
    setUser(p); setRole(role); localStorage.setItem('ss_user', JSON.stringify(p)); localStorage.setItem('ss_role', role);
    setIsLoading(false); return true;
  }, []);

  const logout = useCallback(() => { setUser(null); setRole(null); localStorage.removeItem('ss_user'); localStorage.removeItem('ss_role'); }, []);

  return <AuthContext.Provider value={{ user, role, login, register, logout, isLoading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const c = useContext(AuthContext);
  if (!c) throw new Error('useAuth must be used within AuthProvider');
  return c;
}
