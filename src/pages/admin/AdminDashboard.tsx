import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Users, Calendar, BarChart3, DollarSign, Medal, ShoppingCart, Receipt, Package, Gift, Settings, X, Plus, QrCode, Search, Trash2, Edit3, CreditCard } from 'lucide-react';
import CountUp from 'react-countup';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';
import { mockStylists, mockAppointments, mockExpenses, mockInventory, mockClients, mockPurchases, mockGiftCards, mockDailyRegisters, mockCommissions } from '@/data/mockData';
import type { Stylist } from '@/types';

const sidebarItems = [
  { label: 'Dashboard', icon: LayoutDashboard, tab: 'dashboard' },
  { label: 'Estilistas', icon: Users, tab: 'stylists' },
  { label: 'Citas', icon: Calendar, tab: 'appointments' },
  { label: 'Clientes', icon: Users, tab: 'clients' },
  { label: 'Gift Cards', icon: Gift, tab: 'giftcards' },
  { label: 'Gastos', icon: DollarSign, tab: 'gastos' },
  { label: 'Compras', icon: ShoppingCart, tab: 'compras' },
  { label: 'Inventario', icon: Package, tab: 'inventory' },
  { label: 'Cierre de Caja', icon: Receipt, tab: 'caja' },
  { label: 'Comisiones', icon: CreditCard, tab: 'commissions' },
  { label: 'QR Codes', icon: QrCode, tab: 'qrcodes' },
  { label: 'Reportes', icon: BarChart3, tab: 'reports' },
  { label: 'Configuracion', icon: Settings, tab: 'settings' },
];

function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <AnimatePresence><motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black/50 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.2 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-[#E5E0D6]"><h3 className="font-heading text-lg text-[#2C3333]">{title}</h3><button onClick={onClose} className="text-[#6B7280] hover:text-[#EF4444] transition-colors"><X size={20} /></button></div>
        <div className="p-6">{children}</div>
      </motion.div>
    </motion.div></AnimatePresence>
  );
}

function StatCard({ icon: Icon, value, label, prefix = '', suffix = '', accent = 'coral' }: { icon: typeof Calendar; value: number; label: string; prefix?: string; suffix?: string; accent?: 'coral' | 'sage' | 'gold' }) {
  const accentClass = accent === 'coral' ? 'text-[#FF6B6B]' : accent === 'sage' ? 'text-[#96CEB4]' : 'text-[#D4A853]';
  return <div className="bg-white border border-[#E5E0D6] rounded-xl p-5 card-shadow"><Icon size={20} className={`${accentClass} mb-3`} /><p className="font-display text-2xl text-[#2C3333]">{prefix}<CountUp end={value} duration={1.5} />{suffix}</p><p className="font-label text-[#6B7280] mt-1">{label}</p></div>;
}

/* ─── DASHBOARD ─── */
function DashboardOverviewTab() {
  const totalStylists = mockStylists.filter(s => s.active).length;
  const todayApts = mockAppointments.filter(a => a.date === new Date().toISOString().split('T')[0]);
  const monthlyRevenue = mockAppointments.filter(a => a.status === 'completed').reduce((s, a) => s + a.total, 0);
  const monthlyExpenses = mockExpenses.filter(e => e.date.startsWith('2026-04')).reduce((s, e) => s + e.amount, 0);
  const topStylists = useMemo(() => [...mockStylists].map(s => ({ ...s, aptCount: mockAppointments.filter(a => a.stylist_id === s.id).length, revenue: mockAppointments.filter(a => a.stylist_id === s.id && a.status === 'completed').reduce((sum, a) => sum + a.total, 0) })).sort((a, b) => b.aptCount - a.aptCount).slice(0, 5), []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} value={totalStylists} label="Estilistas" accent="coral" />
        <StatCard icon={Calendar} value={todayApts.length} label="Citas Hoy" accent="sage" />
        <StatCard icon={DollarSign} value={monthlyRevenue} label="Ingresos" prefix="$" accent="gold" />
        <StatCard icon={DollarSign} value={monthlyExpenses} label="Gastos" prefix="$" accent="coral" />
      </div>
      <div className="bg-white border border-[#E5E0D6] rounded-xl p-6 card-shadow">
        <h4 className="font-heading text-base text-[#2C3333] mb-4">Ingresos vs Gastos</h4>
        <div className="h-48 flex items-end gap-1">{Array.from({ length: 30 }, (_, i) => { const h = 20 + Math.random() * 80; return <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: i * 0.02, duration: 0.5 }} className="flex-1 bg-[#FF6B6B]/30 rounded-t hover:bg-[#FF6B6B]/50 transition-colors" />; })}</div>
        <div className="flex items-center gap-6 mt-4"><div className="flex items-center gap-2"><span className="w-3 h-3 bg-[#FF6B6B]/50 rounded"/><span className="font-label text-xs text-[#6B7280]">Ingresos</span></div><div className="flex items-center gap-2"><span className="w-3 h-3 bg-[#EF4444]/40 rounded"/><span className="font-label text-xs text-[#6B7280]">Gastos</span></div><div className="ml-auto font-heading text-sm text-[#96CEB4]">Neto: ${monthlyRevenue - monthlyExpenses}</div></div>
      </div>
      <div className="bg-white border border-[#E5E0D6] rounded-xl p-6 card-shadow">
        <h4 className="font-heading text-base text-[#2C3333] mb-4">Top Estilistas</h4>
        <div className="space-y-3">{topStylists.map((s, i) => (
          <div key={s.id} className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-[#FF6B6B]/10 flex items-center justify-center flex-shrink-0">{i < 3 ? <Medal size={16} className={i === 0 ? 'text-[#D4A853]' : i === 1 ? 'text-gray-400' : 'text-[#CD7F32]'} /> : <span className="font-label text-xs text-[#6B7280]">{i + 1}</span>}</div>
            <img src={s.avatar} alt={s.name} className="w-9 h-9 rounded-full object-cover" /><div className="flex-1"><p className="font-body text-sm text-[#2C3333]">{s.name}</p></div>
            <span className="font-label text-xs text-[#6B7280]">{s.aptCount} citas</span><span className="font-heading text-sm text-[#D4A853]">${s.revenue}</span>
          </div>
        ))}</div>
      </div>
    </div>
  );
}

