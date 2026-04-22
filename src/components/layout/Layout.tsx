import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from 'react-hot-toast';

export default function Layout() {
  const location = useLocation();
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <Toaster position="top-right" toastOptions={{
        duration: 3000, style: { fontFamily: "'Inter Variable', sans-serif", fontSize: '14px', borderRadius: '12px' },
        success: { style: { background: '#F0FDF4', color: '#166534', border: '1px solid #BBF7D0' } },
        error: { style: { background: '#FEF2F2', color: '#991B1B', border: '1px solid #FECACA' } },
      }} />
    </div>
  );
}
