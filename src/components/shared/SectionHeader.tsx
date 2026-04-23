import { motion } from 'framer-motion';

export default function SectionHeader({ overline, title, subtitle, align = 'center' }: { overline?: string; title: string; subtitle?: string; align?: 'center' | 'left' }) {
  return (
    <div className={`mb-14 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {overline && (
        <motion.p initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="font-label text-[#FF6B6B] tracking-[0.2em] mb-4">{overline}</motion.p>
      )}
      <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.06 }}
        className="font-display text-4xl md:text-5xl lg:text-6xl text-[#2C3333]">{title}</motion.h2>
      {subtitle && (
        <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }}
          className="font-body text-[#6B7280] mt-4 max-w-lg mx-auto text-base">{subtitle}</motion.p>
      )}
    </div>
  );
}
