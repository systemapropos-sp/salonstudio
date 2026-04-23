import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from 'react-hot-toast';

export default function Layout() {
  const location = useLocation();
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF5]">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <Toaster position="top-right" toastOptions={{
        duration: 3000, style: { fontFamily: "'Inter Variable', sans-serif", fontSize: '13px', borderRadius: '14px', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' },
        success: { iconTheme: { primary: '#96CEB4', secondary: '#fff' } },
        error: { iconTheme: { primary: '#FF6B6B', secondary: '#fff' } },
      }} />
    </div>
  );
}
