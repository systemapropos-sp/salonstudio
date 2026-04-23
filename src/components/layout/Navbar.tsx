import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, LogOut, Calendar, Image, Scissors, LayoutDashboard, QrCode, Users } from 'lucide-react';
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
  { label: 'Agenda', href: '/dashboard/stylist', icon: Calendar },
  { label: 'Servicios', href: '/dashboard/stylist', icon: Scissors },
  { label: 'Galeria', href: '/dashboard/stylist', icon: Image },
  { label: 'QR', href: '/dashboard/stylist', icon: QrCode },
];
const adminLinks: LinkItem[] = [
  { label: 'Dashboard', href: '/dashboard/admin', icon: LayoutDashboard },
  { label: 'Equipo', href: '/dashboard/admin', icon: Users },
  { label: 'Citas', href: '/dashboard/admin', icon: Calendar },
];

export default function Navbar() {
  const { user, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const links = role === 'admin' ? adminLinks : role === 'stylist' ? stylistLinks : role === 'client' ? clientLinks : publicLinks;
  const isActive = (href: string) => location.pathname.startsWith(href.split('?')[0]);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-[#E5E0D6]/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#FF6B6B] flex items-center justify-center shadow-lg shadow-[#FF6B6B]/20 group-hover:shadow-xl group-hover:shadow-[#FF6B6B]/30 transition-all">
              <Scissors size={20} className="text-white" />
            </div>
            <span className="font-display text-2xl text-[#2C3333] tracking-tight">SalonStudio</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map(link => (
              <Link key={link.href + link.label} to={link.href}
                className={`font-nav transition-colors relative py-2 ${isActive(link.href) ? 'text-[#FF6B6B]' : 'text-[#6B7280] hover:text-[#2C3333]'}`}>
                {link.icon ? <span className="flex items-center gap-2"><link.icon size={16} />{link.label}</span> : link.label}
                {isActive(link.href) && <motion.div layoutId="nav-indicator" className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[#FF6B6B] rounded-full" />}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <span className="font-body text-sm text-[#6B7280]">{user.name}</span>
                <Button variant="ghost" size="sm" onClick={() => { logout(); navigate('/'); }}
                  className="text-[#6B7280] hover:text-[#FF6B6B] hover:bg-[#FF6B6B]/5 rounded-lg">
                  <LogOut size={16} className="mr-1" />Salir
                </Button>
              </div>
            ) : (
              <>
                <Link to="/login"><Button variant="ghost" size="sm" className="font-nav text-[#6B7280] hover:text-[#2C3333] hover:bg-transparent">Iniciar sesion</Button></Link>
                <Link to="/register"><Button size="sm" className="font-nav bg-[#FF6B6B] hover:bg-[#e55a5a] text-white rounded-xl shadow-lg shadow-[#FF6B6B]/20">Registrarse</Button></Link>
              </>
            )}
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden"><Button variant="ghost" size="icon"><Menu size={24} className="text-[#2C3333]" /></Button></SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-white border-l border-[#E5E0D6] p-8">
              <div className="flex flex-col gap-2 mt-8">
                {links.map(link => (
                  <Link key={link.label} to={link.href} onClick={() => setOpen(false)}
                    className={`font-nav py-3 px-4 rounded-xl transition-all ${isActive(link.href) ? 'bg-[#FF6B6B]/10 text-[#FF6B6B]' : 'text-[#2C3333] hover:bg-[#F7F1E3]'}`}>
                    {link.icon ? <span className="flex items-center gap-3"><link.icon size={20} />{link.label}</span> : link.label}
                  </Link>
                ))}
                <div className="border-t border-[#E5E0D6] pt-4 mt-4">
                  {user ? <button onClick={() => { logout(); setOpen(false); navigate('/'); }} className="flex items-center gap-3 font-nav text-[#6B7280] py-3 px-4 w-full text-left hover:text-[#FF6B6B] rounded-xl hover:bg-[#FF6B6B]/5"><LogOut size={20} />Cerrar sesion</button>
                    : <><Link to="/login" onClick={() => setOpen(false)} className="block font-nav py-3 px-4 text-[#2C3333] rounded-xl hover:bg-[#F7F1E3]">Iniciar sesion</Link><Link to="/register" onClick={() => setOpen(false)} className="block font-nav py-3 px-4 text-[#FF6B6B] rounded-xl hover:bg-[#FF6B6B]/5">Registrarse</Link></>}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
