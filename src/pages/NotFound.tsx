import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Compass } from 'lucide-react';
import { usePageMeta } from '../lib/seo';

export default function NotFound() {
  usePageMeta({
    title: '404 — Page Not Found',
    description: 'The requested page could not be located on ORBIVEX TECHNOLOGIES.',
    path: '/404',
  });

  return (
    <section className="relative overflow-hidden bg-[#0B1220] py-28 text-white">
      <div className="absolute inset-0 bg-tech-grid opacity-70" />
      <div className="relative mx-auto max-w-2xl px-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#101D35] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
          Error 404 · Route Not Found
        </span>
        <h1 className="mt-6 font-display text-6xl font-bold tracking-tight sm:text-7xl">
          404
        </h1>
        <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
          This Endpoint Doesn’t Exist
        </h2>
        <p className="mt-4 text-base text-slate-300">
          The page you are looking for may have been moved or renamed. Use the quick links below to navigate back to ORBIVEX TECHNOLOGIES.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <Home className="h-4 w-4" /> Return Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            <Compass className="h-4 w-4" /> Explore Services
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
}
