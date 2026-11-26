import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, ArrowRight, TrendingUp } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { getBrandIcon } from '../lib/icons';
import { useQuoteModal } from '../contexts/QuoteContext';
import PageBanner from '../components/PageBanner';
import { LoadingGrid, ErrorNotice } from '../components/UIStates';
import type { IndustryItem } from '../types';

export default function Industries() {
  usePageMeta({
    title: 'Industries',
    description:
      'Discover how ORBIVEX TECHNOLOGIES serves Financial Services, Education, Healthcare, Telecommunications, Retail & E-Commerce, Manufacturing, and Government & SMEs.',
    path: '/industries',
  });

  const { openQuoteModal } = useQuoteModal();
  const [industries, setIndustries] = useState<IndustryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchIndustries = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/catalog?type=industries');
      if (!res.ok) throw new Error('Unable to load industries data.');
      const data = await res.json();
      setIndustries(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch industries.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIndustries();
  }, []);

  return (
    <div>
      <PageBanner
        eyebrow="Industries Served"
        title="Sector-Specific Technology Engineered for Real-World Compliance & Scale"
        subtitle="Every industry carries distinct regulatory mandates, uptime thresholds, and legacy integration challenges. We deliver tailored digital solutions aligned with your operational environment."
        breadcrumbs={[{ label: 'Industries' }]}
        actions={
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Consult an Industry Architect <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {/* Sector Anchor Pills */}
      {!loading && industries.length > 0 && (
        <div className="sticky top-[74px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 overflow-x-auto py-3">
              {industries.map((ind) => (
                <a
                  key={ind.slug}
                  href={`#${ind.slug}`}
                  className="shrink-0 rounded-full border border-slate-200 bg-[#F5F8FC] px-4 py-1.5 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                >
                  {ind.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Detailed Industry Cards */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <LoadingGrid count={6} cols={2} />
          ) : error ? (
            <ErrorNotice message={error} onRetry={fetchIndustries} />
          ) : (
            <div className="space-y-12">
              {industries.map((ind) => {
                const Icon = getBrandIcon(ind.icon_name);
                return (
                  <article
                    key={ind.id}
                    id={ind.slug}
                    className="scroll-mt-36 overflow-hidden rounded-3xl border border-slate-200 bg-[#F5F8FC]/60 shadow-sm"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      {/* Left Visual Header */}
                      <div className="relative lg:col-span-4 min-h-[260px] bg-[#0B1220]">
                        <img
                          src={ind.image_url}
                          alt={ind.name}
                          className="h-full w-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/50 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                            <Icon className="h-5 w-5" />
                          </div>
                          <h2 className="mt-3 font-display text-2xl font-bold">{ind.name}</h2>
                          <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                            {ind.tagline}
                          </p>
                        </div>
                      </div>

                      {/* Right Content */}
                      <div className="lg:col-span-8 p-6 sm:p-8">
                        <p className="text-sm leading-relaxed text-[#64748B] sm:text-base">
                          {ind.overview}
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                          <div className="rounded-xl border border-slate-200 bg-white p-5">
                            <h3 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-amber-700">
                              <AlertTriangle className="h-4 w-4 text-amber-500" />
                              Industry Challenges
                            </h3>
                            <ul className="mt-3 space-y-2">
                              {(ind.challenges || []).map((c) => (
                                <li key={c} className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                                  <span>{c}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-xl border border-slate-200 bg-white p-5">
                            <h3 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                              <CheckCircle2 className="h-4 w-4" />
                              ORBIVEX Technology Solutions
                            </h3>
                            <ul className="mt-3 space-y-2">
                              {(ind.solutions || []).map((s) => (
                                <li key={s} className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                                  <span>{s}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Outcomes Bar */}
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#0B1220] px-5 py-4 text-white">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                              <TrendingUp className="h-4 w-4" /> Impact:
                            </span>
                            {(ind.outcomes || []).map((out) => (
                              <span
                                key={out}
                                className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-slate-200"
                              >
                                {out}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => openQuoteModal(`${ind.name} Digital Transformation`)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:text-white cursor-pointer"
                          >
                            Discuss Sector Project <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
