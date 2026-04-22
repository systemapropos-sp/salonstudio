import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, LogOut, Calendar, Image, Scissors, LayoutDashboard, QrCode, Users, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';

interface LinkItem { label: string; href: string; icon?: LucideIcon; }

const publicLinks: LinkItem[] = [
  { label: 'Estilistas', href: '/stylists' },
  { label: 'Galeria', href: '/gallery' },
  { label: 'Reservar', href: '/reservar' },
];
const clientLinks: LinkItem[] = [
  { label: 'Mis Citas', href: '/dashboard/client', icon: Calendar },
  { label: 'Reservar', href: '/reservar', icon: Calendar },
  { label: 'Galeria', href: '/gallery', icon: Image },
];
const stylistLinks: LinkItem[] = [
  { label: 'Dashboard', href: '/dashboard/stylist', icon: LayoutDashboard },
  { label: 'Mi Agenda', href: '/dashboard/stylist', icon: Calendar },
  { label: 'Servicios', href: '/dashboard/stylist', icon: Scissors },
  { label: 'Galeria', href: '/dashboard/stylist', icon: Image },
  { label: 'Mi QR', href: '/dashboard/stylist', icon: QrCode },
];
const adminLinks: LinkItem[] = [
  { label: 'Dashboard', href: '/dashboard/admin', icon: LayoutDashboard },
  { label: 'Estilistas', href: '/dashboard/admin', icon: Users },
  { label: 'Citas', href: '/dashboard/admin', icon: Calendar },
  { label: 'Gastos', href: '/dashboard/admin', icon: Scissors },
  { label: 'Config', href: '/dashboard/admin', icon: LayoutDashboard },
];

export default function Navbar() {
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const links = role === 'admin' ? adminLinks : role === 'stylist' ? stylistLinks : role === 'client' ? clientLinks : publicLinks;
  const isActive = (href: string) => location.pathname.startsWith(href.split('?')[0]);

  return (
    <nav className="sticky top-0 z-50 bg-[#FFF8F0]/95 backdrop-blur-md border-b border-[#E8DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <Sparkles size={20} className="text-[#E07A5F]" />
            <span className="font-display text-xl text-[#2B2D42]">SalonStudio</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {links.map(link => (
              <Link key={link.href + link.label} to={link.href} className={`font-nav transition-colors relative ${isActive(link.href) ? 'text-[#E07A5F]' : 'text-[#2B2D42] hover:text-[#E07A5F]'}`}>
                {link.icon ? <span className="flex items-center gap-1.5"><link.icon size={16} />{link.label}</span> : link.label}
                {isActive(link.href) && <motion.div layoutId="nav-underline" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#E07A5F] rounded-full" />}
              </Link>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="font-body text-sm text-[#6C6F82]">{user.name}</span>
                <Button variant="ghost" size="sm" onClick={() => { logout(); navigate('/'); }} className="text-[#6C6F82] hover:text-[#E07A5F]"><LogOut size={16} className="mr-1" />Salir</Button>
              </div>
            ) : (
              <>
                <Link to="/login"><Button variant="ghost" size="sm" className="font-nav text-[#2B2D42]">Iniciar Sesion</Button></Link>
                <Link to="/register"><Button size="sm" className="font-nav bg-[#E07A5F] hover:bg-[#c96a52] text-white rounded-full shadow-button">Registrarse</Button></Link>
              </>
            )}
          </div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden"><Button variant="ghost" size="icon"><Menu size={24} /></Button></SheetTrigger>
            <SheetContent side="right" className="w-[280px] bg-[#FFF8F0] p-6">
              <div className="flex flex-col gap-4 mt-8">
                {links.map(link => (
                  <Link key={link.label} to={link.href} onClick={() => setOpen(false)} className={`font-nav py-2 px-3 rounded-lg transition-colors ${isActive(link.href) ? 'bg-[#E07A5F]/10 text-[#E07A5F]' : 'text-[#2B2D42] hover:bg-[#E07A5F]/5'}`}>
                    {link.icon ? <span className="flex items-center gap-2"><link.icon size={18} />{link.label}</span> : link.label}
                  </Link>
                ))}
                <div className="border-t border-[#E8DDD0] pt-4 mt-2">
                  {user ? <button onClick={() => { logout(); setOpen(false); navigate('/'); }} className="flex items-center gap-2 font-nav text-[#6C6F82] py-2 px-3 w-full text-left hover:text-[#E07A5F]"><LogOut size={18} />Cerrar Sesion</button>
                    : <><Link to="/login" onClick={() => setOpen(false)} className="block font-nav py-2 px-3 text-[#2B2D42]">Iniciar Sesion</Link><Link to="/register" onClick={() => setOpen(false)} className="block font-nav py-2 px-3 text-[#E07A5F]">Registrarse</Link></>}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
