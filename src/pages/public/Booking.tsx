import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronLeft, Calendar, Clock, User, Scissors, Phone, FileText } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isBefore, isSameDay, getDay, addMonths, subMonths } from 'date-fns';
import toast from 'react-hot-toast';
import { BookingProvider, useBooking } from '@/context/BookingContext';
import { mockStylists, mockServices } from '@/data/mockData';

function ProgressBar({ step }: { step: number }) {
  const steps = ['Estilista', 'Servicios', 'Fecha y Hora', 'Confirmar'];
  return (
    <div className="flex items-center justify-center gap-2 md:gap-4 mb-8">
      {steps.map((label, i) => {
        const s = i + 1, done = s < step, active = s === step;
        return (
          <div key={label} className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center text-sm font-nav transition-all ${done ? 'bg-[#FF6B6B] text-white' : active ? 'bg-[#FF6B6B] text-white' : 'bg-[#F7F1E3] text-[#6B7280] border border-[#E5E0D6]'}`}>{done ? <Check size={16} /> : s}</div>
              <span className={`font-label text-xs mt-1 hidden sm:block ${active ? 'text-[#FF6B6B]' : 'text-[#6B7280]'}`}>{label}</span>
            </div>
            {i < steps.length - 1 && <div className={`w-8 md:w-16 h-0.5 rounded ${s < step ? 'bg-[#FF6B6B]' : 'bg-[#E5E0D6]'}`} />}
          </div>
        );
      })}
    </div>
  );
}

function Step1Stylist() {
  const { stylistId, setStylistId, goNext } = useBooking();
  return (
    <div>
      <h2 className="font-heading text-xl text-[#2C3333] mb-6">Elige tu Estilista</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockStylists.filter(s => s.active).map((s, i) => (
          <motion.button key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} onClick={() => { setStylistId(s.id); setTimeout(goNext, 300); }}
            className={`relative flex items-center gap-4 p-4 rounded-xl border text-left transition-all hover:shadow-md ${stylistId === s.id ? 'border-[#FF6B6B] bg-[#FF6B6B]/5' : 'border-[#E5E0D6] bg-white'}`}>
            <img src={s.avatar} alt={s.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-heading text-sm text-[#2C3333]">{s.name}</p>
              <div className="flex flex-wrap gap-1 mt-1">{s.specialties.map(sp => <span key={sp} className="font-label text-[10px] px-2 py-0.5 bg-[#FF6B6B]/10 text-[#FF6B6B] rounded-md">{sp}</span>)}</div>
              <p className="font-body text-xs text-[#D4A853] mt-1">Desde ${s.priceFrom}</p>
            </div>
            {stylistId === s.id && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-2 right-2 w-5 h-5 bg-[#FF6B6B] rounded-full flex items-center justify-center"><Check size={12} className="text-white" /></motion.div>}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function Step2Services() {
  const { stylistId, selectedServices, toggleService, goNext, goBack } = useBooking();
  const services = stylistId ? mockServices[stylistId] || [] : [];
  const totalPrice = useMemo(() => services.filter(s => selectedServices.includes(s.id)).reduce((sum, s) => sum + s.price, 0), [selectedServices, services]);
  const totalDuration = useMemo(() => services.filter(s => selectedServices.includes(s.id)).reduce((sum, s) => sum + s.duration, 0), [selectedServices, services]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl text-[#2C3333]">Selecciona Servicios</h2>
        <button onClick={goBack} className="flex items-center gap-1 text-[#6B7280] hover:text-[#FF6B6B] font-nav text-sm"><ChevronLeft size={16} /> Atras</button>
      </div>
      <div className="space-y-3">
        {services.map((svc, i) => (
          <motion.button key={svc.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} onClick={() => toggleService(svc.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all hover:shadow-md ${selectedServices.includes(svc.id) ? 'border-[#FF6B6B] bg-[#FF6B6B]/5' : 'border-[#E5E0D6] bg-white'}`}>
            <div className="flex-1">
              <div className="flex items-center justify-between"><p className="font-heading text-sm text-[#2C3333]">{svc.name}</p><p className="font-heading text-[#D4A853]">${svc.price}</p></div>
              <p className="font-body text-xs text-[#6B7280] mt-1">{svc.duration} min &middot; {svc.category}</p>
            </div>
            <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${selectedServices.includes(svc.id) ? 'bg-[#FF6B6B] border-[#FF6B6B]' : 'border-[#E5E0D6]'}`}>{selectedServices.includes(svc.id) && <Check size={14} className="text-white" />}</div>
          </motion.button>
        ))}
      </div>
      {selectedServices.length > 0 && (
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="sticky bottom-0 mt-6 p-4 bg-white border-t border-[#E5E0D6] rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div><p className="font-body text-sm text-[#6B7280]">{selectedServices.length} servicio(s) &middot; {totalDuration} min</p><p className="font-heading text-lg text-[#2C3333]">Total: <span className="text-[#D4A853]">${totalPrice}</span></p></div>
            <button onClick={goNext} className="px-6 py-2.5 bg-[#FF6B6B] text-white font-nav rounded-xl shadow-md shadow-[#FF6B6B]/20 text-sm hover:shadow-lg transition-all">Continuar</button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function Step3DateTime() {
  const { selectedDate, setSelectedDate, selectedTime, setSelectedTime, goNext, goBack } = useBooking();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const monthStart = startOfMonth(currentMonth), monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startDay = getDay(monthStart);
  const timeSlots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl text-[#2C3333]">Elige Fecha y Hora</h2>
        <button onClick={goBack} className="flex items-center gap-1 text-[#6B7280] hover:text-[#FF6B6B] font-nav text-sm"><ChevronLeft size={16} /> Atras</button>
      </div>
      <div className="bg-white border border-[#E5E0D6] rounded-xl p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-2 hover:bg-[#F7F1E3] rounded-lg transition-colors"><ChevronLeft size={20} className="text-[#6B7280]" /></button>
          <p className="font-heading text-[#2C3333]">{format(currentMonth, 'MMMM yyyy')}</p>
          <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-2 hover:bg-[#F7F1E3] rounded-lg transition-colors"><ChevronLeft size={20} className="text-[#6B7280] rotate-180" /></button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'].map(d => <span key={d} className="font-label text-xs text-[#6B7280] py-2">{d}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: startDay }).map((_, i) => <div key={`e${i}`} />)}
          {days.map(day => {
            const disabled = isBefore(day, new Date()) && !isSameDay(day, new Date());
            const sel = selectedDate === format(day, 'yyyy-MM-dd');
            return <button key={day.toISOString()} disabled={disabled} onClick={() => setSelectedDate(format(day, 'yyyy-MM-dd'))} className={`aspect-square rounded-lg font-body text-sm flex items-center justify-center transition-all ${disabled ? 'text-[#E5E0D6] cursor-not-allowed' : sel ? 'bg-[#FF6B6B] text-white' : 'hover:bg-[#F7F1E3] text-[#2C3333]'}`}>{format(day, 'd')}</button>;
          })}
        </div>
      </div>
      <AnimatePresence>
        {selectedDate && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
            <p className="font-heading text-sm text-[#2C3333] mb-3">Horarios para {format(new Date(selectedDate), 'EEEE, d MMM')}</p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {timeSlots.map(time => <button key={time} onClick={() => setSelectedTime(time)} className={`py-2.5 px-3 rounded-lg font-body text-sm transition-all ${selectedTime === time ? 'bg-[#FF6B6B] text-white' : 'bg-[#F7F1E3] text-[#2C3333] hover:bg-[#FF6B6B]/10'}`}>{time}</button>)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {selectedDate && selectedTime && <motion.div initial={{ y: 10 }} animate={{ y: 0 }} className="mt-6 text-right"><button onClick={goNext} className="px-8 py-2.5 bg-[#FF6B6B] text-white font-nav rounded-xl shadow-md shadow-[#FF6B6B]/20 hover:shadow-lg transition-all">Continuar</button></motion.div>}
    </div>
  );
}

function Step4Confirm() {
  const { stylistId, selectedServices, selectedDate, selectedTime, phone, notes, setPhone, setNotes, reset } = useBooking();
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();
  const stylist = mockStylists.find(s => s.id === stylistId);
  const services = stylistId ? mockServices[stylistId]?.filter(s => selectedServices.includes(s.id)) || [] : [];
  const totalPrice = services.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = services.reduce((sum, s) => sum + s.duration, 0);

  const handleSubmit = () => {
    if (!phone || !agreed) return;
    setSubmitted(true);
    toast.success('Cita reservada exitosamente!');
    const stylistName = stylist?.name || 'tu estilista';
    const serviceList = services.map(s => s.name).join(', ');
    const dateStr = selectedDate ? format(new Date(selectedDate), 'd MMMM yyyy') : '';
    const msg = `Hola! Tu cita en SalonStudio esta confirmada para el ${dateStr} a las ${selectedTime} con ${stylistName}. Servicios: ${serviceList}. Te esperamos!`;
    const waUrl = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
    setTimeout(() => { window.open(waUrl, '_blank'); reset(); navigate('/'); }, 2000);
  };

  if (submitted) return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12 }} className="w-20 h-20 bg-[#96CEB4] rounded-full flex items-center justify-center mx-auto mb-6"><Check size={40} className="text-white" /></motion.div>
      <h2 className="font-display text-2xl text-[#2C3333] mb-2">Reserva Confirmada!</h2>
      <p className="font-body text-[#6B7280] mb-2">Abrimos WhatsApp para enviar tu confirmacion.</p>
      <p className="font-body text-sm text-[#6B7280]">Redirigiendo...</p>
    </motion.div>
  );

  return (
    <div>
      <h2 className="font-heading text-xl text-[#2C3333] mb-6">Confirma tu Cita</h2>
      <div className="bg-[#F7F1E3]/50 border border-[#E5E0D6] rounded-xl p-5 md:p-6 space-y-4 mb-6">
        <div className="flex items-center gap-3"><User size={18} className="text-[#FF6B6B]" /><div><p className="font-label text-xs text-[#6B7280]">Estilista</p><p className="font-body text-sm text-[#2C3333]">{stylist?.name}</p></div></div>
        <div className="flex items-start gap-3"><Scissors size={18} className="text-[#FF6B6B] mt-0.5" /><div><p className="font-label text-xs text-[#6B7280]">Servicios</p>{services.map(s => <p key={s.id} className="font-body text-sm text-[#2C3333]">{s.name} &middot; ${s.price}</p>)}</div></div>
        <div className="flex items-center gap-3"><Calendar size={18} className="text-[#FF6B6B]" /><div><p className="font-label text-xs text-[#6B7280]">Fecha</p><p className="font-body text-sm text-[#2C3333]">{selectedDate ? format(new Date(selectedDate), 'EEEE, d MMMM yyyy') : ''}</p></div></div>
        <div className="flex items-center gap-3"><Clock size={18} className="text-[#FF6B6B]" /><div><p className="font-label text-xs text-[#6B7280]">Hora</p><p className="font-body text-sm text-[#2C3333]">{selectedTime}</p></div></div>
        <div className="border-t border-[#E5E0D6] pt-3 flex items-center justify-between"><p className="font-label text-xs text-[#6B7280]">{totalDuration} min total</p><p className="font-heading text-lg text-[#D4A853]">Total: ${totalPrice}</p></div>
      </div>
      <div className="space-y-4 mb-6">
        <div><label className="flex items-center gap-2 font-label text-xs text-[#6B7280] mb-1.5"><Phone size={14} /> Telefono (para WhatsApp)</label><input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" className="w-full h-11 px-4 bg-white border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" /></div>
        <div><label className="flex items-center gap-2 font-label text-xs text-[#6B7280] mb-1.5"><FileText size={14} /> Notas (opcional)</label><textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Alergias, preferencias..." rows={3} className="w-full px-4 py-3 bg-white border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B] resize-y" /></div>
      </div>
      <div className="flex items-start gap-3 mb-6">
        <button onClick={() => setAgreed(!agreed)} className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${agreed ? 'bg-[#FF6B6B] border-[#FF6B6B]' : 'border-[#E5E0D6]'}`}>{agreed && <Check size={12} className="text-white" />}</button>
        <p className="font-body text-xs text-[#6B7280]">Acepto la politica de cancelacion (24h de anticipacion)</p>
      </div>
      <button onClick={handleSubmit} disabled={!phone || !agreed} className={`w-full py-3 rounded-xl font-nav text-sm transition-all ${phone && agreed ? 'bg-[#FF6B6B] text-white shadow-md shadow-[#FF6B6B]/20 hover:shadow-lg' : 'bg-[#E5E0D6] text-[#6B7280] cursor-not-allowed'}`}>Confirmar Reserva</button>
    </div>
  );
}

function BookingContent() {
  const { step } = useBooking();
  return (
    <div className="min-h-screen bg-[#FAFAF5] py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <ProgressBar step={step} />
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
            {step === 1 && <Step1Stylist />}
            {step === 2 && <Step2Services />}
            {step === 3 && <Step3DateTime />}
            {step === 4 && <Step4Confirm />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Booking() {
  const { stylistId } = useParams<{ stylistId?: string }>();
  return (
    <BookingProvider>
      <BookingInitializer preSelectedId={stylistId || null} />
      <BookingContent />
    </BookingProvider>
  );
}

function BookingInitializer({ preSelectedId }: { preSelectedId: string | null }) {
  const { setStylistId } = useBooking();
  useEffect(() => { if (preSelectedId && mockStylists.some(s => s.id === preSelectedId)) setStylistId(preSelectedId); }, [preSelectedId, setStylistId]);
  return null;
}
