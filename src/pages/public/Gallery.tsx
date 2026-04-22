import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockGalleryImages } from '@/data/mockData';

const categories = ['Todos', 'Color', 'Corte', 'Maquillaje', 'Peinado', 'Facial'];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const filtered = useMemo(() => activeFilter === 'Todos' ? mockGalleryImages : mockGalleryImages.filter(img => img.category === activeFilter), [activeFilter]);

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#FFF8F0] pt-24 pb-10">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-3xl md:text-4xl text-[#2B2D42]">Nuestro Trabajo</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-body text-[#6C6F82] mt-2">Galeria de transformaciones por nuestros estilistas</motion.p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex gap-4 overflow-x-auto pb-4 mb-6 border-b border-[#E8DDD0]">
          {categories.map(cat => <button key={cat} onClick={() => setActiveFilter(cat)} className={`font-nav text-sm pb-2 whitespace-nowrap transition-all relative ${activeFilter === cat ? 'text-[#E07A5F]' : 'text-[#6C6F82] hover:text-[#2B2D42]'}`}>{cat}{activeFilter === cat && <motion.div layoutId="g-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E07A5F]" />}</button>)}
        </div>
        <motion.div layout className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {filtered.map((img, i) => (
            <motion.div key={img.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} onClick={() => setLightbox(i)} className="group relative overflow-hidden rounded-xl break-inside-avoid cursor-pointer">
              <img src={img.image_url} alt={img.title} className="w-full object-cover rounded-xl" />
              <div className="absolute inset-0 bg-[#2B2D42]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl"><Eye className="text-white w-8 h-8" /></div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-b-xl">
                <p className="font-label text-white text-xs">{img.title}</p><p className="font-label text-white/70 text-[10px]">{img.stylist_name}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-[#2B2D42]/95 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
            <button className="absolute top-4 right-4 text-white/70 hover:text-white p-2"><X size={28} /></button>
            <button onClick={e => { e.stopPropagation(); setLightbox(l => (l !== null ? (l - 1 + filtered.length) % filtered.length : null)); }} className="absolute left-4 text-white/70 hover:text-white p-2 hidden md:block"><ChevronLeft size={32} /></button>
            <button onClick={e => { e.stopPropagation(); setLightbox(l => (l !== null ? (l + 1) % filtered.length : null)); }} className="absolute right-4 text-white/70 hover:text-white p-2 hidden md:block"><ChevronRight size={32} /></button>
            <motion.div key={lightbox} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-[90vw] max-h-[85vh] text-center" onClick={e => e.stopPropagation()}>
              <img src={filtered[lightbox].image_url} alt={filtered[lightbox].title} className="max-w-full max-h-[75vh] object-contain rounded-xl" />
              <div className="text-center mt-4"><p className="font-heading text-white text-lg">{filtered[lightbox].title}</p><p className="font-label text-white/60 text-sm">por {filtered[lightbox].stylist_name}</p></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