/* ─── STYLISTS ─── */
function ManageStylistsTab() {
  const [stylists, setStylists] = useState(mockStylists);
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState<string | null>(null);
  const [showQR, setShowQR] = useState<string | null>(null);
  const [showDelete, setShowDelete] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', bio: '', specialties: '', priceFrom: '', active: true });

  const filtered = stylists.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  const handleAdd = () => { const newS: Stylist = { id: `s${Date.now()}`, profile_id: `p${Date.now()}`, name: form.name, avatar: '/stylist-1.jpg', bio: form.bio, specialties: form.specialties.split(',').map(s => s.trim()).filter(Boolean), rating: 5, reviewCount: 0, priceFrom: Number(form.priceFrom) || 0, active: form.active, workHours: { mon: { start: '09:00', end: '18:00' }, tue: { start: '09:00', end: '18:00' }, wed: { start: '09:00', end: '18:00' }, thu: { start: '09:00', end: '18:00' }, fri: { start: '09:00', end: '18:00' }, sat: { start: '10:00', end: '16:00' }, sun: null } }; setStylists([...stylists, newS]); setShowAdd(false); setForm({ name: '', bio: '', specialties: '', priceFrom: '', active: true }); toast.success('Estilista agregado!'); };
  const handleEdit = () => { if (!showEdit) return; setStylists(stylists.map(s => s.id === showEdit ? { ...s, name: form.name, bio: form.bio, specialties: form.specialties.split(',').map(s => s.trim()).filter(Boolean), priceFrom: Number(form.priceFrom) || 0, active: form.active } : s)); setShowEdit(null); toast.success('Actualizado!'); };
  const handleDelete = () => { if (!showDelete) return; setStylists(stylists.filter(s => s.id !== showDelete)); setShowDelete(null); toast.success('Eliminado!'); };
  const openEdit = (s: Stylist) => { setForm({ name: s.name, bio: s.bio, specialties: s.specialties.join(', '), priceFrom: String(s.priceFrom), active: s.active }); setShowEdit(s.id); };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <h3 className="font-heading text-lg text-[#2C3333]">Estilistas ({stylists.length})</h3>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-none">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar..." className="pl-9 pr-4 h-9 border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B] w-full sm:w-48" />
          </div>
          <button onClick={() => { setForm({ name: '', bio: '', specialties: '', priceFrom: '', active: true }); setShowAdd(true); }} className="flex items-center gap-1 px-4 py-2 bg-[#FF6B6B] text-white font-nav rounded-xl shadow-md text-sm hover:shadow-lg transition-all whitespace-nowrap"><Plus size={14} /> Agregar</button>
        </div>
      </div>
      <div className="bg-white border border-[#E5E0D6] rounded-xl overflow-hidden card-shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-[#E5E0D6]">
              <th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Estilista</th>
              <th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Especialidades</th>
              <th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Rating</th>
              <th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Desde</th>
              <th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Estado</th>
              <th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Acciones</th>
            </tr></thead>
            <tbody>{filtered.map(s => (
              <tr key={s.id} className="border-b border-[#E5E0D6] last:border-0 hover:bg-[#F7F1E3]/50">
                <td className="px-4 py-3"><div className="flex items-center gap-3"><img src={s.avatar} alt={s.name} className="w-9 h-9 rounded-full object-cover" /><span className="font-body text-sm text-[#2C3333]">{s.name}</span></div></td>
                <td className="px-4 py-3"><div className="flex flex-wrap gap-1">{s.specialties.map(sp => <span key={sp} className="font-label text-[10px] px-2 py-0.5 bg-[#FF6B6B]/10 text-[#FF6B6B] rounded-md">{sp}</span>)}</div></td>
                <td className="px-4 py-3 font-body text-sm text-[#D4A853]">{s.rating}</td>
                <td className="px-4 py-3 font-body text-xs text-[#2C3333]">${s.priceFrom}</td>
                <td className="px-4 py-3"><span className={`font-label text-xs px-2.5 py-0.5 rounded-md ${s.active ? 'bg-[#96CEB4]/15 text-[#5FA888]' : 'bg-[#EF4444]/10 text-[#EF4444]'}`}>{s.active ? 'Activo' : 'Inactivo'}</span></td>
                <td className="px-4 py-3"><div className="flex gap-2">
                  <button onClick={() => setShowQR(s.id)} className="text-[#6B7280] hover:text-[#FF6B6B] p-1" title="Ver QR"><QrCode size={14} /></button>
                  <button onClick={() => openEdit(s)} className="text-[#6B7280] hover:text-[#FF6B6B] p-1" title="Editar"><Edit3 size={14} /></button>
                  <button onClick={() => setShowDelete(s.id)} className="text-[#6B7280] hover:text-[#EF4444] p-1" title="Eliminar"><Trash2 size={14} /></button>
                </div></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Agregar Estilista">
        <div className="space-y-4">
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Nombre</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" placeholder="Ej: Maria Lopez" /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Bio</label><textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} rows={2} className="w-full px-4 py-3 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B] resize-y" placeholder="Breve descripcion..." /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Especialidades (separadas por coma)</label><input value={form.specialties} onChange={e => setForm({ ...form, specialties: e.target.value })} className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" placeholder="Ej: Color, Corte, Maquillaje" /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Precio inicial ($)</label><input type="number" value={form.priceFrom} onChange={e => setForm({ ...form, priceFrom: e.target.value })} className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" placeholder="25" /></div>
          <div className="flex items-center gap-3"><button onClick={() => setForm({ ...form, active: !form.active })} className={`w-11 h-6 rounded-full transition-all relative ${form.active ? 'bg-[#FF6B6B]' : 'bg-[#E5E0D6]'}`}><span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${form.active ? 'left-[22px]' : 'left-0.5'}`} /></button><span className="font-body text-sm text-[#6B7280]">{form.active ? 'Activo' : 'Inactivo'}</span></div>
          <button onClick={handleAdd} disabled={!form.name} className={`w-full h-11 rounded-lg font-nav text-sm ${form.name ? 'bg-[#FF6B6B] text-white shadow-md hover:shadow-lg' : 'bg-[#E5E0D6] text-[#6B7280] cursor-not-allowed'} transition-all`}>Agregar Estilista</button>
        </div>
      </Modal>

      <Modal open={!!showEdit} onClose={() => setShowEdit(null)} title="Editar Estilista">
        <div className="space-y-4">
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Nombre</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Bio</label><textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} rows={2} className="w-full px-4 py-3 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B] resize-y" /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Especialidades</label><input value={form.specialties} onChange={e => setForm({ ...form, specialties: e.target.value })} className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Precio inicial ($)</label><input type="number" value={form.priceFrom} onChange={e => setForm({ ...form, priceFrom: e.target.value })} className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" /></div>
          <div className="flex items-center gap-3"><button onClick={() => setForm({ ...form, active: !form.active })} className={`w-11 h-6 rounded-full transition-all relative ${form.active ? 'bg-[#FF6B6B]' : 'bg-[#E5E0D6]'}`}><span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${form.active ? 'left-[22px]' : 'left-0.5'}`} /></button><span className="font-body text-sm text-[#6B7280]">{form.active ? 'Activo' : 'Inactivo'}</span></div>
          <button onClick={handleEdit} className="w-full h-11 rounded-lg font-nav text-sm bg-[#FF6B6B] text-white shadow-md hover:shadow-lg transition-all">Guardar Cambios</button>
        </div>
      </Modal>

      <Modal open={!!showQR} onClose={() => setShowQR(null)} title="Codigo QR del Estilista">
        {showQR && <div className="text-center">
          <p className="font-heading text-sm text-[#2C3333] mb-4">{stylists.find(s => s.id === showQR)?.name}</p>
          <div className="bg-white border border-[#E5E0D6] rounded-xl p-6 inline-block"><QRCodeSVG value={`${window.location.origin}/reservar/${showQR}`} size={180} fgColor="#FF6B6B" bgColor="#FFFFFF" level="M" /></div>
          <p className="font-label text-xs text-[#6B7280] mt-3 break-all">{`${window.location.origin}/reservar/${showQR}`}</p>
          <button onClick={() => { navigator.clipboard.writeText(`${window.location.origin}/reservar/${showQR}`); toast.success('Copiado!'); }} className="mt-4 px-6 py-2 border border-[#FF6B6B] text-[#FF6B6B] rounded-lg font-nav text-sm hover:bg-[#FF6B6B] hover:text-white transition-all">Copiar Link</button>
        </div>}
      </Modal>

      <Modal open={!!showDelete} onClose={() => setShowDelete(null)} title="Confirmar Eliminacion">
        <p className="font-body text-sm text-[#6B7280] mb-4">Estas seguro de eliminar este estilista? Esta accion no se puede deshacer.</p>
        <div className="flex gap-3">
          <button onClick={() => setShowDelete(null)} className="flex-1 h-10 border border-[#E5E0D6] rounded-lg font-nav text-sm text-[#6B7280] hover:bg-[#F7F1E3] transition-all">Cancelar</button>
          <button onClick={handleDelete} className="flex-1 h-10 bg-[#EF4444] text-white rounded-lg font-nav text-sm hover:bg-[#dc2626] transition-all">Eliminar</button>
        </div>
      </Modal>
    </div>
  );
}

