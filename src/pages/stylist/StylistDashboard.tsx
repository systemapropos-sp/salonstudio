import { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, Calendar, Scissors, Image, QrCode, User, DollarSign, Star, Download, Link as LinkIcon } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import CountUp from 'react-countup';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';
import { mockAppointments, mockStylists, mockServices, mockGalleryImages } from '@/data/mockData';

const sidebarItems = [
  { label: 'Dashboard', icon: LayoutDashboard, tab: 'dashboard' },
  { label: 'Mi Agenda', icon: Calendar, tab: 'schedule' },
  { label: 'Servicios', icon: Scissors, tab: 'services' },
  { label: 'Galeria', icon: Image, tab: 'gallery' },
  { label: 'Mi QR', icon: QrCode, tab: 'qr' },
  { label: 'Perfil', icon: User, tab: 'profile' },
];

function StatCard({ icon: Icon, value, label, prefix = '', accent = 'coral' }: { icon: typeof Calendar; value: number; label: string; prefix?: string; accent?: 'coral' | 'sage' | 'gold' }) {
  const accentClass = accent === 'coral' ? 'text-[#FF6B6B]' : accent === 'sage' ? 'text-[#96CEB4]' : 'text-[#D4A853]';
  return <div className="bg-white border border-[#E5E0D6] rounded-xl p-5 card-shadow"><Icon size={20} className={`${accentClass} mb-3`} /><p className="font-display text-2xl text-[#2C3333]">{prefix}<CountUp end={value} duration={1.5} /></p><p className="font-label text-[#6B7280] mt-1">{label}</p></div>;
}

