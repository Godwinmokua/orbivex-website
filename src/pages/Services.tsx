import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Sparkles, ShieldCheck, Layers } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { getBrandIcon } from '../lib/icons';
import { useQuoteModal } from '../contexts/QuoteContext';
import PageBanner from '../components/PageBanner';
import { SectionHeading, LoadingGrid, ErrorNotice } from '../components/UIStates';
import type { ServiceItem } from '../types';

export default function Services() {
  usePageMeta({
    title: 'Services',
    description:
      'Explore ORBIVEX TECHNOLOGIES services: Software Development, IT Infrastructure & Networking, Cybersecurity, Cloud Computing & DevOps, AI & Automation, and IT Consultancy.',
    path: '/services',
  });

  const { openQuoteModal } = useQuoteModal();
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchServices = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/catalog?type=services');
      if (!res.ok) throw new Error('Unable to load services catalog.');
      const data = await res.json();
      setServices(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch services.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div>
      <PageBanner
        eyebrow="Technology Services"
        title="End-to-End Engineering, Infrastructure & Advisory Services"
        subtitle="From bespoke enterprise applications and resilient multi-site networks to zero-trust cybersecurity, cloud migration, and AI workflow automation—every practice is backed by senior specialists."
        breadcrumbs={[{ label: 'Services' }]}
        actions={
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            Request a Service Proposal <ArrowRight className="h-4 w-4" />
          </button>
        }
      />

      {/* Quick Anchor Nav */}
      {!loading && services.length > 0 && (
        <div className="sticky top-[74px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 overflow-x-auto py-3">
              {services.map((s) => (
                <a
                  key={s.slug}
                  href={`#${s.slug}`}
                  className="shrink-0 rounded-full border border-slate-200 bg-[#F5F8FC] px-4 py-1.5 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Services Detailed Sections */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <LoadingGrid count={6} cols={2} />
          ) : error ? (
            <ErrorNotice message={error} onRetry={fetchServices} />
          ) : (
            <div className="space-y-16 lg:space-y-24">
              {services.map((service, index) => {
                const Icon = getBrandIcon(service.icon_name);
                const reversed = index % 2 === 1;
                return (
                  <article
                    key={service.id}
                    id={service.slug}
                    className="scroll-mt-36 grid grid-cols-1 items-center gap-10 rounded-3xl border border-slate-200 bg-[#F5F8FC]/60 p-6 sm:p-10 lg:grid-cols-12"
                  >
                    {/* Visual */}
                    <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1220] shadow-lg">
                        <img
                          src={service.image_url}
                          alt={service.title}
                          className="h-72 w-full object-cover sm:h-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/85 via-[#0B1220]/20 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-lg">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                              Practice 0{index + 1}
                            </p>
                            <p className="font-display text-lg font-bold text-white">
                              {service.title}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#06B6D4]">
                        {service.subtitle}
                      </span>
                      <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1220] sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                        {service.description}
                      </p>

                      {/* Capabilities & Benefits */}
                      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="rounded-xl border border-slate-200 bg-white p-5">
                          <h3 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[#0B1220]">
                            <Layers className="h-4 w-4 text-[#2563EB]" />
                            Core Capabilities
                          </h3>
                          <ul className="mt-3 space-y-2">
                            {(service.capabilities || []).map((cap) => (
                              <li
                                key={cap}
                                className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-white p-5">
                          <h3 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[#0B1220]">
                            <Sparkles className="h-4 w-4 text-[#06B6D4]" />
                            Business Benefits
                          </h3>
                          <ul className="mt-3 space-y-2">
                            {(service.benefits || []).map((ben) => (
                              <li
                                key={ben}
                                className="flex items-start gap-2 text-xs font-medium text-slate-700 sm:text-sm"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                                <span>{ben}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => openQuoteModal(service.title)}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/20 hover:bg-[#1D4ED8] cursor-pointer"
                        >
                          Inquire About {service.title}
                          <ArrowRight className="h-4 w-4" />
                        </button>
                        <Link
                          to="/contact"
                          className="text-sm font-semibold text-[#0B1220] hover:text-[#2563EB]"
                        >
                          Speak with a Specialist →
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Engagement Models */}
      <section className="bg-[#0B1220] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Flexible Engagement Models"
            title="Structured to Match Your Organization’s Pace"
            subtitle="Choose the engagement structure that fits your internal engineering capacity, compliance obligations, and budget horizon."
            align="center"
            dark
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: 'Fixed-Scope Project Delivery',
                desc: 'Ideal for clearly defined software builds, cloud migrations, security audits, or network rollouts with milestone-based deliverables and fixed timelines.',
              },
              {
                title: 'Dedicated Engineering Pod',
                desc: 'Scale quickly with a cross-functional ORBIVEX team—developers, DevOps, and QA—working seamlessly alongside your internal stakeholders.',
              },
              {
                title: 'Managed IT, NOC & SOC Retainer',
                desc: 'Ongoing 24/7 infrastructure monitoring, cybersecurity operations, software maintenance, and strategic CIO advisory under guaranteed SLAs.',
              },
            ].map((m) => (
              <div
                key={m.title}
                className="rounded-2xl border border-white/12 bg-[#101D35] p-7"
              >
                <ShieldCheck className="h-7 w-7 text-[#22D3EE]" />
                <h3 className="mt-4 font-display text-xl font-bold text-white">{m.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
