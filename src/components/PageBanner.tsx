import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface Crumb {
  label: string;
  to?: string;
}

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: Crumb[];
  actions?: ReactNode;
}

export default function PageBanner({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  actions,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B1220] text-white">
      <div className="absolute inset-0 bg-tech-grid opacity-80" />
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#2563EB]/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-[#06B6D4]/15 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
          <Link to="/" className="hover:text-[#22D3EE] transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[#22D3EE] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-[#22D3EE]">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#101D35]/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#22D3EE]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
            {eyebrow}
          </span>
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.1]">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {subtitle}
          </p>
          {actions && <div className="mt-8 flex flex-wrap items-center gap-4">{actions}</div>}
        </motion.div>
      </div>
    </section>
  );
}
