import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Scissors, Palette, Heart, Crown, ArrowRight, Star } from 'lucide-react';
import SectionHeader from '@/components/shared/SectionHeader';
import { mockStylists, mockGalleryImages, mockTestimonials } from '@/data/mockData';

/* ═══════════ HERO: Asymmetric split layout ═══════════ */
function HeroSection() {
  const text = "Tu Belleza, Nuestra Pasion";
  return (
    <section className="relative w-full min-h-[100dvh] flex items-center overflow-hidden bg-[#FAFAF5]">
      <div className="absolute top-0 right-0 w-[55%] h-full hidden lg:block">
        <div className="absolute inset-0 animate-hero-zoom">
          <img src="/hero-bg.jpg" alt="Salon interior" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAF5] via-[#FAFAF5]/60 to-transparent" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-12 items-center py-24">
        <div>
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-label text-[#FF6B6B] tracking-widest mb-4 block">SALON DE BELLEZA PREMIUM</motion.span>
          <h1 className="font-display text-[#2C3333] text-4xl md:text-5xl lg:text-6xl mb-6">
            {text.split("").map((char, i) => (
              <motion.span key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.03, duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="inline-block">{char === " " ? "\u00A0" : char}</motion.span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="font-body text-[#6B7280] text-base md:text-lg max-w-md mb-8">Reserva servicios premium con nuestros talentosos estilistas. Desde cortes modernos hasta maquillaje para eventos.</motion.p>
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="flex flex-col sm:flex-row items-start gap-4">
            <Link to="/reservar" className="btn-primary inline-flex items-center gap-2">Reservar Cita <ArrowRight size={16} /></Link>
            <Link to="/stylists" className="btn-outline inline-flex items-center gap-2">Conoce al Equipo</Link>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="font-label text-[#6B7280]/60 mt-4">Sin cuenta requerida &middot; Confirmacion por WhatsApp</motion.p>
        </div>
        <div className="hidden lg:block relative">
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="glass-card rounded-2xl p-6 absolute -bottom-8 -left-8 z-20 shadow-xl max-w-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#FF6B6B]/10 flex items-center justify-center"><Scissors size={18} className="text-[#FF6B6B]" /></div>
              <div><p className="font-heading text-sm text-[#2C3333]">Proxima Disponible</p><p className="font-label text-[10px] text-[#6B7280]">Hoy a las 3:00 PM</p></div>
            </div>
            <div className="flex -space-x-2">
              {mockStylists.slice(0, 3).map(s => <img key={s.id} src={s.avatar} alt={s.name} className="w-8 h-8 rounded-full border-2 border-white object-cover" />)}
              <div className="w-8 h-8 rounded-full bg-[#96CEB4] flex items-center justify-center border-2 border-white"><span className="font-label text-[9px] text-white">+3</span></div>
            </div>
          </motion.div>
        </div>
      </div>
      {/* Mobile hero image */}
      <div className="absolute inset-0 lg:hidden -z-10">
        <img src="/hero-bg.jpg" alt="" className="w-full h-full object-cover opacity-20" />
      </div>
    </section>
  );
}

/* ═══════════ STYLISTS: Horizontal editorial cards ═══════════ */
function FeaturedStylistsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeader overline="Nuestro Equipo" title="Estilistas Destacados" subtitle="Conoce a nuestros mejores artistas listos para realzar tu belleza" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mockStylists.slice(0, 3).map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }} className="group flex gap-4 bg-[#FAFAF5] border border-[#E5E0D6] rounded-2xl p-4 card-shadow hover:card-shadow-hover transition-all">
              <div className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden"><img src={s.avatar} alt={s.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /></div>
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <h3 className="font-heading text-base text-[#2C3333]">{s.name}</h3>
                <div className="flex flex-wrap gap-1.5 mt-1.5">{s.specialties.slice(0, 2).map(sp => <span key={sp} className="font-label px-2.5 py-0.5 bg-white text-[#FF6B6B] rounded-md text-[10px] border border-[#E5E0D6]">{sp}</span>)}</div>
                <div className="flex items-center gap-1 mt-2">
                  {[...Array(5)].map((_, j) => <Star key={j} size={12} className={j < Math.floor(s.rating) ? 'text-[#D4A853]' : 'text-gray-200'} fill={j < Math.floor(s.rating) ? '#D4A853' : 'none'} />)}
                  <span className="font-body text-[10px] text-[#6B7280] ml-1">({s.reviewCount})</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10"><Link to="/stylists" className="btn-secondary inline-flex items-center gap-2">Ver todos <ArrowRight size={16} /></Link></div>
      </div>
    </section>
  );
}

