import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, User, Scissors } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import type { UserRole } from '@/types';

export function Login() {
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (usePin?: string) => {
    setError('');
    const success = await login(phone, usePin || pin);
    if (success) navigate('/dashboard');
    else { setError('Telefono o PIN incorrecto'); setPin(''); }
  };

  return (
    <div className="min-h-screen bg-[#2C3333] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#FF6B6B]/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#96CEB4]/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/95 backdrop-blur-sm border border-white/20 rounded-2xl p-8 md:p-10 w-full max-w-md shadow-2xl relative z-10">
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-xl bg-[#FF6B6B]/10 flex items-center justify-center mx-auto mb-3"><Scissors size={28} className="text-[#FF6B6B]" /></div>
          <h1 className="font-display text-[#2C3333] text-2xl mb-1">SalonStudio</h1>
          <p className="font-body text-sm text-[#6B7280] mt-1">Ingresa tu telefono y PIN</p>
        </div>
        <div className="space-y-5">
          <div><label className="font-label text-xs text-[#6B7280] mb-1.5 block">Telefono</label>
            <div className="relative"><Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]" />
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" className="w-full h-12 pl-11 pr-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-xl font-body text-sm focus:outline-none focus:border-[#FF6B6B] transition-colors" />
            </div>
          </div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1.5 block">PIN de 4 digitos</label>
            <input type="password" inputMode="numeric" maxLength={4} value={pin} onChange={e => { const v = e.target.value.replace(/\D/g, '').slice(0, 4); setPin(v); if (v.length === 4 && phone) setTimeout(() => handleSubmit(v), 100); }} placeholder="****"
              className="w-full h-12 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-xl font-body text-sm focus:outline-none focus:border-[#FF6B6B] transition-colors text-center tracking-[0.5em]" />
          </div>
          {error && <motion.p initial={{ x: -5 }} animate={{ x: [5, -5, 5, 0] }} className="font-body text-sm text-[#EF4444] text-center">{error}</motion.p>}
          <button onClick={() => handleSubmit()} disabled={isLoading || phone.length < 10 || pin.length < 4}
            className={`w-full h-12 rounded-xl font-nav transition-all ${phone.length >= 10 && pin.length === 4 ? 'bg-[#FF6B6B] text-white shadow-lg shadow-[#FF6B6B]/25 hover:shadow-xl' : 'bg-[#E5E0D6] text-[#6B7280] cursor-not-allowed'}`}>
            {isLoading ? 'Ingresando...' : 'Iniciar Sesion'}
          </button>
          <p className="text-center font-body text-sm text-[#6B7280]">No tienes cuenta? <Link to="/register" className="text-[#FF6B6B] hover:underline">Registrate</Link></p>
        </div>
      </motion.div>
    </div>
  );
}

export function Register() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [role, setRole] = useState<UserRole>('client');
  const [error, setError] = useState('');
  const [step, setStep] = useState<'form' | 'role'>('form');
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleForm = () => {
    setError('');
    if (pin !== confirmPin) { setError('Los PINs no coinciden'); return; }
    if (pin.length !== 4) { setError('PIN debe tener 4 digitos'); return; }
    setStep('role');
  };

  const handleRegister = async () => {
    setError('');
    const success = await register(name, phone, pin, role);
    if (success) navigate('/dashboard');
    else { setError('Telefono ya registrado'); setStep('form'); }
  };

  if (step === 'role') {
    return (
      <div className="min-h-screen bg-[#2C3333] flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/95 backdrop-blur-sm border border-white/20 rounded-2xl p-8 md:p-10 w-full max-w-md shadow-2xl">
          <h2 className="font-heading text-xl text-[#2C3333] text-center mb-6">Como quieres usar SalonStudio?</h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button onClick={() => setRole('client')} className={`p-6 rounded-xl border-2 text-center transition-all ${role === 'client' ? 'border-[#FF6B6B] bg-[#FF6B6B]/5' : 'border-[#E5E0D6]'}`}>
              <User size={36} className="mx-auto text-[#FF6B6B] mb-3" /><h3 className="font-heading text-sm text-[#2C3333]">Soy Clienta</h3><p className="font-body text-xs text-[#6B7280] mt-1">Reservar citas</p>
            </button>
            <button onClick={() => setRole('stylist')} className={`p-6 rounded-xl border-2 text-center transition-all ${role === 'stylist' ? 'border-[#FF6B6B] bg-[#FF6B6B]/5' : 'border-[#E5E0D6]'}`}>
              <Scissors size={36} className="mx-auto text-[#FF6B6B] mb-3" /><h3 className="font-heading text-sm text-[#2C3333]">Soy Estilista</h3><p className="font-body text-xs text-[#6B7280] mt-1">Ofrecer servicios</p>
            </button>
          </div>
          {error && <p className="font-body text-sm text-[#EF4444] text-center mb-4">{error}</p>}
          <button onClick={handleRegister} disabled={isLoading} className="w-full h-12 rounded-xl font-nav bg-[#FF6B6B] text-white shadow-lg shadow-[#FF6B6B]/25 hover:shadow-xl transition-all">{isLoading ? 'Creando...' : 'Continuar'}</button>
          <button onClick={() => setStep('form')} className="w-full mt-3 font-nav text-sm text-[#6B7280] hover:text-[#FF6B6B]">Volver</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#2C3333] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#FF6B6B]/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#96CEB4]/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/95 backdrop-blur-sm border border-white/20 rounded-2xl p-8 md:p-10 w-full max-w-md shadow-2xl relative z-10">
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-xl bg-[#FF6B6B]/10 flex items-center justify-center mx-auto mb-3"><Scissors size={28} className="text-[#FF6B6B]" /></div>
          <h1 className="font-display text-[#2C3333] text-2xl mb-1">Crear Cuenta</h1>
        </div>
        <div className="space-y-4">
          <div><label className="font-label text-xs text-[#6B7280] mb-1.5 block">Nombre Completo</label><input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Tu nombre" className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-xl font-body text-sm focus:outline-none focus:border-[#FF6B6B]" /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1.5 block">Telefono</label><input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-xl font-body text-sm focus:outline-none focus:border-[#FF6B6B]" /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1.5 block">PIN (4 digitos)</label><input type="password" inputMode="numeric" maxLength={4} value={pin} onChange={e => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="****" className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-xl font-body text-sm focus:outline-none focus:border-[#FF6B6B] text-center tracking-[0.5em]" /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1.5 block">Confirmar PIN</label><input type="password" inputMode="numeric" maxLength={4} value={confirmPin} onChange={e => setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="****" className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-xl font-body text-sm focus:outline-none focus:border-[#FF6B6B] text-center tracking-[0.5em]" /></div>
          {error && <motion.p initial={{ x: -5 }} animate={{ x: [5, -5, 5, 0] }} className="font-body text-sm text-[#EF4444]">{error}</motion.p>}
          <button onClick={handleForm} disabled={!name || phone.length < 10 || pin.length < 4} className={`w-full h-12 rounded-xl font-nav transition-all ${name && phone.length >= 10 && pin.length === 4 ? 'bg-[#FF6B6B] text-white shadow-lg shadow-[#FF6B6B]/25 hover:shadow-xl' : 'bg-[#E5E0D6] text-[#6B7280] cursor-not-allowed'}`}>Continuar</button>
          <p className="text-center font-body text-sm text-[#6B7280]">Ya tienes cuenta? <Link to="/login" className="text-[#FF6B6B] hover:underline">Inicia sesion</Link></p>
        </div>
      </motion.div>
    </div>
  );
}
