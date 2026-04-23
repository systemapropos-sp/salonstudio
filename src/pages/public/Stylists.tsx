import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SearchX, Star, ArrowRight } from 'lucide-react';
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
    <div className="min-h-screen bg-[#FAFAF5]">
      <div className="bg-white pt-24 pb-10 border-b border-[#E5E0D6]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-3xl md:text-4xl text-[#2C3333]">Nuestros Estilistas</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-body text-[#6B7280] mt-2">Encuentra el artista perfecto para tu look</motion.p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col sm:flex-row items-center gap-4 mb-8">
          <div className="relative flex-1 w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]" size={18} />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nombre o especialidad..." className="w-full h-12 pl-12 pr-4 bg-white border border-[#E5E0D6] rounded-xl font-body text-sm focus:outline-none focus:border-[#FF6B6B]" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 w-full sm:w-auto">{categories.map(cat => <button key={cat} onClick={() => setActiveFilter(cat)} className={`px-4 py-2 rounded-lg font-label text-sm whitespace-nowrap transition-all ${activeFilter === cat ? 'bg-[#FF6B6B] text-white shadow-md shadow-[#FF6B6B]/20' : 'bg-white border border-[#E5E0D6] text-[#6B7280] hover:border-[#FF6B6B]'}`}>{cat}</button>)}</div>
        </motion.div>
        {filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <SearchX size={64} className="mx-auto text-[#6B7280] mb-4" /><h3 className="font-heading text-xl text-[#2C3333]">No se encontraron estilistas</h3>
            <button onClick={() => { setSearch(''); setActiveFilter('Todos'); }} className="mt-4 px-6 py-2 border border-[#FF6B6B] text-[#FF6B6B] rounded-xl font-nav text-sm hover:bg-[#FF6B6B] hover:text-white transition-all">Limpiar filtros</button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }} className="group bg-white border border-[#E5E0D6] rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all">
                <div className="aspect-[4/3] overflow-hidden"><img src={s.avatar} alt={s.name} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" /></div>
                <div className="p-5">
                  <h3 className="font-heading text-lg text-[#2C3333]">{s.name}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">{s.specialties.map(sp => <span key={sp} className="font-label px-3 py-1 bg-[#FF6B6B]/10 text-[#FF6B6B] rounded-md text-[10px]">{sp}</span>)}</div>
                  <div className="flex items-center gap-1 mt-3">
                    {[...Array(5)].map((_, j) => <Star key={j} size={14} className={j < Math.floor(s.rating) ? 'text-[#D4A853]' : 'text-gray-200'} fill={j < Math.floor(s.rating) ? '#D4A853' : 'none'} />)}
                    <span className="font-body text-xs text-[#6B7280] ml-1">{s.rating} ({s.reviewCount})</span>
                  </div>
                  <p className="font-heading text-[#D4A853] mt-2 text-sm">Desde ${s.priceFrom}</p>
                  <div className="flex gap-2 mt-4">
                    <Link to={`/reservar/${s.id}`} className="flex-1 text-center py-2.5 bg-[#FF6B6B] text-white font-nav rounded-xl shadow-md shadow-[#FF6B6B]/20 text-sm hover:shadow-lg transition-all inline-flex items-center justify-center gap-1">Reservar <ArrowRight size={14} /></Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
