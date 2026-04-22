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
    <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#E07A5F]/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#3D5A80]/10 rounded-full translate-x-1/3 translate-y-1/3" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-[#E8DDD0] rounded-2xl p-8 md:p-10 w-full max-w-md shadow-modal relative z-10">
        <div className="text-center mb-6">
          <h1 className="font-display text-[#E07A5F] text-xl mb-1">SalonStudio</h1>
          <h2 className="font-heading text-2xl text-[#2B2D42]">Bienvenida</h2>
          <p className="font-body text-sm text-[#6C6F82] mt-1">Ingresa tu telefono y PIN</p>
        </div>
        <div className="space-y-5">
          <div><label className="font-label text-xs text-[#6C6F82] mb-1.5 block">Telefono</label>
            <div className="relative"><Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6C6F82]" />
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" className="w-full h-12 pl-11 pr-4 bg-white border border-[#E8DDD0] rounded-lg font-body text-sm focus:outline-none focus:border-[#E07A5F] transition-colors" />
            </div>
          </div>
          <div><label className="font-label text-xs text-[#6C6F82] mb-1.5 block">PIN de 4 digitos</label>
            <input type="password" inputMode="numeric" maxLength={4} value={pin} onChange={e => { const v = e.target.value.replace(/\D/g, '').slice(0, 4); setPin(v); if (v.length === 4 && phone) setTimeout(() => handleSubmit(v), 100); }} placeholder="****"
              className="w-full h-12 px-4 bg-white border border-[#E8DDD0] rounded-lg font-body text-sm focus:outline-none focus:border-[#E07A5F] transition-colors text-center tracking-[0.5em]" />
          </div>
          {error && <motion.p initial={{ x: -5 }} animate={{ x: [5, -5, 5, 0] }} className="font-body text-sm text-[#EF4444] text-center">{error}</motion.p>}
          <button onClick={() => handleSubmit()} disabled={isLoading || phone.length < 10 || pin.length < 4}
            className={`w-full h-12 rounded-full font-nav transition-all ${phone.length >= 10 && pin.length === 4 ? 'bg-[#E07A5F] text-white shadow-button hover:shadow-lg' : 'bg-[#E8DDD0] text-[#6C6F82] cursor-not-allowed'}`}>
            {isLoading ? 'Ingresando...' : 'Iniciar Sesion'}
          </button>
          <p className="text-center font-body text-sm text-[#6C6F82]">No tienes cuenta? <Link to="/register" className="text-[#E07A5F] hover:underline">Registrate</Link></p>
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
      <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-[#E8DDD0] rounded-2xl p-8 md:p-10 w-full max-w-md shadow-modal">
          <h2 className="font-heading text-xl text-[#2B2D42] text-center mb-6">Como quieres usar SalonStudio?</h2>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button onClick={() => setRole('client')} className={`p-6 rounded-xl border-2 text-center transition-all ${role === 'client' ? 'border-[#E07A5F] bg-[#E07A5F]/5' : 'border-[#E8DDD0]'}`}>
              <User size={36} className="mx-auto text-[#E07A5F] mb-3" /><h3 className="font-heading text-sm text-[#2B2D42]">Soy Clienta</h3><p className="font-body text-xs text-[#6C6F82] mt-1">Reservar citas</p>
            </button>
            <button onClick={() => setRole('stylist')} className={`p-6 rounded-xl border-2 text-center transition-all ${role === 'stylist' ? 'border-[#E07A5F] bg-[#E07A5F]/5' : 'border-[#E8DDD0]'}`}>
              <Scissors size={36} className="mx-auto text-[#E07A5F] mb-3" /><h3 className="font-heading text-sm text-[#2B2D42]">Soy Estilista</h3><p className="font-body text-xs text-[#6C6F82] mt-1">Ofrecer servicios</p>
            </button>
          </div>
          {error && <p className="font-body text-sm text-[#EF4444] text-center mb-4">{error}</p>}
          <button onClick={handleRegister} disabled={isLoading} className="w-full h-12 rounded-full font-nav bg-[#E07A5F] text-white shadow-button hover:shadow-lg transition-all">{isLoading ? 'Creando...' : 'Continuar'}</button>
          <button onClick={() => setStep('form')} className="w-full mt-3 font-nav text-sm text-[#6C6F82] hover:text-[#E07A5F]">Volver</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F0] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#E07A5F]/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#3D5A80]/10 rounded-full translate-x-1/3 translate-y-1/3" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-[#E8DDD0] rounded-2xl p-8 md:p-10 w-full max-w-md shadow-modal relative z-10">
        <div className="text-center mb-6">
          <h1 className="font-display text-[#E07A5F] text-xl mb-1">SalonStudio</h1>
          <h2 className="font-heading text-2xl text-[#2B2D42]">Crear Cuenta</h2>
        </div>
        <div className="space-y-4">
          <div><label className="font-label text-xs text-[#6C6F82] mb-1.5 block">Nombre Completo</label><input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Tu nombre" className="w-full h-11 px-4 border border-[#E8DDD0] rounded-lg font-body text-sm focus:outline-none focus:border-[#E07A5F]" /></div>
          <div><label className="font-label text-xs text-[#6C6F82] mb-1.5 block">Telefono</label><input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" className="w-full h-11 px-4 border border-[#E8DDD0] rounded-lg font-body text-sm focus:outline-none focus:border-[#E07A5F]" /></div>
          <div><label className="font-label text-xs text-[#6C6F82] mb-1.5 block">PIN (4 digitos)</label><input type="password" inputMode="numeric" maxLength={4} value={pin} onChange={e => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="****" className="w-full h-11 px-4 border border-[#E8DDD0] rounded-lg font-body text-sm focus:outline-none focus:border-[#E07A5F] text-center tracking-[0.5em]" /></div>
          <div><label className="font-label text-xs text-[#6C6F82] mb-1.5 block">Confirmar PIN</label><input type="password" inputMode="numeric" maxLength={4} value={confirmPin} onChange={e => setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 4))} placeholder="****" className="w-full h-11 px-4 border border-[#E8DDD0] rounded-lg font-body text-sm focus:outline-none focus:border-[#E07A5F] text-center tracking-[0.5em]" /></div>
          {error && <motion.p initial={{ x: -5 }} animate={{ x: [5, -5, 5, 0] }} className="font-body text-sm text-[#EF4444]">{error}</motion.p>}
          <button onClick={handleForm} disabled={!name || phone.length < 10 || pin.length < 4} className={`w-full h-12 rounded-full font-nav transition-all ${name && phone.length >= 10 && pin.length === 4 ? 'bg-[#E07A5F] text-white shadow-button hover:shadow-lg' : 'bg-[#E8DDD0] text-[#6C6F82] cursor-not-allowed'}`}>Continuar</button>
          <p className="text-center font-body text-sm text-[#6C6F82]">Ya tienes cuenta? <Link to="/login" className="text-[#E07A5F] hover:underline">Inicia sesion</Link></p>
        </div>
      </motion.div>
    </div>
  );
}
