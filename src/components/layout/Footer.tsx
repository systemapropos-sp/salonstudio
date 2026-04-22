import { Link } from 'react-router-dom';
import { Phone, Mail, Instagram, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#2B2D42] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3"><Sparkles size={18} className="text-[#E07A5F]" /><h3 className="font-display text-lg">SalonStudio</h3></div>
            <p className="font-body text-sm text-white/60">Tu belleza, nuestra pasion. Estilistas profesionales a tu servicio.</p>
          </div>
          <div>
            <h4 className="font-heading text-base mb-3">Enlaces</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="font-body text-sm text-white/60 hover:text-[#E07A5F] transition-colors">Inicio</Link>
              <Link to="/stylists" className="font-body text-sm text-white/60 hover:text-[#E07A5F] transition-colors">Estilistas</Link>
              <Link to="/gallery" className="font-body text-sm text-white/60 hover:text-[#E07A5F] transition-colors">Galeria</Link>
              <Link to="/reservar" className="font-body text-sm text-white/60 hover:text-[#E07A5F] transition-colors">Reservar</Link>
            </div>
          </div>
          <div>
            <h4 className="font-heading text-base mb-3">Servicios</h4>
            <div className="flex flex-col gap-2">
              <span className="font-body text-sm text-white/60">Corte y Estilo</span>
              <span className="font-body text-sm text-white/60">Coloracion</span>
              <span className="font-body text-sm text-white/60">Maquillaje</span>
              <span className="font-body text-sm text-white/60">Tratamientos</span>
            </div>
          </div>
          <div>
            <h4 className="font-heading text-base mb-3">Contacto</h4>
            <div className="flex flex-col gap-2">
              <a href="tel:+15551234567" className="flex items-center gap-2 font-body text-sm text-white/60 hover:text-[#E07A5F]"><Phone size={14} /> (555) 123-4567</a>
              <a href="mailto:hello@salonstudio.com" className="flex items-center gap-2 font-body text-sm text-white/60 hover:text-[#E07A5F]"><Mail size={14} /> hello@salonstudio.com</a>
              <a href="#" className="flex items-center gap-2 font-body text-sm text-white/60 hover:text-[#E07A5F]"><Instagram size={14} /> @salonstudio</a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-label text-white/40">&copy; 2026 SalonStudio. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
