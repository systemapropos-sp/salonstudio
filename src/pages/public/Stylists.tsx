import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SearchX } from 'lucide-react';
import { mockStylists } from '@/data/mockData';

const categories = ['Todos', 'Corte', 'Color', 'Maquillaje', 'Facial', 'Barba', 'Peinados'];

export default function Stylists() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todos');
  const filtered = useMemo(() => mockStylists.filter(s => {
    const m = s.name.toLowerCase().includes(search.toLowerCase()) || s.specialties.some(sp => sp.toLowerCase().includes(search.toLowerCase()));
    const f = activeFilter === 'Todos' || s.specialties.includes(activeFilter);
    return m && f;
  }), [search, activeFilter]);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#FFF8F0] pt-24 pb-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-3xl md:text-4xl text-[#2B2D42]">Nuestros Estilistas</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-body text-[#6C6F82] mt-2">Encuentra el artista perfecto para tu look</motion.p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col sm:flex-row items-center gap-4 mb-8">
          <div className="relative flex-1 w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6C6F82]" size={18} />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nombre o especialidad..." className="w-full h-12 pl-12 pr-4 bg-white border border-[#E8DDD0] rounded-full font-body text-sm focus:outline-none focus:border-[#E07A5F]" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 w-full sm:w-auto">{categories.map(cat => <button key={cat} onClick={() => setActiveFilter(cat)} className={`px-4 py-2 rounded-full font-label text-sm whitespace-nowrap transition-all ${activeFilter === cat ? 'bg-[#E07A5F] text-white' : 'bg-white border border-[#E8DDD0] text-[#6C6F82] hover:border-[#E07A5F]'}`}>{cat}</button>)}</div>
        </motion.div>
        {filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <SearchX size={64} className="mx-auto text-[#6C6F82] mb-4" /><h3 className="font-heading text-xl text-[#2B2D42]">No se encontraron estilistas</h3>
            <button onClick={() => { setSearch(''); setActiveFilter('Todos'); }} className="mt-4 px-6 py-2 border border-[#E07A5F] text-[#E07A5F] rounded-full font-nav text-sm hover:bg-[#E07A5F] hover:text-white transition-all">Limpiar filtros</button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }} className="bg-white border border-[#E8DDD0] rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all">
                <div className="aspect-[4/3] overflow-hidden"><img src={s.avatar} alt={s.name} className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300" /></div>
                <div className="p-5">
                  <h3 className="font-heading text-lg text-[#2B2D42]">{s.name}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">{s.specialties.map(sp => <span key={sp} className="font-label px-3 py-1 bg-[#FDF6EC] text-[#E07A5F] rounded-full">{sp}</span>)}</div>
                  <div className="flex items-center gap-1 mt-3">{[...Array(5)].map((_, j) => <svg key={j} className={`w-4 h-4 ${j < Math.floor(s.rating) ? 'text-[#F2CC8F]' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}<span className="font-body text-xs text-[#6C6F82] ml-1">{s.rating} ({s.reviewCount})</span></div>
                  <p className="font-heading text-[#D4A373] mt-2 text-sm">Desde ${s.priceFrom}</p>
                  <div className="flex gap-2 mt-4"><Link to={`/reservar/${s.id}`} className="flex-1 text-center py-2.5 bg-[#E07A5F] text-white font-nav rounded-full shadow-button text-sm hover:shadow-lg transition-all">Reservar</Link></div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