/* ═══════════ SERVICES: 2x2 pastel grid with icon squares ═══════════ */
function ServicesSection() {
  const services = [
    { icon: Scissors, name: 'Corte y Estilo', desc: 'Cortes modernos y clasicos desde $20', color: 'bg-[#FF6B6B]/10', iconColor: 'text-[#FF6B6B]' },
    { icon: Palette, name: 'Coloracion', desc: 'Tintes, balayage y color creativo desde $45', color: 'bg-[#96CEB4]/15', iconColor: 'text-[#5FA888]' },
    { icon: Heart, name: 'Tratamientos', desc: 'Keratina, hidratacion y spa capilar desde $40', color: 'bg-[#D4A853]/10', iconColor: 'text-[#D4A853]' },
    { icon: Crown, name: 'Maquillaje y Eventos', desc: 'Maquillaje profesional y peinados desde $50', color: 'bg-[#FF8E72]/10', iconColor: 'text-[#FF8E72]' },
  ];
  return (
    <section className="py-24 bg-[#FAFAF5]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <SectionHeader overline="Servicios" title="Lo Que Ofrecemos" subtitle="De lo cotidiano a lo extraordinario, tenemos el servicio perfecto para ti" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {services.map((svc, i) => (
            <motion.div key={svc.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }} className="group bg-white border border-[#E5E0D6] rounded-2xl p-7 card-shadow hover:card-shadow-hover transition-all flex items-start gap-5">
              <div className={`flex-shrink-0 w-14 h-14 rounded-xl ${svc.color} flex items-center justify-center`}><svc.icon size={26} className={svc.iconColor} /></div>
              <div>
                <h3 className="font-heading text-base text-[#2C3333] mb-1">{svc.name}</h3>
                <p className="font-body text-sm text-[#6B7280]">{svc.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════ HOW IT WORKS: Vertical timeline ═══════════ */
function HowItWorksSection() {
  const steps = [
    { num: '01', title: 'Elige tu Estilista', desc: 'Navega perfiles, portafolios y resenas para encontrar tu match perfecto.' },
    { num: '02', title: 'Selecciona Servicio y Hora', desc: 'Escoge tus servicios y encuentra el horario ideal para ti.' },
    { num: '03', title: 'Confirma y Relajate', desc: 'Recibe confirmacion por WhatsApp y llega lista para lucir espectacular.' },
  ];
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <SectionHeader overline="Proceso Simple" title="Como Funciona" />
        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-[#E5E0D6] md:-translate-x-px" />
          {steps.map((step, i) => (
            <motion.div key={step.num} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className={`relative flex items-start gap-8 mb-12 last:mb-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="hidden md:block flex-1" />
              <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-white border-2 border-[#FF6B6B] flex items-center justify-center shadow-lg">
                <span className="font-display text-lg text-[#FF6B6B]">{step.num}</span>
              </div>
              <div className={`flex-1 pt-2 ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                <h3 className="font-heading text-lg text-[#2C3333] mb-2">{step.title}</h3>
                <p className="font-body text-sm text-[#6B7280] max-w-xs">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════ GALLERY: Masonry with gradient overlay ═══════════ */
function GalleryPreviewSection() {
  return (
    <section className="py-24 bg-[#FAFAF5]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeader overline="Portafolio" title="Transformaciones Reales" />
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {mockGalleryImages.map((img, i) => (
            <motion.div key={img.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl break-inside-avoid cursor-pointer">
              <img src={img.image_url} alt={img.title} className="w-full object-cover rounded-2xl" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C3333]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5 rounded-2xl">
                <p className="font-heading text-sm text-white">{img.title}</p>
                <p className="font-body text-xs text-white/70">por {img.stylist_name}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/gallery" className="btn-outline inline-flex items-center gap-2">Ver galeria completa <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

/* ═══════════ TESTIMONIALS: Glass cards (not carousel) ═══════════ */
function TestimonialsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <SectionHeader overline="Resenas" title="Lo Que Dicen Nuestras Clientas" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockTestimonials.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              className="glass-card rounded-2xl p-8 shadow-lg shadow-[#2C3333]/5 border border-white/50">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} size={14} className="text-[#D4A853]" fill="#D4A853" />)}
              </div>
              <p className="font-body text-sm text-[#2C3333] italic leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
              <p className="font-heading text-sm text-[#FF6B6B]">{t.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════ CTA: Gradient section ═══════════ */
function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B6B] via-[#FF8E72] to-[#96CEB4]" />
      <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] opacity-10 bg-cover bg-center" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Lista para tu<br />nueva version?</h2>
          <p className="font-body text-white/80 mb-8">Reserva hoy. Sin cuenta requerida.</p>
          <Link to="/reservar" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#FF6B6B] font-nav rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02]">
            Reservar Ahora <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return <><HeroSection /><FeaturedStylistsSection /><ServicesSection /><HowItWorksSection /><GalleryPreviewSection /><TestimonialsSection /><CTASection /></>;
}
