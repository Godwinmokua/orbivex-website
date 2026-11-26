import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ArrowRight, TrendingUp } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { getBrandIcon } from '../lib/icons';
import { useQuoteModal } from '../contexts/QuoteContext';
import PageBanner from '../components/PageBanner';
import { SectionHeading, LoadingGrid, ErrorNotice } from '../components/UIStates';
import type { SolutionItem } from '../types';

export default function Solutions() {
  usePageMeta({
    title: 'Solutions',
    description:
      'Enterprise technology solutions from ORBIVEX TECHNOLOGIES: Enterprise Software, Business Automation, Digital Platforms, Network Management, Cloud Solutions, Data Management, and Custom Technology.',
    path: '/solutions',
  });

  const { openQuoteModal } = useQuoteModal();
  const [solutions, setSolutions] = useState<SolutionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchSolutions = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/catalog?type=solutions');
      if (!res.ok) throw new Error('Unable to load enterprise solutions.');
      const data = await res.json();
      setSolutions(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch solutions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSolutions();
  }, []);

  return (
    <div>
      <PageBanner
        eyebrow="Enterprise Solutions"
        title="Outcome-Driven Technology Solutions Built Around Real Business Challenges"
        subtitle="We go beyond individual tools to architect complete, integrated solutions that solve operational bottlenecks, unify fragmented data, strengthen resilience, and accelerate growth."
        breadcrumbs={[{ label: 'Solutions' }]}
        actions={
          <>
            <button
              type="button"
              onClick={() => openQuoteModal('Enterprise Software Solutions')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              Discuss Your Solution <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              See Case Studies
            </Link>
          </>
        }
      />

      {/* Solutions Grid / Deep Breakdown */}
      <section className="bg-[#F5F8FC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Solution Blueprints"
            title="Seven Strategic Pillars Addressing Modern Enterprise Pain Points"
            subtitle="Every solution below maps the operational challenges organizations face to the structured architecture and measurable deliverables ORBIVEX deploys."
          />

          <div className="mt-12">
            {loading ? (
              <LoadingGrid count={6} cols={2} />
            ) : error ? (
              <ErrorNotice message={error} onRetry={fetchSolutions} />
            ) : (
              <div className="space-y-8">
                {solutions.map((sol, idx) => {
                  const Icon = getBrandIcon(sol.icon_name);
                  return (
                    <article
                      key={sol.id}
                      id={sol.slug}
                      className="scroll-mt-28 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
                    >
                      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 bg-[#0B1220] px-6 py-5 text-white sm:flex-row sm:items-center sm:px-8">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                            <Icon className="h-6 w-6" />
                          </div>
                          <div>
                            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                              Solution 0{idx + 1}
                            </span>
                            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                              {sol.title}
                            </h2>
                          </div>
                        </div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#101D35] px-4 py-1.5 text-xs font-semibold text-[#22D3EE]">
                          <TrendingUp className="h-3.5 w-3.5" />
                          {sol.impact_metric}
                        </div>
                      </div>

                      <div className="p-6 sm:p-8">
                        <p className="text-base font-medium text-[#0B1220]">{sol.tagline}</p>

                        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                          {/* Challenge */}
                          <div className="lg:col-span-4 rounded-xl border border-amber-200/80 bg-amber-50/50 p-5">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                              <AlertCircle className="h-4 w-4 text-amber-600" />
                              Business Challenge Addressed
                            </div>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                              {sol.challenge}
                            </p>
                          </div>

                          {/* Solution */}
                          <div className="lg:col-span-4 rounded-xl border border-[#2563EB]/20 bg-[#F5F8FC] p-5">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                              <CheckCircle2 className="h-4 w-4" />
                              The ORBIVEX Architecture
                            </div>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                              {sol.solution_overview}
                            </p>
                          </div>

                          {/* Key Deliverables */}
                          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-5">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#0B1220]">
                              Key Deliverables
                            </div>
                            <ul className="mt-3 space-y-2">
                              {(sol.deliverables || []).map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                          <Link
                            to="/technologies"
                            className="text-xs font-semibold text-[#64748B] hover:text-[#2563EB]"
                          >
                            Explore underlying technologies →
                          </Link>
                          <button
                            type="button"
                            onClick={() => openQuoteModal(sol.title)}
                            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                          >
                            Request Solution Brief
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