/* ─── APPOINTMENTS ─── */
function AllAppointmentsTab() {
  const [statusFilter, setStatusFilter] = useState('all');
  const filtered = statusFilter === 'all' ? mockAppointments : mockAppointments.filter(a => a.status === statusFilter);
  return (
    <div>
      <h3 className="font-heading text-lg text-[#2C3333] mb-4">Todas las Citas</h3>
      <div className="flex gap-2 mb-4 overflow-x-auto">{['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(s => <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1.5 rounded-lg font-label text-xs capitalize transition-all ${statusFilter === s ? 'bg-[#FF6B6B] text-white' : 'bg-white border border-[#E5E0D6] text-[#6B7280]'}`}>{s === 'all' ? 'Todas' : s}</button>)}</div>
      <div className="bg-white border border-[#E5E0D6] rounded-xl overflow-hidden card-shadow">
        <div className="overflow-x-auto"><table className="w-full">
          <thead><tr className="border-b border-[#E5E0D6]">
            <th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Fecha/Hora</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Cliente</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Estilista</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Servicios</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Total</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Estado</th>
          </tr></thead>
          <tbody>{filtered.map(a => (
            <tr key={a.id} className="border-b border-[#E5E0D6] last:border-0 hover:bg-[#F7F1E3]/50">
              <td className="px-4 py-3 font-body text-xs text-[#2C3333]">{a.date}<br/>{a.time}</td>
              <td className="px-4 py-3 font-body text-xs text-[#2C3333]">{a.client_name}</td>
              <td className="px-4 py-3 font-body text-xs text-[#2C3333]">{a.stylist_name}</td>
              <td className="px-4 py-3 font-body text-xs text-[#6B7280]">{a.services.join(', ')}</td>
              <td className="px-4 py-3 font-heading text-xs text-[#D4A853]">${a.total}</td>
              <td className="px-4 py-3"><span className={`font-label text-[10px] px-2 py-0.5 rounded-md capitalize ${a.status === 'confirmed' ? 'bg-[#96CEB4]/15 text-[#5FA888]' : a.status === 'pending' ? 'bg-[#EAB308]/10 text-[#EAB308]' : a.status === 'completed' ? 'bg-[#96CEB4]/15 text-[#5FA888]' : 'bg-[#EF4444]/10 text-[#EF4444]'}`}>{a.status}</span></td>
            </tr>
          ))}</tbody>
        </table></div>
      </div>
    </div>
  );
}

/* ─── CLIENTS ─── */
function ClientsTab() {
  const [search, setSearch] = useState('');
  const [showDetail, setShowDetail] = useState<string | null>(null);
  const filtered = mockClients.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search));
  const clientDetail = mockClients.find(c => c.id === showDetail);
  return (
    <div>
      <div className="flex items-center justify-between mb-4"><h3 className="font-heading text-lg text-[#2C3333]">Clientes ({mockClients.length})</h3>
        <div className="relative"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" /><input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar clientes..." className="pl-9 pr-4 h-9 border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B] w-48" /></div>
      </div>
      <div className="bg-white border border-[#E5E0D6] rounded-xl overflow-hidden card-shadow">
        <div className="overflow-x-auto"><table className="w-full">
          <thead><tr className="border-b border-[#E5E0D6]">
            <th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Cliente</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Telefono</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Visitas</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Gasto Total</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Ultima Visita</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Acciones</th>
          </tr></thead>
          <tbody>{filtered.map(c => (
            <tr key={c.id} className="border-b border-[#E5E0D6] last:border-0 hover:bg-[#F7F1E3]/50">
              <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="w-9 h-9 rounded-full bg-[#FF6B6B]/10 flex items-center justify-center"><Users size={16} className="text-[#FF6B6B]" /></div><div><p className="font-body text-sm text-[#2C3333]">{c.name}</p>{c.email && <p className="font-label text-[10px] text-[#6B7280]">{c.email}</p>}</div></div></td>
              <td className="px-4 py-3 font-body text-xs text-[#6B7280]">{c.phone}</td><td className="px-4 py-3 font-body text-xs text-[#2C3333]">{c.visits}</td>
              <td className="px-4 py-3 font-heading text-xs text-[#D4A853]">${c.totalSpent}</td><td className="px-4 py-3 font-body text-xs text-[#6B7280]">{c.lastVisit}</td>
              <td className="px-4 py-3"><button onClick={() => setShowDetail(c.id)} className="text-[#FF6B6B] font-label text-xs hover:underline">Ver</button></td>
            </tr>
          ))}</tbody>
        </table></div>
      </div>
      <Modal open={!!showDetail} onClose={() => setShowDetail(null)} title="Detalle del Cliente">
        {clientDetail && <div className="space-y-3">
          <div className="flex items-center gap-4"><div className="w-14 h-14 rounded-full bg-[#FF6B6B]/10 flex items-center justify-center"><Users size={24} className="text-[#FF6B6B]" /></div><div><p className="font-heading text-base text-[#2C3333]">{clientDetail.name}</p><p className="font-body text-xs text-[#6B7280]">{clientDetail.phone}</p></div></div>
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E5E0D6]">
            <div className="bg-[#F7F1E3] rounded-lg p-3"><p className="font-label text-[10px] text-[#6B7280]">Visitas Totales</p><p className="font-display text-xl text-[#2C3333]">{clientDetail.visits}</p></div>
            <div className="bg-[#F7F1E3] rounded-lg p-3"><p className="font-label text-[10px] text-[#6B7280]">Gasto Total</p><p className="font-display text-xl text-[#D4A853]">${clientDetail.totalSpent}</p></div>
          </div>
          {clientDetail.favoriteStylist && <p className="font-body text-sm text-[#6B7280]"><span className="text-[#FF6B6B]">Estilista Favorito:</span> {clientDetail.favoriteStylist}</p>}
          {clientDetail.notes && <p className="font-body text-sm text-[#6B7280]"><span className="text-[#FF6B6B]">Notas:</span> {clientDetail.notes}</p>}
        </div>}
      </Modal>
    </div>
  );
}

