import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Building2,
  Clock,
  Layers,
  Info,
} from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { useQuoteModal } from '../contexts/QuoteContext';
import PageBanner from '../components/PageBanner';
import { ErrorNotice } from '../components/UIStates';
import type { ProjectItem } from '../types';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { openQuoteModal } = useQuoteModal();
  const [project, setProject] = useState<ProjectItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  usePageMeta({
    title: project ? project.title : 'Case Study',
    description: project
      ? project.summary
      : 'ORBIVEX TECHNOLOGIES enterprise project case study.',
    path: `/projects/${slug || ''}`,
  });

  const fetchProject = async () => {
    if (!slug) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/projects?slug=${encodeURIComponent(slug)}`);
      if (!res.ok) throw new Error('Case study could not be found.');
      const data = await res.json();
      setProject(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load project.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-24">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-48 rounded bg-slate-200" />
          <div className="h-12 w-3/4 rounded bg-slate-200" />
          <div className="h-80 w-full rounded-2xl bg-slate-200" />
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24">
        <ErrorNotice message={error || 'Project not found.'} onRetry={fetchProject} />
        <div className="mt-6 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageBanner
        eyebrow={`${project.category} · ${project.industry}`}
        title={project.title}
        subtitle={project.summary}
        breadcrumbs={[
          { label: 'Projects', to: '/projects' },
          { label: project.title },
        ]}
        actions={
          <button
            type="button"
            onClick={() => openQuoteModal(project.category)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            Build Something Similar <ArrowRight className="h-4 w-4" />
          </button>
        }
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <ArrowLeft className="h-4 w-4" /> Back to All Projects
            </Link>
            {project.is_sample && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-800">
                <Info className="h-3.5 w-3.5" />
                Sample Placeholder Case Study (Representative Architecture)
              </span>
            )}
          </div>

          {/* Hero Image + Metrics */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
            <img
              src={project.image_url}
              alt={project.title}
              className="h-[320px] w-full object-cover sm:h-[420px]"
            />
            <div className="grid grid-cols-1 divide-y divide-white/10 bg-[#0B1220] text-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              <div className="p-5">
                <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-slate-400">
                  <Building2 className="h-3.5 w-3.5 text-[#22D3EE]" /> Client Profile
                </span>
                <p className="mt-1 font-display text-sm font-bold">{project.client_name}</p>
              </div>
              <div className="p-5">
                <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-[#22D3EE]" /> Industry
                </span>
                <p className="mt-1 font-display text-sm font-bold">{project.industry}</p>
              </div>
              <div className="p-5">
                <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-slate-400">
                  <Clock className="h-3.5 w-3.5 text-[#22D3EE]" /> Timeline
                </span>
                <p className="mt-1 font-display text-sm font-bold">{project.duration}</p>
              </div>
              <div className="p-5">
                <span className="text-[11px] uppercase tracking-wider text-slate-400">
                  Primary Practice
                </span>
                <p className="mt-1 font-display text-sm font-bold text-[#22D3EE]">
                  {project.category}
                </p>
              </div>
            </div>
          </div>

          {/* Highlighted KPIs */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-slate-200 bg-[#F5F8FC] p-6 text-center"
                >
                  <p className="font-display text-3xl font-bold text-[#2563EB]">{m.value}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Narrative Sections */}
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0B1220]">
                  The Business & Technical Challenge
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-[#0B1220]">
                  ORBIVEX Architecture & Execution
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                  {project.solution}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-[#0B1220]">
                  Key Business Outcomes
                </h2>
                <ul className="mt-4 space-y-3">
                  {(project.outcomes || []).map((out) => (
                    <li
                      key={out}
                      className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F5F8FC]/70 p-4 text-sm font-medium text-[#0B1220]"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#06B6D4]" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-[#F5F8FC] p-6">
                <h3 className="font-display text-base font-bold text-[#0B1220]">
                  Technologies Deployed
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(project.technologies || []).map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1220]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#0B1220] p-6 text-white">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                  Next Step
                </span>
                <h3 className="mt-2 font-display text-xl font-bold">
                  Have a Similar Initiative in Mind?
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  Our solutions architects can review your existing landscape and prepare a tailored modernization blueprint.
                </p>
                <button
                  type="button"
                  onClick={() => openQuoteModal(project.category)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                >
                  Request Consultation <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
