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
              <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-sm font-nav transition-all ${done ? 'bg-[#E07A5F] text-white' : active ? 'bg-[#E07A5F] text-white' : 'bg-[#FDF6EC] text-[#6C6F82] border border-[#E8DDD0]'}`}>{done ? <Check size={16} /> : s}</div>
              <span className={`font-label text-xs mt-1 hidden sm:block ${active ? 'text-[#E07A5F]' : 'text-[#6C6F82]'}`}>{label}</span>
            </div>
            {i < steps.length - 1 && <div className={`w-8 md:w-16 h-0.5 rounded ${s < step ? 'bg-[#E07A5F]' : 'bg-[#E8DDD0]'}`} />}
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
      <h2 className="font-heading text-xl text-[#2B2D42] mb-6">Elige tu Estilista</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockStylists.filter(s => s.active).map((s, i) => (
          <motion.button key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} onClick={() => { setStylistId(s.id); setTimeout(goNext, 300); }}
            className={`relative flex items-center gap-4 p-4 rounded-xl border text-left transition-all hover:shadow-md ${stylistId === s.id ? 'border-[#E07A5F] bg-[#E07A5F]/5' : 'border-[#E8DDD0] bg-white'}`}>
            <img src={s.avatar} alt={s.name} className="w-14 h-14 rounded-full object-cover flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-heading text-sm text-[#2B2D42]">{s.name}</p>
              <div className="flex flex-wrap gap-1 mt-1">{s.specialties.map(sp => <span key={sp} className="font-label text-[10px] px-2 py-0.5 bg-[#FDF6EC] text-[#E07A5F] rounded-full">{sp}</span>)}</div>
              <p className="font-body text-xs text-[#D4A373] mt-1">Desde ${s.priceFrom}</p>
            </div>
            {stylistId === s.id && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-2 right-2 w-5 h-5 bg-[#E07A5F] rounded-full flex items-center justify-center"><Check size={12} className="text-white" /></motion.div>}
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
        <h2 className="font-heading text-xl text-[#2B2D42]">Selecciona Servicios</h2>
        <button onClick={goBack} className="flex items-center gap-1 text-[#6C6F82] hover:text-[#E07A5F] font-nav text-sm"><ChevronLeft size={16} /> Atras</button>
      </div>
      <div className="space-y-3">
        {services.map((svc, i) => (
          <motion.button key={svc.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} onClick={() => toggleService(svc.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all hover:shadow-md ${selectedServices.includes(svc.id) ? 'border-[#E07A5F] bg-[#E07A5F]/5' : 'border-[#E8DDD0] bg-white'}`}>
            <div className="flex-1">
              <div className="flex items-center justify-between"><p className="font-heading text-sm text-[#2B2D42]">{svc.name}</p><p className="font-heading text-[#D4A373]">${svc.price}</p></div>
              <p className="font-body text-xs text-[#6C6F82] mt-1">{svc.duration} min &middot; {svc.category}</p>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${selectedServices.includes(svc.id) ? 'bg-[#E07A5F] border-[#E07A5F]' : 'border-[#E8DDD0]'}`}>{selectedServices.includes(svc.id) && <Check size={14} className="text-white" />}</div>
          </motion.button>
        ))}
      </div>
      {selectedServices.length > 0 && (
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="sticky bottom-0 mt-6 p-4 bg-[#FFF8F0] border-t border-[#E8DDD0] rounded-xl">
          <div className="flex items-center justify-between">
            <div><p className="font-body text-sm text-[#6C6F82]">{selectedServices.length} servicio(s) &middot; {totalDuration} min</p><p className="font-heading text-lg text-[#2B2D42]">Total: <span className="text-[#D4A373]">${totalPrice}</span></p></div>
            <button onClick={goNext} className="px-6 py-2.5 bg-[#E07A5F] text-white font-nav rounded-full shadow-button hover:shadow-lg transition-all text-sm">Continuar</button>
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
        <h2 className="font-heading text-xl text-[#2B2D42]">Elige Fecha y Hora</h2>
        <button onClick={goBack} className="flex items-center gap-1 text-[#6C6F82] hover:text-[#E07A5F] font-nav text-sm"><ChevronLeft size={16} /> Atras</button>
      </div>
      <div className="bg-white border border-[#E8DDD0] rounded-xl p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-2 hover:bg-[#FDF6EC] rounded-lg transition-colors"><ChevronLeft size={20} className="text-[#6C6F82]" /></button>
          <p className="font-heading text-[#2B2D42]">{format(currentMonth, 'MMMM yyyy')}</p>
          <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-2 hover:bg-[#FDF6EC] rounded-lg transition-colors"><ChevronLeft size={20} className="text-[#6C6F82] rotate-180" /></button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'].map(d => <span key={d} className="font-label text-xs text-[#6C6F82] py-2">{d}</span>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: startDay }).map((_, i) => <div key={`e${i}`} />)}
          {days.map(day => {
            const disabled = isBefore(day, new Date()) && !isSameDay(day, new Date());
            const sel = selectedDate === format(day, 'yyyy-MM-dd');
            return <button key={day.toISOString()} disabled={disabled} onClick={() => setSelectedDate(format(day, 'yyyy-MM-dd'))} className={`aspect-square rounded-lg font-body text-sm flex items-center justify-center transition-all ${disabled ? 'text-[#E8DDD0] cursor-not-allowed' : sel ? 'bg-[#E07A5F] text-white' : 'hover:bg-[#FDF6EC] text-[#2B2D42]'}`}>{format(day, 'd')}</button>;
          })}
        </div>
      </div>
      <AnimatePresence>
        {selectedDate && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
            <p className="font-heading text-sm text-[#2B2D42] mb-3">Horarios para {format(new Date(selectedDate), 'EEEE, d MMM')}</p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {timeSlots.map(time => <button key={time} onClick={() => setSelectedTime(time)} className={`py-2.5 px-3 rounded-full font-body text-sm transition-all ${selectedTime === time ? 'bg-[#E07A5F] text-white' : 'bg-[#FDF6EC] text-[#2B2D42] hover:bg-[#E07A5F]/10'}`}>{time}</button>)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {selectedDate && selectedTime && <motion.div initial={{ y: 10 }} animate={{ y: 0 }} className="mt-6 text-right"><button onClick={goNext} className="px-8 py-2.5 bg-[#E07A5F] text-white font-nav rounded-full shadow-button hover:shadow-lg transition-all">Continuar</button></motion.div>}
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
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12 }} className="w-20 h-20 bg-[#22C55E] rounded-full flex items-center justify-center mx-auto mb-6"><Check size={40} className="text-white" /></motion.div>
      <h2 className="font-display text-2xl text-[#2B2D42] mb-2">Reserva Confirmada!</h2>
      <p className="font-body text-[#6C6F82] mb-2">Abrimos WhatsApp para enviar tu confirmacion.</p>
      <p className="font-body text-sm text-[#6C6F82]">Redirigiendo...</p>
    </motion.div>
  );

  return (
    <div>
      <h2 className="font-heading text-xl text-[#2B2D42] mb-6">Confirma tu Cita</h2>
      <div className="bg-[#FFF8F0] border border-[#E8DDD0] rounded-xl p-5 md:p-6 space-y-4 mb-6">
        <div className="flex items-center gap-3"><User size={18} className="text-[#E07A5F]" /><div><p className="font-label text-xs text-[#6C6F82]">Estilista</p><p className="font-body text-sm text-[#2B2D42]">{stylist?.name}</p></div></div>
        <div className="flex items-start gap-3"><Scissors size={18} className="text-[#E07A5F] mt-0.5" /><div><p className="font-label text-xs text-[#6C6F82]">Servicios</p>{services.map(s => <p key={s.id} className="font-body text-sm text-[#2B2D42]">{s.name} &middot; ${s.price}</p>)}</div></div>
        <div className="flex items-center gap-3"><Calendar size={18} className="text-[#E07A5F]" /><div><p className="font-label text-xs text-[#6C6F82]">Fecha</p><p className="font-body text-sm text-[#2B2D42]">{selectedDate ? format(new Date(selectedDate), 'EEEE, d MMMM yyyy') : ''}</p></div></div>
        <div className="flex items-center gap-3"><Clock size={18} className="text-[#E07A5F]" /><div><p className="font-label text-xs text-[#6C6F82]">Hora</p><p className="font-body text-sm text-[#2B2D42]">{selectedTime}</p></div></div>
        <div className="border-t border-[#E8DDD0] pt-3 flex items-center justify-between"><p className="font-label text-xs text-[#6C6F82]">{totalDuration} min total</p><p className="font-heading text-lg text-[#D4A373]">Total: ${totalPrice}</p></div>
      </div>
      <div className="space-y-4 mb-6">
        <div><label className="flex items-center gap-2 font-label text-xs text-[#6C6F82] mb-1.5"><Phone size={14} /> Telefono (para WhatsApp)</label><input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" className="w-full h-11 px-4 bg-white border border-[#E8DDD0] rounded-lg font-body text-sm focus:outline-none focus:border-[#E07A5F]" /></div>
        <div><label className="flex items-center gap-2 font-label text-xs text-[#6C6F82] mb-1.5"><FileText size={14} /> Notas (opcional)</label><textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Alergias, preferencias..." rows={3} className="w-full px-4 py-3 bg-white border border-[#E8DDD0] rounded-lg font-body text-sm focus:outline-none focus:border-[#E07A5F] resize-y" /></div>
      </div>
      <div className="flex items-start gap-3 mb-6">
        <button onClick={() => setAgreed(!agreed)} className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${agreed ? 'bg-[#E07A5F] border-[#E07A5F]' : 'border-[#E8DDD0]'}`}>{agreed && <Check size={12} className="text-white" />}</button>
        <p className="font-body text-xs text-[#6C6F82]">Acepto la politica de cancelacion (24h de anticipacion)</p>
      </div>
      <button onClick={handleSubmit} disabled={!phone || !agreed} className={`w-full py-3 rounded-full font-nav text-sm transition-all ${phone && agreed ? 'bg-[#E07A5F] text-white shadow-button hover:shadow-lg' : 'bg-[#E8DDD0] text-[#6C6F82] cursor-not-allowed'}`}>Confirmar Reserva</button>
    </div>
  );
}

function BookingContent() {
  const { step } = useBooking();
  return (
    <div className="min-h-screen bg-white py-8 px-4">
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