/* ─── GASTOS ─── */
function GastosTab() {
  const [catFilter, setCatFilter] = useState('all');
  const cats = ['all', 'rent', 'supplies', 'utilities', 'salary', 'marketing', 'equipment', 'other'];
  const catLabels: Record<string, string> = { all: 'Todos', rent: 'Renta', supplies: 'Suministros', utilities: 'Servicios', salary: 'Nomina', marketing: 'Marketing', equipment: 'Equipos', other: 'Otros' };
  const filtered = catFilter === 'all' ? mockExpenses : mockExpenses.filter(e => e.category === catFilter);
  const totalPaid = filtered.filter(e => e.paid).reduce((s, e) => s + e.amount, 0);
  const totalPending = filtered.filter(e => !e.paid).reduce((s, e) => s + e.amount, 0);
  const catColors: Record<string, string> = { rent: 'bg-[#FF6B6B]', supplies: 'bg-[#2C3333]', utilities: 'bg-[#EAB308]', salary: 'bg-[#96CEB4]', marketing: 'bg-[#3B82F6]', equipment: 'bg-[#8B5CF6]', other: 'bg-[#6B7280]' };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h3 className="font-heading text-lg text-[#2C3333]">Gastos</h3>
        <div className="flex gap-2 flex-wrap">{cats.map(c => <button key={c} onClick={() => setCatFilter(c)} className={`px-3 py-1 rounded-lg font-label text-[10px] capitalize transition-all ${catFilter === c ? 'bg-[#FF6B6B] text-white' : 'bg-white border border-[#E5E0D6] text-[#6B7280]'}`}>{catLabels[c]}</button>)}</div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-[#E5E0D6] rounded-xl p-4 card-shadow text-center"><p className="font-label text-[10px] text-[#6B7280]">Total</p><p className="font-display text-xl text-[#2C3333]">${totalPaid + totalPending}</p></div>
        <div className="bg-white border border-[#E5E0D6] rounded-xl p-4 card-shadow text-center"><p className="font-label text-[10px] text-[#96CEB4]">Pagado</p><p className="font-display text-xl text-[#5FA888]">${totalPaid}</p></div>
        <div className="bg-white border border-[#E5E0D6] rounded-xl p-4 card-shadow text-center"><p className="font-label text-[10px] text-[#EF4444]">Pendiente</p><p className="font-display text-xl text-[#EF4444]">${totalPending}</p></div>
      </div>
      <div className="bg-white border border-[#E5E0D6] rounded-xl p-5 card-shadow">
        <h4 className="font-heading text-sm text-[#2C3333] mb-3">Por Categoria</h4>
        <div className="space-y-2">{cats.filter(c => c !== 'all').map(cat => {
          const catTotal = mockExpenses.filter(e => e.category === cat).reduce((s, e) => s + e.amount, 0);
          const pct = (catTotal / (totalPaid + totalPending)) * 100;
          return <div key={cat} className="flex items-center gap-3"><span className="font-label text-[10px] text-[#6B7280] w-24">{catLabels[cat]}</span><div className="flex-1 h-3 bg-[#F7F1E3] rounded-full overflow-hidden"><div className={`h-full ${catColors[cat]} rounded-full`} style={{ width: `${Math.max(pct, 3)}%` }} /></div><span className="font-body text-xs text-[#2C3333] w-14 text-right">${catTotal}</span></div>;
        })}</div>
      </div>
      <div className="bg-white border border-[#E5E0D6] rounded-xl overflow-hidden card-shadow">
        <div className="overflow-x-auto"><table className="w-full">
          <thead><tr className="border-b border-[#E5E0D6]">
            <th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Fecha</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Categoria</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Descripcion</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Monto</th><th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Estado</th>
          </tr></thead>
          <tbody>{filtered.map(e => (
            <tr key={e.id} className="border-b border-[#E5E0D6] last:border-0 hover:bg-[#F7F1E3]/50">
              <td className="px-4 py-3 font-body text-xs text-[#2C3333]">{e.date}</td>
              <td className="px-4 py-3"><span className={`font-label text-[10px] px-2 py-0.5 rounded-md ${catColors[e.category]} text-white`}>{catLabels[e.category]}</span></td>
              <td className="px-4 py-3 font-body text-xs text-[#2C3333]">{e.description}</td>
              <td className="px-4 py-3 font-heading text-xs text-[#EF4444]">${e.amount}</td>
              <td className="px-4 py-3"><span className={`font-label text-[10px] px-2 py-0.5 rounded-md ${e.paid ? 'bg-[#96CEB4]/15 text-[#5FA888]' : 'bg-[#EAB308]/10 text-[#EAB308]'}`}>{e.paid ? 'Pagado' : 'Pendiente'}</span></td>
            </tr>
          ))}</tbody>
        </table></div>
      </div>
    </div>
  );
}

