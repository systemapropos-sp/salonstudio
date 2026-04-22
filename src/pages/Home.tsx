import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Scissors, Palette, Heart, Crown, Eye } from 'lucide-react';
import SectionHeader from '@/components/shared/SectionHeader';
import { mockStylists, mockGalleryImages, mockTestimonials } from '@/data/mockData';

function HeroSection() {
  const text = "Tu Belleza Nuestra Pasion";
  return (
    <section className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 animate-hero-zoom"><img src="/hero-bg.jpg" alt="" className="w-full h-full object-cover" /></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#2B2D42]/50 to-[#2B2D42]/80" />
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <h1 className="font-display text-white text-4xl md:text-5xl lg:text-6xl mb-6" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>
          {text.split("").map((char, i) => (
            <motion.span key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.03, duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="inline-block">{char === " " ? "\u00A0" : char}</motion.span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="font-body text-white/90 text-base md:text-lg max-w-xl mx-auto mb-8">Reserva servicios premium con nuestros talentosos estilistas. Desde cortes modernos hasta maquillaje para eventos.</motion.p>
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/reservar" className="px-8 py-3 bg-[#E07A5F] text-white font-nav rounded-full shadow-button hover:shadow-lg transition-all hover:-translate-y-0.5">Reservar Cita</Link>
          <Link to="/stylists" className="px-8 py-3 border border-white/50 text-white font-nav rounded-full hover:bg-white/10 transition-all">Conoce al Equipo</Link>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="font-label text-white/60 mt-4">Sin cuenta necesaria &middot; Reserva gratuita</motion.p>
      </div>
    </section>
  );
}

function FeaturedStylistsSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader overline="Nuestro Equipo" title="Estilistas Destacados" subtitle="Conoce a nuestros mejores artistas listos para realzar tu belleza" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockStylists.slice(0, 3).map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }} className="bg-white border border-[#E8DDD0] rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all">
              <div className="aspect-[4/3] overflow-hidden"><img src={s.avatar} alt={s.name} className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300" /></div>
              <div className="p-5">
                <h3 className="font-heading text-lg text-[#2B2D42]">{s.name}</h3>
                <div className="flex flex-wrap gap-2 mt-2">{s.specialties.map(sp => <span key={sp} className="font-label px-3 py-1 bg-[#FDF6EC] text-[#E07A5F] rounded-full">{sp}</span>)}</div>
                <div className="flex items-center gap-1 mt-3">
                  {[...Array(5)].map((_, j) => <svg key={j} className={`w-4 h-4 ${j < Math.floor(s.rating) ? 'text-[#F2CC8F]' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                  <span className="font-body text-xs text-[#6C6F82] ml-1">({s.reviewCount})</span>
                </div>
                <Link to={`/reservar/${s.id}`} className="mt-4 block text-center py-2.5 bg-[#E07A5F] text-white font-nav rounded-full shadow-button hover:shadow-lg transition-all text-sm">Reservar</Link>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8"><Link to="/stylists" className="font-nav text-[#E07A5F] hover:underline">Ver todos los estilistas &rarr;</Link></div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    { icon: Scissors, name: 'Corte y Estilo', desc: 'Cortes modernos y clasicos desde $20' },
    { icon: Palette, name: 'Coloracion', desc: 'Tintes, balayage y color creativo desde $45' },
    { icon: Heart, name: 'Tratamientos', desc: 'Keratina, hidratacion y spa capilar desde $40' },
    { icon: Crown, name: 'Maquillaje y Eventos', desc: 'Maquillaje profesional y peinados desde $50' },
  ];
  return (
    <section className="bg-[#FFF8F0] py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader overline="Servicios" title="Lo Que Ofrecemos" subtitle="De lo cotidiano a lo extraordinario, tenemos el servicio perfecto para ti" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, i) => (
            <motion.div key={svc.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }} className="bg-white border border-[#E8DDD0] rounded-2xl p-8 text-center shadow-card hover:shadow-card-hover transition-all">
              <motion.div whileHover={{ scale: 1.1 }} className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#FDF6EC] mb-4"><svc.icon size={28} className="text-[#E07A5F]" /></motion.div>
              <h3 className="font-heading text-base text-[#2B2D42] mb-2">{svc.name}</h3>
              <p className="font-body text-sm text-[#6C6F82]">{svc.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    { num: '01', title: 'Elige tu Estilista', desc: 'Navega perfiles, portafolios y resenas para encontrar tu match perfecto.' },
    { num: '02', title: 'Selecciona Servicio y Hora', desc: 'Escoge tus servicios y encuentra el horario ideal para ti.' },
    { num: '03', title: 'Confirma y Relajate', desc: 'Recibe confirmacion por WhatsApp y llega lista para lucir espectacular.' },
  ];
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader overline="Proceso Simple" title="Como Funciona" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div key={step.num} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center md:text-left">
              <span className="font-display text-5xl md:text-6xl text-[#F2CC8F]/60">{step.num}</span>
              <h3 className="font-heading text-lg text-[#2B2D42] mt-3 mb-2">{step.title}</h3>
              <p className="font-body text-sm text-[#6C6F82]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryPreviewSection() {
  return (
    <section className="bg-[#FFF8F0] py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader overline="Portafolio" title="Nuestro Trabajo" />
        <div className="columns-2 md:columns-3 gap-3 space-y-3">
          {mockGalleryImages.map((img, i) => (
            <motion.div key={img.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="group relative overflow-hidden rounded-xl break-inside-avoid">
              <img src={img.image_url} alt={img.title} className="w-full object-cover rounded-xl" />
              <div className="absolute inset-0 bg-[#E07A5F]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl"><Eye className="text-white w-8 h-8" /></div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8"><Link to="/gallery" className="inline-block px-6 py-2.5 border border-[#E07A5F] text-[#E07A5F] font-nav rounded-full hover:bg-[#E07A5F] hover:text-white transition-all text-sm">Ver Galeria Completa</Link></div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  useEffect(() => { const t = setInterval(() => setCurrent(c => (c + 1) % mockTestimonials.length), 5000); return () => clearInterval(t); }, []);
  const t = mockTestimonials[current];
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionHeader overline="Testimonios" title="Lo Que Dicen Nuestras Clientas" />
        <motion.div key={current} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }} className="bg-[#FFF8F0] border border-[#E8DDD0] rounded-2xl p-8 md:p-10">
          <p className="font-display italic text-lg md:text-xl text-[#2B2D42]">&ldquo;{t.quote}&rdquo;</p>
          <p className="font-nav text-[#E07A5F] mt-4">{t.author}</p>
          <div className="flex items-center justify-center gap-1 mt-2">{[...Array(5)].map((_, j) => <svg key={j} className={`w-4 h-4 ${j < t.rating ? 'text-[#F2CC8F]' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}</div>
        </motion.div>
        <div className="flex items-center justify-center gap-2 mt-6">
          {mockTestimonials.map((_, i) => <button key={i} onClick={() => setCurrent(i)} className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-[#E07A5F] w-6' : 'bg-[#E8DDD0]'}`} />)}
        </div>
      </div>
    </section>
  );
}

function CTABannerSection() {
  return (
    <section className="bg-[#E07A5F] py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-display text-white text-2xl md:text-4xl mb-3">Lista Para Lucir Espectacular?</h2>
          <p className="font-body text-white/90 mb-6">Reserva tu cita hoy. No se requiere cuenta.</p>
          <Link to="/stylists" className="inline-block px-8 py-3 bg-white text-[#E07A5F] font-nav rounded-full shadow-button animate-pulse-gentle hover:shadow-lg transition-all">Reservar Ahora</Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (<><HeroSection /><FeaturedStylistsSection /><ServicesSection /><HowItWorksSection /><GalleryPreviewSection /><TestimonialsSection /><CTABannerSection /></>);
}
