import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Clock,
  Award,
  Layers,
  Headphones,
  Quote,
  Star,
  ExternalLink,
} from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { getBrandIcon } from '../lib/icons';
import { useQuoteModal } from '../contexts/QuoteContext';
import { SectionHeading, LoadingGrid, ErrorNotice } from '../components/UIStates';
import BrandLogo from '../components/BrandLogo';
import type {
  ServiceItem,
  IndustryItem,
  TechnologyCategory,
  ProjectItem,
  TestimonialItem,
} from '../types';

const WHY_CHOOSE_US = [
  {
    icon: ShieldCheck,
    title: 'Security-First Architecture',
    desc: 'Zero-trust principles, encrypted pipelines, and proactive threat modeling embedded into every software and network deployment.',
  },
  {
    icon: Layers,
    title: 'End-to-End Ownership',
    desc: 'One cohesive engineering partner across software, networking, cloud, cybersecurity, and AI—eliminating fragmented vendor handoffs.',
  },
  {
    icon: Zap,
    title: 'Enterprise-Grade Reliability',
    desc: 'Architected for high availability, automated failover, and predictable performance under mission-critical operational loads.',
  },
  {
    icon: Clock,
    title: 'Transparent Agile Delivery',
    desc: 'Milestone-based roadmaps, weekly executive demonstrations, and measurable KPIs from architecture review through production rollout.',
  },
  {
    icon: Award,
    title: 'Certified Multi-Domain Engineers',
    desc: 'Senior full-stack developers, cloud architects, cybersecurity analysts, and Cisco/MikroTik network specialists working as one unit.',
  },
  {
    icon: Headphones,
    title: 'Long-Term Managed Partnership',
    desc: 'Dedicated SLAs, continuous monitoring, patching, and strategic advisory that keep your technology investments compounding in value.',
  },
];

