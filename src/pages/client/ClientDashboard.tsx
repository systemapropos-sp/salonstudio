import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, CalendarPlus, User, CalendarX, Check } from 'lucide-react';
import CountUp from 'react-countup';
import { useAuth } from '@/context/AuthContext';
import { mockAppointments } from '@/data/mockData';
import type { Appointment } from '@/types';

const sidebarItems = [
  { label: 'Mis Citas', icon: Calendar, tab: 'appointments' },
  { label: 'Reservar', icon: CalendarPlus, tab: 'book' },
  { label: 'Mi Perfil', icon: User, tab: 'profile' },
];

function StatCard({ icon: Icon, value, label }: { icon: typeof Calendar; value: number; label: string }) {
  return <div className="bg-white border border-[#E8DDD0] rounded-xl p-5 shadow-card"><Icon size={20} className="text-[#E07A5F] mb-3" /><p className="font-display text-2xl text-[#2B2D42]"><CountUp end={value} duration={1.5} /></p><p className="font-label text-[#6C6F82] mt-1">{label}</p></div>;
}

function AppointmentCard({ apt }: { apt: Appointment }) {
  const c = { pending: 'border-l-[#EAB308]', confirmed: 'border-l-[#22C55E]', completed: 'border-l-[#22C55E]', cancelled: 'border-l-[#EF4444]' };
  const sc = apt.status === 'pending' ? 'bg-[#EAB308]/10 text-[#EAB308]' : apt.status === 'confirmed' || apt.status === 'completed' ? 'bg-[#22C55E]/10 text-[#22C55E]' : 'bg-[#EF4444]/10 text-[#EF4444]';
  return (
    <div className={`bg-white border border-[#E8DDD0] ${c[apt.status]} border-l-4 rounded-xl p-4 shadow-card`}>
      <div className="flex items-start justify-between">
        <div><div className="flex items-center gap-2 mb-1"><span className={`font-label text-xs px-2.5 py-0.5 rounded-full capitalize ${sc}`}>{apt.status}</span></div>
          <p className="font-heading text-sm text-[#2B2D42]">{apt.stylist_name}</p><p className="font-body text-xs text-[#6C6F82]">{apt.services.join(', ')}</p><p className="font-body text-xs text-[#6C6F82] mt-1">{apt.date} a las {apt.time} &middot; {apt.duration} min</p>
        </div><p className="font-heading text-sm text-[#D4A373]">${apt.total}</p>
      </div>
    </div>
  );
}

function AppointmentsTab() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<'upcoming' | 'past'>('upcoming');
  const myApts = mockAppointments.filter(a => a.client_id === user?.id);
  const upcoming = myApts.filter(a => a.status === 'pending' || a.status === 'confirmed');
  const past = myApts.filter(a => a.status === 'completed' || a.status === 'cancelled');
  const display = filter === 'upcoming' ? upcoming : past;
  return (
    <div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard icon={Calendar} value={upcoming.length} label="Proximas" />
        <StatCard icon={Check} value={past.filter(a => a.status === 'completed').length} label="Completadas" />
        <StatCard icon={User} value={new Set(myApts.map(a => a.stylist_id)).size} label="Estilistas" />
      </div>
      <div className="flex gap-2 mb-4">
        <button onClick={() => setFilter('upcoming')} className={`px-4 py-2 rounded-full font-nav text-sm ${filter === 'upcoming' ? 'bg-[#E07A5F] text-white' : 'bg-[#FDF6EC] text-[#6C6F82]'}`}>Proximas</button>
        <button onClick={() => setFilter('past')} className={`px-4 py-2 rounded-full font-nav text-sm ${filter === 'past' ? 'bg-[#E07A5F] text-white' : 'bg-[#FDF6EC] text-[#6C6F82]'}`}>Pasadas</button>
      </div>
      {display.length === 0 ? (
        <div className="text-center py-12"><CalendarX size={48} className="mx-auto text-[#6C6F82] mb-3" /><h3 className="font-heading text-lg text-[#2B2D42]">No tienes citas</h3><p className="font-body text-sm text-[#6C6F82] mt-1">Reserva tu primera cita</p><Link to="/reservar" className="inline-block mt-4 px-6 py-2.5 bg-[#E07A5F] text-white font-nav rounded-full shadow-button text-sm">Reservar</Link></div>
      ) : <div className="space-y-3">{display.map(apt => <AppointmentCard key={apt.id} apt={apt} />)}</div>}
    </div>
  );
}

function BookNewTab() {
  return <div className="bg-[#FFF8F0] rounded-2xl p-8 text-center"><h3 className="font-heading text-xl text-[#2B2D42] mb-2">Lista para tu proxima visita?</h3><p className="font-body text-sm text-[#6C6F82] mb-6">Reserva con tu estilista favorita o descubre a alguien nuevo.</p><Link to="/reservar" className="inline-block px-8 py-3 bg-[#E07A5F] text-white font-nav rounded-full shadow-button hover:shadow-lg transition-all">Reservar Cita</Link></div>;
}

function ProfileTab() {
  const { user } = useAuth();
  return <div className="bg-white border border-[#E8DDD0] rounded-xl p-6 max-w-md"><h3 className="font-heading text-lg text-[#2B2D42] mb-4">Mi Perfil</h3><div className="space-y-4"><div><label className="font-label text-xs text-[#6C6F82] mb-1 block">Nombre</label><input type="text" defaultValue={user?.name} className="w-full h-11 px-4 border border-[#E8DDD0] rounded-lg font-body text-sm focus:outline-none focus:border-[#E07A5F]" /></div><div><label className="font-label text-xs text-[#6C6F82] mb-1 block">Telefono</label><input type="text" defaultValue={user?.phone} readOnly className="w-full h-11 px-4 border border-[#E8DDD0] rounded-lg font-body text-sm bg-[#FDF6EC] text-[#6C6F82]" /></div><button className="px-6 py-2.5 bg-[#E07A5F] text-white font-nav rounded-full shadow-button text-sm hover:shadow-lg transition-all">Guardar</button></div></div>;
}

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState('appointments');
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="lg:w-60 flex-shrink-0">
            <div className="bg-[#FFF8F0] rounded-xl p-3 border border-[#E8DDD0]">
              {sidebarItems.map(item => (
                <button key={item.tab} onClick={() => setActiveTab(item.tab)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-nav text-sm transition-all mb-1 ${activeTab === item.tab ? 'bg-[#E07A5F]/10 text-[#E07A5F] border-l-[3px] border-[#E07A5F]' : 'text-[#2B2D42] hover:bg-[#E07A5F]/5'}`}><item.icon size={18} />{item.label}</button>
              ))}
            </div>
          </aside>
          <main className="flex-1 min-w-0"><motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
            {activeTab === 'appointments' && <AppointmentsTab />}
            {activeTab === 'book' && <BookNewTab />}
            {activeTab === 'profile' && <ProfileTab />}
          </motion.div></main>
        </div>
      </div>
    </div>
  );
}