function DashboardOverviewTab({ stylistId }: { stylistId: string }) {
  const myApts = mockAppointments.filter(a => a.stylist_id === stylistId);
  const completed = myApts.filter(a => a.status === 'completed');
  const revenue = completed.reduce((s, a) => s + a.total, 0);
  const stylist = mockStylists.find(s => s.id === stylistId);
  const today = new Date().toISOString().split('T')[0];
  const todayApts = myApts.filter(a => a.date === today);
  return (
    <div className="space-y-6">
      <div className="bg-[#2C3333] rounded-xl p-6 text-white">
        <h3 className="font-heading text-lg">Buenas tardes, {stylist?.name.split(' ')[0]}!</h3>
        <p className="font-body text-sm text-white/70 mt-1">{new Date().toLocaleDateString('es-ES', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        {todayApts.length > 0 && <p className="font-label text-[#FF6B6B] mt-2">{todayApts.length} cita(s) hoy</p>}
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Calendar} value={myApts.length} label="Total Citas" accent="coral" />
        <StatCard icon={DollarSign} value={revenue} label="Ingresos" prefix="$" accent="gold" />
        <StatCard icon={Star} value={stylist?.rating || 0} label="Rating" accent="sage" />
        <StatCard icon={Image} value={mockGalleryImages.filter(g => g.stylist_id === stylistId).length} label="Fotos" accent="coral" />
      </div>
      <div>
        <h4 className="font-heading text-base text-[#2C3333] mb-3">Reservas Recientes</h4>
        <div className="space-y-2">
          {myApts.slice(0, 5).map(apt => (
            <div key={apt.id} className="flex items-center gap-3 bg-white border border-[#E5E0D6] rounded-lg p-3 card-shadow">
              <div className="w-9 h-9 rounded-full bg-[#FF6B6B]/10 flex items-center justify-center flex-shrink-0"><User size={16} className="text-[#FF6B6B]" /></div>
              <div className="flex-1 min-w-0"><p className="font-body text-sm text-[#2C3333] truncate">{apt.client_name}</p><p className="font-label text-xs text-[#6B7280]">{apt.services.join(', ')}</p></div>
              <span className={`font-label text-xs px-2 py-0.5 rounded-md capitalize ${apt.status === 'confirmed' ? 'bg-[#96CEB4]/15 text-[#5FA888]' : apt.status === 'pending' ? 'bg-[#EAB308]/10 text-[#EAB308]' : 'bg-[#EF4444]/10 text-[#EF4444]'}`}>{apt.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MyScheduleTab({ stylistId }: { stylistId: string }) {
  const myApts = mockAppointments.filter(a => a.stylist_id === stylistId);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const dayApts = myApts.filter(a => a.date === selectedDate);
  const dates = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d.toISOString().split('T')[0]; });
  return (
    <div>
      <h3 className="font-heading text-lg text-[#2C3333] mb-4">Mi Agenda</h3>
      <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
        {dates.map(date => {
          const d = new Date(date); const hasApt = myApts.some(a => a.date === date); const sel = selectedDate === date;
          return <button key={date} onClick={() => setSelectedDate(date)} className={`flex flex-col items-center p-3 rounded-xl min-w-[60px] transition-all ${sel ? 'bg-[#FF6B6B] text-white shadow-md' : 'bg-white border border-[#E5E0D6] text-[#2C3333]'}`}><span className="font-label text-[10px] uppercase">{d.toLocaleDateString('es', { weekday: 'short' })}</span><span className="font-display text-lg">{d.getDate()}</span>{hasApt && !sel && <span className="w-1.5 h-1.5 bg-[#FF6B6B] rounded-full mt-1" />}</button>;
        })}
      </div>
      <h4 className="font-body text-sm text-[#6B7280] mb-3">{new Date(selectedDate).toLocaleDateString('es', { weekday: 'long', month: 'long', day: 'numeric' })}</h4>
      {dayApts.length === 0 ? <p className="font-body text-sm text-[#6B7280] py-8 text-center">Sin citas este dia</p> : (
        <div className="space-y-2">{dayApts.map(apt => (
          <div key={apt.id} className="flex items-center gap-3 bg-white border border-[#E5E0D6] rounded-lg p-4 card-shadow">
            <div className="text-center min-w-[50px]"><p className="font-heading text-sm text-[#2C3333]">{apt.time}</p><p className="font-label text-[10px] text-[#6B7280]">{apt.duration}min</p></div>
            <div className="flex-1"><p className="font-body text-sm text-[#2C3333]">{apt.client_name}</p><p className="font-label text-xs text-[#6B7280]">{apt.services.join(', ')}</p></div>
            <span className={`font-label text-xs px-2 py-0.5 rounded-md capitalize ${apt.status === 'confirmed' ? 'bg-[#96CEB4]/15 text-[#5FA888]' : apt.status === 'pending' ? 'bg-[#EAB308]/10 text-[#EAB308]' : 'bg-[#EF4444]/10 text-[#EF4444]'}`}>{apt.status}</span>
          </div>
        ))}</div>
      )}
    </div>
  );
}

function ServicesTab({ stylistId }: { stylistId: string }) {
  const services = mockServices[stylistId] || [];
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading text-lg text-[#2C3333]">Mis Servicios</h3>
        <button onClick={() => toast('Pronto!')} className="px-4 py-2 bg-[#FF6B6B] text-white font-nav rounded-xl shadow-md text-sm hover:shadow-lg transition-all">+ Agregar</button>
      </div>
      <div className="space-y-3">
        {services.map(svc => (
          <motion.div key={svc.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between bg-white border border-[#E5E0D6] rounded-xl p-4 card-shadow">
            <div><p className="font-heading text-sm text-[#2C3333]">{svc.name}</p><p className="font-body text-xs text-[#6B7280]">{svc.category} &middot; {svc.duration} min</p></div>
            <div className="flex items-center gap-4"><p className="font-heading text-[#D4A853]">${svc.price}</p><span className={`w-2 h-2 rounded-full ${svc.active ? 'bg-[#96CEB4]' : 'bg-[#EF4444]'}`} /></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function GalleryTab({ stylistId }: { stylistId: string }) {
  const images = mockGalleryImages.filter(g => g.stylist_id === stylistId);
  return (
    <div>
      <div className="flex items-center justify-between mb-4"><h3 className="font-heading text-lg text-[#2C3333]">Mi Galeria</h3><button onClick={() => toast('Subida proximamente!')} className="px-4 py-2 bg-[#FF6B6B] text-white font-nav rounded-xl shadow-md text-sm hover:shadow-lg transition-all">+ Subir Fotos</button></div>
      {images.length === 0 ? <div className="text-center py-12 bg-[#F7F1E3] rounded-xl border-2 border-dashed border-[#E5E0D6]"><Image size={48} className="mx-auto text-[#FF6B6B] mb-3" /><p className="font-body text-sm text-[#6B7280]">Sube fotos de tus trabajos</p></div> : (
        <div className="columns-2 md:columns-3 gap-3 space-y-3">{images.map(img => (
          <div key={img.id} className="break-inside-avoid rounded-xl overflow-hidden group relative"><img src={img.image_url} alt={img.title} className="w-full object-cover rounded-xl" /><div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl"><p className="font-label text-white text-xs">{img.title}</p></div></div>
        ))}</div>
      )}
    </div>
  );
}

function MyQRTab({ stylistId }: { stylistId: string }) {
  const bookingUrl = `${window.location.origin}/reservar/${stylistId}`;
  return (
    <div className="text-center">
      <h3 className="font-heading text-lg text-[#2C3333] mb-2">Mi Codigo QR</h3>
      <p className="font-body text-sm text-[#6B7280] mb-6">Tus clientes pueden escanear para reservar directamente</p>
      <div className="bg-white border border-[#E5E0D6] rounded-xl p-8 inline-block card-shadow">
        <QRCodeSVG value={bookingUrl} size={200} fgColor="#FF6B6B" bgColor="#FFFFFF" level="M" />
        <p className="font-label text-xs text-[#6B7280] mt-4 break-all max-w-[200px]">{bookingUrl}</p>
      </div>
      <div className="flex gap-3 justify-center mt-6">
        <button onClick={() => { const svg = document.querySelector('.stylist-qr svg'); if (!svg) return; const canvas = document.createElement('canvas'); const ctx = canvas.getContext('2d'); if (!ctx) return; const img = document.createElement('img'); const svgData = new XMLSerializer().serializeToString(svg); img.onload = () => { canvas.width = 512; canvas.height = 512; ctx.fillStyle = 'white'; ctx.fillRect(0, 0, 512, 512); ctx.drawImage(img, 0, 0, 512, 512); const a = document.createElement('a'); a.download = `qr-${stylistId}.png`; a.href = canvas.toDataURL(); a.click(); toast.success('QR descargado!'); }; img.src = 'data:image/svg+xml;base64,' + btoa(svgData); }} className="px-6 py-2.5 bg-[#FF6B6B] text-white font-nav rounded-xl shadow-md text-sm hover:shadow-lg transition-all inline-flex items-center gap-2"><Download size={14} /> PNG</button>
        <button onClick={() => { navigator.clipboard.writeText(bookingUrl); toast.success('Link copiado!'); }} className="px-6 py-2.5 border border-[#FF6B6B] text-[#FF6B6B] font-nav rounded-xl text-sm hover:bg-[#FF6B6B]/5 transition-all inline-flex items-center gap-2"><LinkIcon size={14} /> Copiar</button>
      </div>
    </div>
  );
}

function ProfileTab({ stylistId }: { stylistId: string }) {
  const stylist = mockStylists.find(s => s.id === stylistId);
  return (
    <div className="bg-white border border-[#E5E0D6] rounded-xl p-6 max-w-lg card-shadow">
      <h3 className="font-heading text-lg text-[#2C3333] mb-4">Editar Perfil</h3>
      <div className="space-y-4">
        <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Nombre</label><input type="text" defaultValue={stylist?.name} className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" /></div>
        <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Bio</label><textarea defaultValue={stylist?.bio} rows={3} className="w-full px-4 py-3 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B] resize-y" /></div>
        <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Especialidades</label><div className="flex flex-wrap gap-2">{stylist?.specialties.map(s => <span key={s} className="px-3 py-1 bg-[#FF6B6B]/10 text-[#FF6B6B] rounded-md font-label text-xs">{s}</span>)}</div></div>
        <button onClick={() => toast.success('Perfil actualizado!')} className="px-6 py-2.5 bg-[#FF6B6B] text-white font-nav rounded-xl shadow-md text-sm hover:shadow-lg transition-all">Guardar Perfil</button>
      </div>
    </div>
  );
}

export default function StylistDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { user } = useAuth();
  const stylistId = user?.id ? (mockStylists.find(s => s.profile_id === user.id)?.id || 's1') : 's1';
  return (
    <div className="min-h-screen bg-[#FAFAF5]">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="lg:w-60 flex-shrink-0"><div className="bg-[#2C3333] rounded-xl p-3">
            {sidebarItems.map(item => <button key={item.tab} onClick={() => setActiveTab(item.tab)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-nav text-sm transition-all mb-1 ${activeTab === item.tab ? 'bg-[#FF6B6B] text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}`}><item.icon size={18} />{item.label}</button>)}
          </div></aside>
          <main className="flex-1 min-w-0"><motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
            {activeTab === 'dashboard' && <DashboardOverviewTab stylistId={stylistId} />}
            {activeTab === 'schedule' && <MyScheduleTab stylistId={stylistId} />}
            {activeTab === 'services' && <ServicesTab stylistId={stylistId} />}
            {activeTab === 'gallery' && <GalleryTab stylistId={stylistId} />}
            {activeTab === 'qr' && <MyQRTab stylistId={stylistId} />}
            {activeTab === 'profile' && <ProfileTab stylistId={stylistId} />}
          </motion.div></main>
        </div>
      </div>
    </div>
  );
}
