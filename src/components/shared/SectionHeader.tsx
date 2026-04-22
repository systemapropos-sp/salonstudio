import { motion } from 'framer-motion';

export default function SectionHeader({ overline, title, subtitle, align = 'center' }: { overline?: string; title: string; subtitle?: string; align?: 'center' | 'left' }) {
  return (
    <div className={`mb-10 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {overline && <motion.p initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-label uppercase text-[#E07A5F] tracking-[0.15em] mb-3">{overline}</motion.p>}
      <motion.h2 initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }} className="font-display text-3xl md:text-4xl text-[#2B2D42]">{title}</motion.h2>
      {subtitle && <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.16 }} className="font-body text-[#6C6F82] mt-3 max-w-xl mx-auto">{subtitle}</motion.p>}
    </div>
  );
}