/* ─── COMPRAS ─── */
function ComprasTab() {
  const [statusFilter, setStatusFilter] = useState('all');
  const filtered = statusFilter === 'all' ? mockPurchases : mockPurchases.filter(p => p.status === statusFilter);
  const totalSpent = mockPurchases.filter(p => p.status === 'received').reduce((s, p) => s + p.total, 0);
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div><h3 className="font-heading text-lg text-[#2C3333]">Compras</h3><p className="font-label text-xs text-[#6B7280]">Total recibido: <span className="text-[#D4A853]">${totalSpent.toFixed(2)}</span></p></div>
        <div className="flex gap-2">{['all', 'pending', 'received', 'cancelled'].map(s => <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1 rounded-lg font-label text-[10px] capitalize transition-all ${statusFilter === s ? 'bg-[#FF6B6B] text-white' : 'bg-white border border-[#E5E0D6] text-[#6B7280]'}`}>{s === 'all' ? 'Todas' : s === 'received' ? 'Recibidas' : s === 'pending' ? 'Pendientes' : 'Canceladas'}</button>)}</div>
      </div>
      <div className="space-y-3">{filtered.map(p => (
        <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-[#E5E0D6] rounded-xl p-4 card-shadow">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3"><span className={`font-label text-[10px] px-2 py-0.5 rounded-md capitalize ${p.status === 'received' ? 'bg-[#96CEB4]/15 text-[#5FA888]' : p.status === 'pending' ? 'bg-[#EAB308]/10 text-[#EAB308]' : 'bg-[#EF4444]/10 text-[#EF4444]'}`}>{p.status === 'received' ? 'Recibida' : p.status === 'pending' ? 'Pendiente' : 'Cancelada'}</span><p className="font-body text-sm text-[#2C3333]">{p.supplier}</p></div><p className="font-heading text-sm text-[#D4A853]">${p.total.toFixed(2)}</p>
          </div>
          <p className="font-label text-[10px] text-[#6B7280] mb-2">{p.date}</p>
          <div className="space-y-1">{p.items.map((item, i) => <div key={i} className="flex items-center justify-between text-xs"><span className="font-body text-[#6B7280]">{item.name} x{item.qty}</span><span className="font-body text-[#2C3333]">${(item.qty * item.unitPrice).toFixed(2)}</span></div>)}</div>
        </motion.div>
      ))}</div>
    </div>
  );
}

/* ─── INVENTORY ─── */
function InventoryTab() {
  const [lowStock, setLowStock] = useState(false);
  const filtered = lowStock ? mockInventory.filter(i => i.quantity <= i.minStock) : mockInventory;
  const lowCount = mockInventory.filter(i => i.quantity <= i.minStock).length;
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3"><h3 className="font-heading text-lg text-[#2C3333]">Inventario</h3>{lowCount > 0 && <span className="font-label text-[10px] px-2.5 py-0.5 bg-[#EF4444]/10 text-[#EF4444] rounded-md">{lowCount} stock bajo</span>}</div>
        <button onClick={() => setLowStock(!lowStock)} className={`px-4 py-1.5 rounded-lg font-label text-xs transition-all ${lowStock ? 'bg-[#EF4444] text-white' : 'bg-white border border-[#E5E0D6] text-[#6B7280]'}`}>{lowStock ? 'Ver Todo' : 'Solo Stock Bajo'}</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">{filtered.map(item => {
        const isLow = item.quantity <= item.minStock;
        return <motion.div key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`bg-white border rounded-xl p-4 card-shadow ${isLow ? 'border-[#EF4444]/50' : 'border-[#E5E0D6]'}`}>
          <div className="flex items-start justify-between">
            <div><p className="font-body text-sm text-[#2C3333]">{item.name}</p><p className="font-label text-[10px] text-[#6B7280]">{item.category} &middot; {item.supplier}</p></div>
            {isLow && <span className="font-label text-[10px] px-2 py-0.5 bg-[#EF4444]/10 text-[#EF4444] rounded-md">Bajo</span>}
          </div>
          <div className="mt-3 flex items-center gap-3"><div className="flex-1 h-2 bg-[#F7F1E3] rounded-full overflow-hidden"><div className={`h-full rounded-full ${isLow ? 'bg-[#EF4444]' : 'bg-[#96CEB4]'}`} style={{ width: `${Math.min((item.quantity / (item.minStock * 3)) * 100, 100)}%` }} /></div><span className="font-heading text-xs text-[#2C3333]">{item.quantity}/{item.minStock}</span></div>
          <div className="flex items-center justify-between mt-2"><span className="font-label text-[10px] text-[#6B7280]">${item.unitCost}/unidad</span><span className="font-label text-[10px] text-[#6B7280]">{item.lastRestocked}</span></div>
        </motion.div>;
      })}</div>
    </div>
  );
}

/* ─── CIERRE DE CAJA ─── */
function CierreCajaTab() {
  return (
    <div className="space-y-6">
      <h3 className="font-heading text-lg text-[#2C3333]">Cierre de Caja</h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={DollarSign} value={mockDailyRegisters.reduce((s, r) => s + r.cashSales, 0)} label="Total Efectivo" prefix="$" accent="coral" />
        <StatCard icon={CreditCard} value={mockDailyRegisters.reduce((s, r) => s + r.cardSales, 0)} label="Total Tarjeta" prefix="$" accent="sage" />
        <StatCard icon={DollarSign} value={mockDailyRegisters.reduce((s, r) => s + r.tips, 0)} label="Total Propinas" prefix="$" accent="gold" />
        <StatCard icon={DollarSign} value={Math.round(mockDailyRegisters.reduce((s, r) => s + r.closingBalance, 0) / mockDailyRegisters.length)} label="Cierre Promedio" prefix="$" accent="coral" />
      </div>
      <div className="bg-white border border-[#E5E0D6] rounded-xl overflow-hidden card-shadow">
        <div className="overflow-x-auto"><table className="w-full">
          <thead><tr className="border-b border-[#E5E0D6] bg-[#F7F1E3]">
            <th className="text-left font-label text-xs text-[#6B7280] px-4 py-3">Fecha</th><th className="text-right font-label text-xs text-[#6B7280] px-4 py-3">Efectivo</th><th className="text-right font-label text-xs text-[#6B7280] px-4 py-3">Tarjeta</th><th className="text-right font-label text-xs text-[#6B7280] px-4 py-3">Propinas</th><th className="text-right font-label text-xs text-[#6B7280] px-4 py-3">Gastos</th><th className="text-right font-label text-xs text-[#6B7280] px-4 py-3">Cierre</th><th className="text-center font-label text-xs text-[#6B7280] px-4 py-3">Citas</th>
          </tr></thead>
          <tbody>{[...mockDailyRegisters].reverse().map(r => (
            <tr key={r.id} className="border-b border-[#E5E0D6] last:border-0 hover:bg-[#F7F1E3]/50">
              <td className="px-4 py-3 font-body text-xs text-[#2C3333]">{r.date}</td>
              <td className="px-4 py-3 font-body text-xs text-[#96CEB4] text-right">${r.cashSales}</td>
              <td className="px-4 py-3 font-body text-xs text-[#3B82F6] text-right">${r.cardSales}</td>
              <td className="px-4 py-3 font-body text-xs text-[#D4A853] text-right">${r.tips}</td>
              <td className="px-4 py-3 font-body text-xs text-[#EF4444] text-right">${r.expenses}</td>
              <td className="px-4 py-3 font-heading text-xs text-[#2C3333] text-right">${r.closingBalance}</td>
              <td className="px-4 py-3 font-body text-xs text-[#6B7280] text-center">{r.appointmentCount}</td>
            </tr>
          ))}</tbody>
        </table></div>
      </div>
    </div>
  );
}

/* ─── COMMISSIONS ─── */
function CommissionsTab() {
  const totalCommissions = mockCommissions.reduce((s, c) => s + c.commissionAmount, 0);
  const totalTips = mockCommissions.reduce((s, c) => s + c.tips, 0);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-lg text-[#2C3333]">Comisiones de Estilistas</h3>
        <div className="flex gap-4">
          <div className="text-right"><p className="font-label text-[10px] text-[#6B7280]">Total Comisiones</p><p className="font-display text-lg text-[#FF6B6B]">${totalCommissions.toFixed(2)}</p></div>
          <div className="text-right"><p className="font-label text-[10px] text-[#6B7280]">Total Propinas</p><p className="font-display text-lg text-[#D4A853]">${totalTips}</p></div>
        </div>
      </div>
      <div className="space-y-3">{mockCommissions.map((c, i) => (
        <motion.div key={c.stylistId} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }} className="bg-white border border-[#E5E0D6] rounded-xl p-5 card-shadow">
          <div className="flex items-center justify-between mb-3"><p className="font-heading text-sm text-[#2C3333]">{c.stylistName}</p><span className="font-label text-[10px] text-[#6B7280]">{c.period} &middot; {(c.commissionRate * 100).toFixed(0)}%</span></div>
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-[#F7F1E3] rounded-lg p-2 text-center"><p className="font-label text-[9px] text-[#6B7280]">Servicios</p><p className="font-heading text-xs text-[#2C3333]">${c.servicesRevenue}</p></div>
            <div className="bg-[#F7F1E3] rounded-lg p-2 text-center"><p className="font-label text-[9px] text-[#6B7280]">Productos</p><p className="font-heading text-xs text-[#2C3333]">${c.productSales}</p></div>
            <div className="bg-[#FF6B6B]/10 rounded-lg p-2 text-center"><p className="font-label text-[9px] text-[#FF6B6B]">Comision</p><p className="font-heading text-xs text-[#FF6B6B]">${c.commissionAmount.toFixed(2)}</p></div>
            <div className="bg-[#D4A853]/10 rounded-lg p-2 text-center"><p className="font-label text-[9px] text-[#D4A853]">Propinas</p><p className="font-heading text-xs text-[#D4A853]">${c.tips}</p></div>
          </div>
        </motion.div>
      ))}</div>
    </div>
  );
}

/* ─── QR CODES ─── */
function QRCodesTab() {
  return (
    <div className="space-y-6">
      <h3 className="font-heading text-lg text-[#2C3333]">Codigos QR de Estilistas</h3>
      <p className="font-body text-sm text-[#6B7280]">Cada estilista tiene un QR unico que enlaza directamente a su pagina de reserva. Imprime y exhibe en cada estacion.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockStylists.map(s => (
          <motion.div key={s.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white border border-[#E5E0D6] rounded-xl p-6 card-shadow text-center">
            <img src={s.avatar} alt={s.name} className="w-16 h-16 rounded-full object-cover mx-auto mb-3" />
            <p className="font-heading text-sm text-[#2C3333] mb-1">{s.name}</p>
            <p className="font-label text-[10px] text-[#6B7280] mb-4">{s.specialties.join(', ')}</p>
            <div className="bg-white border border-[#E5E0D6] rounded-lg p-4 inline-block mb-3"><QRCodeSVG value={`${typeof window !== 'undefined' ? window.location.origin : ''}/reservar/${s.id}`} size={140} fgColor="#FF6B6B" bgColor="#FFFFFF" level="M" /></div>
            <p className="font-label text-[9px] text-[#6B7280] break-all mb-3">{typeof window !== 'undefined' ? window.location.origin : ''}/reservar/{s.id}</p>
            <button onClick={() => { navigator.clipboard.writeText(`${window.location.origin}/reservar/${s.id}`); toast.success('Link copiado!'); }} className="px-4 py-1.5 border border-[#FF6B6B] text-[#FF6B6B] rounded-lg font-label text-xs hover:bg-[#FF6B6B] hover:text-white transition-all">Copiar Link</button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── GIFT CARDS ─── */
function GiftCardsTab() {
  const [showAddGC, setShowAddGC] = useState(false);
  const [gcForm, setGcForm] = useState({ purchaserName: '', amount: '' });
  const [giftCards, setGiftCards] = useState(mockGiftCards);
  const activeCards = giftCards.filter(g => g.active);
  const totalBalance = activeCards.reduce((s, g) => s + g.balance, 0);
  const handleAddGC = () => {
    if (!gcForm.purchaserName || !gcForm.amount) return;
    setGiftCards([...giftCards, { id: `gc${Date.now()}`, code: `SALON-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(Math.random() * 999)}`, balance: Number(gcForm.amount), originalAmount: Number(gcForm.amount), purchaserName: gcForm.purchaserName, issueDate: new Date().toISOString().split('T')[0], expiryDate: new Date(Date.now() + 365 * 86400000).toISOString().split('T')[0], active: true }]);
    setGcForm({ purchaserName: '', amount: '' }); setShowAddGC(false); toast.success('Gift card creada!');
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><div><h3 className="font-heading text-lg text-[#2C3333]">Gift Cards</h3><p className="font-label text-xs text-[#6B7280]">{activeCards.length} activas &middot; Balance total: <span className="text-[#D4A853]">${totalBalance}</span></p></div><button onClick={() => setShowAddGC(true)} className="flex items-center gap-1 px-4 py-2 bg-[#FF6B6B] text-white font-nav rounded-xl shadow-md text-sm hover:shadow-lg transition-all"><Plus size={14} /> Nueva</button></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {giftCards.map(gc => (
          <motion.div key={gc.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`bg-white border rounded-xl p-5 card-shadow ${gc.active ? 'border-[#E5E0D6]' : 'border-[#6B7280]/30 opacity-60'}`}>
            <div className="flex items-center justify-between mb-3"><Gift size={18} className={gc.active ? 'text-[#FF6B6B]' : 'text-[#6B7280]'} /><span className={`font-label text-[10px] px-2 py-0.5 rounded-md ${gc.active ? 'bg-[#96CEB4]/15 text-[#5FA888]' : 'bg-[#6B7280]/10 text-[#6B7280]'}`}>{gc.active ? 'Activa' : 'Usada'}</span></div>
            <p className="font-display text-2xl text-[#D4A853] mb-1">${gc.balance}<span className="font-body text-xs text-[#6B7280]"> / ${gc.originalAmount}</span></p>
            <p className="font-label text-[10px] text-[#6B7280] mb-1">{gc.code}</p><p className="font-body text-xs text-[#2C3333]">{gc.purchaserName}</p>
            <p className="font-label text-[9px] text-[#6B7280]">Emitida: {gc.issueDate} &middot; Expira: {gc.expiryDate}</p>
          </motion.div>
        ))}
      </div>
      <Modal open={showAddGC} onClose={() => setShowAddGC(false)} title="Crear Gift Card">
        <div className="space-y-4">
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Nombre del Comprador</label><input value={gcForm.purchaserName} onChange={e => setGcForm({ ...gcForm, purchaserName: e.target.value })} className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" placeholder="Nombre..." /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Monto ($)</label><input type="number" value={gcForm.amount} onChange={e => setGcForm({ ...gcForm, amount: e.target.value })} className="w-full h-11 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" placeholder="50" /></div>
          <button onClick={handleAddGC} disabled={!gcForm.purchaserName || !gcForm.amount} className={`w-full h-11 rounded-lg font-nav text-sm ${gcForm.purchaserName && gcForm.amount ? 'bg-[#FF6B6B] text-white shadow-md' : 'bg-[#E5E0D6] text-[#6B7280] cursor-not-allowed'} transition-all`}>Crear Gift Card</button>
        </div>
      </Modal>
    </div>
  );
}

/* ─── REPORTES ─── */
function ReportsTab() {
  const servicePopularity = useMemo(() => { const c: Record<string, number> = {}; mockAppointments.forEach(a => a.services.forEach(s => c[s] = (c[s] || 0) + 1)); return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 8); }, []);
  const maxCount = Math.max(...servicePopularity.map(([, c]) => c));
  return (
    <div className="space-y-6">
      <h3 className="font-heading text-lg text-[#2C3333]">Reportes de Negocio</h3>
      <div className="bg-white border border-[#E5E0D6] rounded-xl p-6 card-shadow">
        <h4 className="font-heading text-sm text-[#2C3333] mb-4">Popularidad de Servicios</h4>
        <div className="space-y-3">{servicePopularity.map(([name, count]) => <div key={name}><div className="flex items-center justify-between mb-1"><span className="font-body text-xs text-[#2C3333]">{name}</span><span className="font-label text-xs text-[#6B7280]">{count} reservas</span></div><div className="h-2 bg-[#F7F1E3] rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: `${(count / maxCount) * 100}%` }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="h-full bg-[#D4A853] rounded-full" /></div></div>)}</div>
      </div>
      <div className="bg-white border border-[#E5E0D6] rounded-xl p-6 card-shadow">
        <h4 className="font-heading text-sm text-[#2C3333] mb-4">Horas Pico</h4>
        <div className="h-32 flex items-end gap-1">{Array.from({ length: 12 }, (_, i) => { const h = 9 + i; const count = mockAppointments.filter(a => parseInt(a.time.split(':')[0]) === h).length; const height = count > 0 ? 20 + count * 30 : 5; return <div key={h} className="flex-1 flex flex-col items-center gap-1"><motion.div initial={{ height: 0 }} animate={{ height: `${Math.min(height, 100)}%` }} transition={{ delay: i * 0.05 }} className="w-full bg-[#FF6B6B]/40 rounded-t hover:bg-[#FF6B6B]/60 transition-colors" /><span className="font-label text-[8px] text-[#6B7280]">{h}:00</span></div>; })}</div>
      </div>
    </div>
  );
}

/* ─── SETTINGS ─── */
function SettingsTab() {
  const [settings, setSettings] = useState({ salonName: 'SalonStudio', phone: '(555) 123-4567', email: 'hello@salonstudio.com', address: '123 Beauty Lane, Miami, FL 33101', openingTime: '09:00', closingTime: '19:00', currency: 'USD', taxRate: '8', commissionRate: '45', cancelPolicy: '24 horas de anticipacion para cancelaciones', autoConfirm: false, smsNotifications: true, emailNotifications: false });
  return (
    <div className="space-y-6">
      <h3 className="font-heading text-lg text-[#2C3333]">Configuracion</h3>
      <div className="bg-white border border-[#E5E0D6] rounded-xl p-6 card-shadow space-y-5 max-w-2xl">
        <h4 className="font-heading text-sm text-[#FF6B6B]">Informacion del Salon</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Nombre del Salon</label><input value={settings.salonName} onChange={e => setSettings({ ...settings, salonName: e.target.value })} className="w-full h-10 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Telefono</label><input value={settings.phone} onChange={e => setSettings({ ...settings, phone: e.target.value })} className="w-full h-10 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Email</label><input value={settings.email} onChange={e => setSettings({ ...settings, email: e.target.value })} className="w-full h-10 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" /></div>
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Direccion</label><input value={settings.address} onChange={e => setSettings({ ...settings, address: e.target.value })} className="w-full h-10 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm focus:outline-none focus:border-[#FF6B6B]" /></div>
        </div>
        <div className="border-t border-[#E5E0D6] pt-4">
          <h4 className="font-heading text-sm text-[#FF6B6B] mb-3">Horarios</h4>
          <div className="flex gap-4">
            <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Apertura</label><input type="time" value={settings.openingTime} onChange={e => setSettings({ ...settings, openingTime: e.target.value })} className="h-10 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm" /></div>
            <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Cierre</label><input type="time" value={settings.closingTime} onChange={e => setSettings({ ...settings, closingTime: e.target.value })} className="h-10 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm" /></div>
          </div>
        </div>
        <div className="border-t border-[#E5E0D6] pt-4">
          <h4 className="font-heading text-sm text-[#FF6B6B] mb-3">Financiero</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Moneda</label><select value={settings.currency} onChange={e => setSettings({ ...settings, currency: e.target.value })} className="w-full h-10 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm"><option>USD</option><option>MXN</option><option>EUR</option></select></div>
            <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Impuesto (%)</label><input value={settings.taxRate} onChange={e => setSettings({ ...settings, taxRate: e.target.value })} className="w-full h-10 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm" /></div>
            <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Comision (%)</label><input value={settings.commissionRate} onChange={e => setSettings({ ...settings, commissionRate: e.target.value })} className="w-full h-10 px-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm" /></div>
          </div>
        </div>
        <div className="border-t border-[#E5E0D6] pt-4">
          <h4 className="font-heading text-sm text-[#FF6B6B] mb-3">Politicas y Notificaciones</h4>
          <div><label className="font-label text-xs text-[#6B7280] mb-1 block">Politica de Cancelacion</label><textarea value={settings.cancelPolicy} onChange={e => setSettings({ ...settings, cancelPolicy: e.target.value })} rows={2} className="w-full px-4 py-2 bg-[#FAFAF5] border border-[#E5E0D6] rounded-lg font-body text-sm resize-y" /></div>
          <div className="flex flex-col gap-3 mt-3">
            <div className="flex items-center justify-between"><span className="font-body text-sm text-[#2C3333]">Auto-confirmar citas</span><button onClick={() => setSettings({ ...settings, autoConfirm: !settings.autoConfirm })} className={`w-11 h-6 rounded-full transition-all relative ${settings.autoConfirm ? 'bg-[#FF6B6B]' : 'bg-[#E5E0D6]'}`}><span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${settings.autoConfirm ? 'left-[22px]' : 'left-0.5'}`} /></button></div>
            <div className="flex items-center justify-between"><span className="font-body text-sm text-[#2C3333]">Notificaciones SMS</span><button onClick={() => setSettings({ ...settings, smsNotifications: !settings.smsNotifications })} className={`w-11 h-6 rounded-full transition-all relative ${settings.smsNotifications ? 'bg-[#FF6B6B]' : 'bg-[#E5E0D6]'}`}><span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${settings.smsNotifications ? 'left-[22px]' : 'left-0.5'}`} /></button></div>
            <div className="flex items-center justify-between"><span className="font-body text-sm text-[#2C3333]">Notificaciones Email</span><button onClick={() => setSettings({ ...settings, emailNotifications: !settings.emailNotifications })} className={`w-11 h-6 rounded-full transition-all relative ${settings.emailNotifications ? 'bg-[#FF6B6B]' : 'bg-[#E5E0D6]'}`}><span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all ${settings.emailNotifications ? 'left-[22px]' : 'left-0.5'}`} /></button></div>
          </div>
        </div>
        <button onClick={() => toast.success('Configuracion guardada!')} className="px-8 py-2.5 bg-[#FF6B6B] text-white font-nav rounded-xl shadow-md hover:shadow-lg transition-all text-sm">Guardar Configuracion</button>
      </div>
    </div>
  );
}

