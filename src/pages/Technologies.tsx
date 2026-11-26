import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { getBrandIcon } from '../lib/icons';
import { useQuoteModal } from '../contexts/QuoteContext';
import PageBanner from '../components/PageBanner';
import { SectionHeading, LoadingGrid, ErrorNotice } from '../components/UIStates';
import type { TechnologyCategory } from '../types';

export default function Technologies() {
  usePageMeta({
    title: 'Technologies',
    description:
      'Explore ORBIVEX TECHNOLOGIES core engineering stack: React, Next.js, TypeScript, Node.js, Python, Java, PostgreSQL, Docker, Kubernetes, AWS, Azure, Google Cloud, Cisco, MikroTik, TP-Link Omada, and AI Automation.',
    path: '/technologies',
  });

  const { openQuoteModal } = useQuoteModal();
  const [categories, setCategories] = useState<TechnologyCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTech = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/catalog?type=technologies');
      if (!res.ok) throw new Error('Unable to load technology matrix.');
      const data = await res.json();
      setCategories(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch technologies.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTech();
  }, []);

  return (
    <div>
      <PageBanner
        eyebrow="Technology Capabilities"
        title="Established Platforms, Languages & Infrastructure We Engineer In-House"
        subtitle="We standardize on mature, enterprise-supported technologies with strong security ecosystems, long-term maintainability, and proven performance at scale."
        breadcrumbs={[{ label: 'Technologies' }]}
        actions={
          <button
            type="button"
            onClick={() => openQuoteModal('IT Consultancy')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            Consult Our Architects <ArrowRight className="h-4 w-4" />
          </button>
        }
      />

      <section className="bg-[#F5F8FC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Verified Capability Matrix"
              title="Seven Core Technology Domains"
              subtitle="Every technology represented below reflects genuine, established engineering and operational capability supported by our teams."
            />
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-[#0B1220]">
              <ShieldCheck className="h-4 w-4 text-[#06B6D4]" />
              Production-Tested & Actively Supported
            </div>
          </div>

          {loading ? (
            <LoadingGrid count={6} cols={2} />
          ) : error ? (
            <ErrorNotice message={error} onRetry={fetchTech} />
          ) : (
            <div className="space-y-8">
              {categories.map((cat) => {
                const Icon = getBrandIcon(cat.icon_name);
                return (
                  <div
                    key={cat.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >
                    <div className="flex flex-col justify-between gap-3 border-b border-slate-100 bg-[#0B1220] px-6 py-5 text-white sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h2 className="font-display text-xl font-bold">{cat.category}</h2>
                          <p className="text-xs text-slate-300">{cat.description}</p>
                        </div>
                      </div>
                      <span className="self-start sm:self-center rounded-full bg-[#101D35] border border-[#22D3EE]/30 px-3 py-1 text-[11px] font-semibold text-[#22D3EE]">
                        {(cat.items || []).length} Core Technologies
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
                      {(cat.items || []).map((tech) => (
                        <div
                          key={tech.name}
                          className="rounded-xl border border-slate-200/90 bg-[#F5F8FC]/60 p-5 transition-all hover:border-[#2563EB]/40 hover:bg-white hover:shadow-md"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display text-base font-bold text-[#0B1220]">
                              {tech.name}
                            </h3>
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#06B6D4]" />
                          </div>
                          <p className="mt-1 text-xs font-semibold text-[#2563EB]">
                            {tech.role}
                          </p>
                          <p className="mt-2.5 text-xs leading-relaxed text-[#64748B]">
                            {tech.capability_note}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom Advisory Strip */}
          <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#101D35] p-8 text-white md:flex-row">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-bold">
                Integrating With Existing Legacy Infrastructure?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                We specialize in bridging modern APIs, cloud workloads, and automation pipelines with on-premises ERPs, legacy databases, and enterprise networking environments without disrupting live operations.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Talk to Engineering <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
