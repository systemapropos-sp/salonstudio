import { Link } from 'react-router-dom';
import { Phone, Mail, Instagram, MapPin, Scissors } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#F7F1E3] border-t border-[#E5E0D6]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#FF6B6B] flex items-center justify-center"><Scissors size={20} className="text-white" /></div>
              <span className="font-display text-xl text-[#2C3333]">SalonStudio</span>
            </div>
            <p className="font-body text-sm text-[#6B7280] leading-relaxed">Transformamos tu look con estilo y precision. Nuestro equipo de artistas capilares esta listo para realzar tu belleza natural.</p>
          </div>
          <div>
            <h4 className="font-label text-[#2C3333] mb-4">Explorar</h4>
            <div className="flex flex-col gap-3">
              <Link to="/" className="font-body text-sm text-[#6B7280] hover:text-[#FF6B6B] transition-colors">Inicio</Link>
              <Link to="/stylists" className="font-body text-sm text-[#6B7280] hover:text-[#FF6B6B] transition-colors">Estilistas</Link>
              <Link to="/gallery" className="font-body text-sm text-[#6B7280] hover:text-[#FF6B6B] transition-colors">Galeria</Link>
              <Link to="/reservar" className="font-body text-sm text-[#6B7280] hover:text-[#FF6B6B] transition-colors">Reservar</Link>
            </div>
          </div>
          <div>
            <h4 className="font-label text-[#2C3333] mb-4">Servicios</h4>
            <div className="flex flex-col gap-3">
              <span className="font-body text-sm text-[#6B7280]">Corte y Estilo</span>
              <span className="font-body text-sm text-[#6B7280]">Coloracion</span>
              <span className="font-body text-sm text-[#6B7280]">Tratamientos</span>
              <span className="font-body text-sm text-[#6B7280]">Barberia</span>
            </div>
          </div>
          <div>
            <h4 className="font-label text-[#2C3333] mb-4">Contacto</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:+15551234567" className="flex items-center gap-2 font-body text-sm text-[#6B7280] hover:text-[#FF6B6B]"><Phone size={14} /> (555) 123-4567</a>
              <a href="mailto:hello@salonstudio.com" className="flex items-center gap-2 font-body text-sm text-[#6B7280] hover:text-[#FF6B6B]"><Mail size={14} /> hello@salonstudio.com</a>
              <a href="#" className="flex items-center gap-2 font-body text-sm text-[#6B7280] hover:text-[#FF6B6B]"><Instagram size={14} /> @salonstudio</a>
              <span className="flex items-center gap-2 font-body text-sm text-[#6B7280]"><MapPin size={14} /> Miami, FL</span>
            </div>
          </div>
        </div>
        <div className="border-t border-[#E5E0D6] mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-label text-[#6B7280] text-[10px]">&copy; 2026 SalonStudio. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <span className="font-label text-[#6B7280] text-[10px] hover:text-[#FF6B6B] cursor-pointer">Terminos</span>
            <span className="font-label text-[#6B7280] text-[10px] hover:text-[#FF6B6B] cursor-pointer">Privacidad</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