/* ─── MAIN ─── */
export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  return (
    <div className="min-h-screen bg-[#FAFAF5]">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="lg:w-60 flex-shrink-0">
            <div className="bg-[#2C3333] rounded-xl p-3">
              {sidebarItems.map(item => (
                <button key={item.tab} onClick={() => setActiveTab(item.tab)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-nav text-sm transition-all mb-1 ${activeTab === item.tab ? 'bg-[#FF6B6B] text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}`}><item.icon size={18} />{item.label}</button>
              ))}
            </div>
          </aside>
          <main className="flex-1 min-w-0">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
              {activeTab === 'dashboard' && <DashboardOverviewTab />}
              {activeTab === 'stylists' && <ManageStylistsTab />}
              {activeTab === 'appointments' && <AllAppointmentsTab />}
              {activeTab === 'clients' && <ClientsTab />}
              {activeTab === 'giftcards' && <GiftCardsTab />}
              {activeTab === 'gastos' && <GastosTab />}
              {activeTab === 'compras' && <ComprasTab />}
              {activeTab === 'inventory' && <InventoryTab />}
              {activeTab === 'caja' && <CierreCajaTab />}
              {activeTab === 'commissions' && <CommissionsTab />}
              {activeTab === 'qrcodes' && <QRCodesTab />}
              {activeTab === 'reports' && <ReportsTab />}
              {activeTab === 'settings' && <SettingsTab />}
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
}