export default function Home() {
  usePageMeta({
    title: 'ORBIVEX TECHNOLOGIES | Engineering Tomorrow. Transforming Today.',
    description:
      'Empowering businesses through innovative technology, intelligent digital solutions, software engineering, cybersecurity, cloud computing, AI, and reliable IT infrastructure.',
    path: '/',
  });

  const { openQuoteModal } = useQuoteModal();
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [industries, setIndustries] = useState<IndustryItem[]>([]);
  const [technologies, setTechnologies] = useState<TechnologyCategory[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadHomeData = async () => {
    setLoading(true);
    setError('');
    try {
      const [catalogRes, projectsRes, testimonialsRes] = await Promise.all([
        fetch('/api/catalog?type=all'),
        fetch('/api/projects?featured=true'),
        fetch('/api/testimonials'),
      ]);
      if (!catalogRes.ok || !projectsRes.ok || !testimonialsRes.ok) {
        throw new Error('Failed to retrieve live corporate data.');
      }
      const catalogData = await catalogRes.json();
      const projectsData = await projectsRes.json();
      const testimonialsData = await testimonialsRes.json();

      setServices(catalogData.services || []);
      setIndustries(catalogData.industries || []);
      setTechnologies(catalogData.technologies || []);
      setProjects(projectsData || []);
      setTestimonials(testimonialsData || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load homepage content.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHomeData();
  }, []);

  return (
    <div>
      {/* 1. PREMIUM HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0B1220] text-white">
        <div className="absolute inset-0 bg-tech-grid opacity-90" />
        {/* Subtle orbital glow accents */}
        <div className="pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#2563EB]/22 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-[-20%] left-[-5%] h-[420px] w-[420px] rounded-full bg-[#06B6D4]/15 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#22D3EE]/30 bg-[#101D35]/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#22D3EE]">
                <span className="h-2 w-2 rounded-full bg-[#22D3EE] animate-pulse" />
                Enterprise Technology & Digital Transformation Partner
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[58px] leading-[1.06]">
                Engineering Tomorrow.{' '}
                <span className="bg-gradient-to-r from-[#22D3EE] via-[#3B82F6] to-[#6366F1] bg-clip-text text-transparent">
                  Transforming Today.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Empowering businesses through innovative technology, intelligent digital solutions, and reliable IT infrastructure. From mission-critical software engineering to zero-trust cybersecurity, cloud migration, and AI automation, ORBIVEX TECHNOLOGIES builds the digital backbone enterprises rely on.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#2563EB]/30 transition-all hover:bg-[#1D4ED8] hover:translate-y-[-1px]"
                >
                  Explore Our Solutions
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#22D3EE]/60 hover:bg-white/10"
                >
                  Talk to Our Team
                </Link>
              </div>

              {/* Enterprise Trust Bar */}
              <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
                {[
                  { value: '99.95%', label: 'Infrastructure Uptime SLA' },
                  { value: '6+', label: 'Core Tech Practices' },
                  { value: '24/7', label: 'NOC & Security Monitoring' },
                  { value: '100%', label: 'Security-First Delivery' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Visual Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-2xl border border-white/12 bg-[#101D35]/90 p-6 shadow-2xl shadow-black/50 backdrop-blur-md">
                {/* Hero Photography Frame */}
                <div className="relative overflow-hidden rounded-xl border border-white/10">
                  <img
                    src="/images/hero-tech.jpg"
                    alt="Enterprise data center and digital infrastructure engineering"
                    className="h-56 w-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/30 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0B1220]/85 px-2.5 py-1 text-[11px] font-semibold text-[#22D3EE] border border-[#22D3EE]/30">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      All Systems Operational
                    </span>
                    <span className="text-[11px] font-medium text-slate-300">
                      ISO-Aligned Engineering
                    </span>
                  </div>
                </div>

                {/* Supplied ORBIVEX Dark Emblem Integration */}
                <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#0B1220] px-4 py-3.5">
                  <BrandLogo variant="dark" layout="horizontal" />
                  <span className="hidden sm:inline-block rounded-full bg-[#2563EB]/20 px-3 py-1 text-[11px] font-semibold text-[#22D3EE]">
                    INNOVATE · DEVELOP · ELEVATE
                  </span>
                </div>

                {/* Capability Matrix Chips */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {[
                    { label: 'Software Engineering', status: 'Web · Mobile · APIs' },
                    { label: 'Network & Servers', status: 'Cisco · MikroTik · NOC' },
                    { label: 'Cybersecurity', status: 'Audits · Zero-Trust' },
                    { label: 'Cloud & AI Ops', status: 'AWS · Azure · Automation' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-white/8 bg-[#0B1220]/70 p-3"
                    >
                      <p className="text-xs font-semibold text-white">{item.label}</p>
                      <p className="mt-0.5 text-[11px] text-[#22D3EE]">{item.status}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-slate-200 bg-[#F5F8FC] p-8">
                <div className="flex justify-center rounded-xl bg-white p-6 shadow-sm border border-slate-100">
                  <img
                    src="/images/orbivex-logo-light.png"
                    alt="ORBIVEX TECHNOLOGIES Official Brand Identity"
                    className="h-44 w-auto object-contain logo-on-light"
                  />
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white p-4 border border-slate-100">
                    <p className="font-display text-2xl font-bold text-[#2563EB]">Multi-Sector</p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Finance, Healthcare, Telecom, Government & SMEs
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-4 border border-slate-100">
                    <p className="font-display text-2xl font-bold text-[#06B6D4]">Full-Stack</p>
                    <p className="mt-1 text-xs text-[#64748B]">
                      From physical networks to AI-powered cloud software
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Who We Are"
                title="A Strategic Technology Partner Built for Modern Enterprise Complexity"
                subtitle="ORBIVEX TECHNOLOGIES bridges the gap between visionary business strategy and disciplined technical execution. We design, engineer, secure, and manage modern digital ecosystems that enable institutions and enterprises to scale with confidence."
              />
              <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Whether modernizing legacy enterprise software, securing multi-branch corporate networks, migrating workloads to AWS or Azure, or deploying AI-assisted workflow automation, our multidisciplinary teams operate with precision, accountability, and measurable business focus.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  'Bespoke enterprise software & resilient APIs',
                  'High-availability enterprise networking & server infrastructure',
                  'Proactive cybersecurity assessments & continuous monitoring',
                  'Practical AI integration & business process automation',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-sm font-medium text-[#0B1220]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1220] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#101D35]"
                >
                  Discover Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openQuoteModal('IT Consultancy')}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-[#0B1220] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
                >
                  Schedule an Architecture Call
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED SERVICES */}
      <section className="bg-[#F5F8FC] py-20 lg:py-24 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Core Services"
              title="Comprehensive Technology Capabilities Under One Roof"
              subtitle="Six specialized engineering and advisory practices designed to modernize operations, eliminate downtime, and protect critical digital assets."
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              Explore All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12">
            {loading ? (
              <LoadingGrid count={6} />
            ) : error ? (
              <ErrorNotice message={error} onRetry={loadHomeData} />
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => {
                  const Icon = getBrandIcon(service.icon_name);
                  return (
                    <div
                      key={service.id}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-[#0B1220]/5"
                    >
                      <div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1220] text-[#22D3EE] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="mt-5 font-display text-xl font-bold text-[#0B1220]">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                          {service.subtitle}
                        </p>
                        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                          {(service.capabilities || []).slice(0, 3).map((cap) => (
                            <li key={cap} className="flex items-center gap-2 text-xs font-medium text-slate-600">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
                              {cap}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                        <Link
                          to={`/services#${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] group-hover:gap-2.5 transition-all"
                        >
                          Learn More <ArrowRight className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openQuoteModal(service.title)}
                          className="text-xs font-semibold text-[#64748B] hover:text-[#0B1220] cursor-pointer"
                        >
                          Inquire
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why ORBIVEX TECHNOLOGIES"
            title="Engineered for Accountability, Performance, and Scale"
            subtitle="Organizations choose ORBIVEX when reliability is non-negotiable and technology must translate directly into operational resilience and competitive advantage."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/90 bg-[#F5F8FC]/60 p-7 transition-colors hover:bg-white hover:border-[#06B6D4]/40 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#0B1220]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGY CAPABILITIES BAND */}
      <section className="relative overflow-hidden bg-[#0B1220] py-20 lg:py-24 text-white">
        <div className="absolute inset-0 bg-tech-grid opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Technology Stack"
              title="Proven Modern Platforms & Enterprise Tooling"
              subtitle="We build and operate on battle-tested frameworks, cloud ecosystems, networking hardware, and automation stacks supported by our in-house engineers."
              dark
            />
            <Link
              to="/technologies"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-[#22D3EE] hover:bg-white/10"
            >
              Full Technology Matrix <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {technologies.slice(0, 7).map((cat) => {
              const Icon = getBrandIcon(cat.icon_name);
              return (
                <div
                  key={cat.id}
                  className="rounded-xl border border-white/10 bg-[#101D35]/80 p-5 backdrop-blur-sm transition-colors hover:border-[#22D3EE]/40"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]/20 text-[#22D3EE]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-base font-bold text-white">
                      {cat.category}
                    </h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(cat.items || []).map((tech) => (
                      <span
                        key={tech.name}
                        className="rounded-md border border-white/10 bg-[#0B1220] px-2.5 py-1 text-xs font-medium text-slate-200"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
            {/* 8th CTA Card */}
            <Link
              to="/technologies"
              className="flex flex-col justify-between rounded-xl border border-[#22D3EE]/30 bg-gradient-to-br from-[#2563EB]/25 to-[#06B6D4]/15 p-5 transition-transform hover:-translate-y-0.5"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                  Architecture Advisory
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  Need help selecting the right enterprise stack?
                </h3>
              </div>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE]">
                View Capabilities <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Featured Portfolio"
              title="Representative Case Studies & Technical Outcomes"
              subtitle="Explore sample enterprise engagements illustrating our architecture standards, security rigor, and delivery outcomes across industries."
            />
            <Link
              to="/projects"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              View All Projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12">
            {loading ? (
              <LoadingGrid count={3} />
            ) : (
              <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
                {projects.slice(0, 3).map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0B1220]/8"
                  >
                    <div className="relative h-52 overflow-hidden bg-[#101D35]">
                      <img
                        src={project.image_url}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/80 via-transparent to-transparent" />
                      <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                        <span className="rounded-md bg-[#0B1220]/85 px-2.5 py-1 text-[11px] font-semibold text-[#22D3EE] backdrop-blur-sm">
                          {project.category}
                        </span>
                        {project.is_sample && (
                          <span className="rounded-md bg-amber-500/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B1220]">
                            Sample Case Study
                          </span>
                        )}
                      </div>
                      <span className="absolute bottom-3 left-3 text-xs font-medium text-slate-200">
                        {project.industry}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#0B1220] group-hover:text-[#2563EB] transition-colors">
                          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                          {project.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {(project.technologies || []).slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="rounded-md bg-[#F5F8FC] px-2.5 py-1 text-[11px] font-medium text-[#0B1220] border border-slate-200"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="text-xs font-semibold text-[#06B6D4]">
                          {project.metrics?.[0]
                            ? `${project.metrics[0].value} ${project.metrics[0].label}`
                            : project.duration}
                        </span>
                        <Link
                          to={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                        >
                          Case Study <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. INDUSTRIES SERVED */}
      <section className="bg-[#F5F8FC] py-20 lg:py-24 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Industries Served"
              title="Domain-Aligned Technology for Critical Sectors"
              subtitle="We tailor architectures to the compliance, uptime, and operational realities of every sector we serve."
            />
            <Link
              to="/industries"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              Explore All Industries <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => {
              const Icon = getBrandIcon(ind.icon_name);
              return (
                <Link
                  key={ind.id}
                  to={`/industries#${ind.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F8FC] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0B1220]">
                    {ind.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B] line-clamp-3">
                    {ind.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                    Sector Solutions <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client Perspectives"
            title="Trusted by Technology & Operations Leaders"
            subtitle="Representative partner feedback highlighting our commitment to engineering excellence, security posture, and transparent execution."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F5F8FC]/60 p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-8 w-8 text-[#06B6D4]/40" />
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: t.rating || 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#0B1220]">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-200 pt-4">
                  <p className="font-display text-sm font-bold text-[#0B1220]">
                    {t.author_name}
                  </p>
                  <p className="text-xs text-[#64748B]">
                    {t.author_role}, {t.company}
                  </p>
                  <span className="mt-1.5 inline-block rounded bg-[#2563EB]/10 px-2 py-0.5 text-[10px] font-semibold text-[#2563EB]">
                    {t.industry}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT CTA BANNER */}
      <section className="bg-[#0B1220] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#101D35] via-[#0B1220] to-[#101D35] px-6 py-14 text-center sm:px-12 lg:py-16">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#2563EB]/25 blur-[100px]" />
            <div className="relative mx-auto max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#0B1220]/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                Start Your Transformation
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                Ready to Modernize Your Systems & Infrastructure?
              </h2>
              <p className="mt-4 text-base text-slate-300">
                Connect with ORBIVEX TECHNOLOGIES architects to scope your next software build, cybersecurity program, cloud migration, or enterprise network upgrade.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#2563EB]/30 hover:bg-[#1D4ED8] cursor-pointer"
                >
                  Request a Tailored Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:border-[#22D3EE]/60 hover:bg-white/10"
                >
                  Talk to Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
