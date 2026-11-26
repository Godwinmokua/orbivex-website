import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import QuoteModal from './QuoteModal';
import { getWhatsAppLink } from '../lib/contactConfig';

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B1220]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <QuoteModal />

      {/* Quick WhatsApp Business Float */}
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ORBIVEX TECHNOLOGIES on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#0B1220] border border-[#22D3EE]/40 px-4 py-3 text-xs font-semibold text-white shadow-xl shadow-[#0B1220]/30 transition-all hover:scale-105 hover:border-[#22D3EE] hover:bg-[#101D35]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
          <MessageCircle className="h-3.5 w-3.5" />
        </span>
        <span className="hidden sm:inline">WhatsApp Desk</span>
      </a>
    </div>
  );
}
