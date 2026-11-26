import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Info, Filter } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { useQuoteModal } from '../contexts/QuoteContext';
import PageBanner from '../components/PageBanner';
import { LoadingGrid, ErrorNotice } from '../components/UIStates';
import type { ProjectItem } from '../types';

const CATEGORIES = [
  'All',
  'Software Engineering',
  'Cybersecurity',
  'Cloud & DevOps',
  'IT Infrastructure',
  'AI & Automation',
];

export default function Projects() {
  usePageMeta({
    title: 'Projects & Portfolio',
    description:
      'Explore ORBIVEX TECHNOLOGIES portfolio and sample case studies across software engineering, IT infrastructure, cybersecurity, cloud computing, and AI automation.',
    path: '/projects',
  });

  const { openQuoteModal } = useQuoteModal();
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProjects = async (category: string) => {
    setLoading(true);
    setError('');
    try {
      const url =
        category === 'All'
          ? '/api/projects'
          : `/api/projects?category=${encodeURIComponent(category)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Unable to load portfolio projects.');
      const data = await res.json();
      setProjects(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch projects.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects(selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <PageBanner
        eyebrow="Portfolio & Case Studies"
        title="Engineered Solutions With Measurable Technical Outcomes"
        subtitle="Review representative architecture engagements illustrating how ORBIVEX TECHNOLOGIES solves complex software, networking, security, cloud, and automation challenges."
        breadcrumbs={[{ label: 'Projects' }]}
        actions={
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            Start Your Project <ArrowRight className="h-4 w-4" />
          </button>
        }
      />

      <section className="bg-[#F5F8FC] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Transparent Sample Portfolio Notice */}
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#2563EB]/25 bg-white px-5 py-4 text-sm text-[#0B1220] shadow-xs">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
            <p className="text-xs leading-relaxed text-[#64748B] sm:text-sm">
              <strong className="text-[#0B1220]">Representative Sample Portfolio:</strong> The projects below are realistic sample case studies clearly marked as placeholders demonstrating ORBIVEX TECHNOLOGIES’ engineering capabilities until client-authorized production engagements are published.
            </p>
          </div>

          {/* Category Filter Bar */}
          <div className="mb-10 flex flex-wrap items-center gap-2.5">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              <Filter className="h-3.5 w-3.5" /> Filter:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#2563EB] text-white shadow-md shadow-[#2563EB]/25'
                    : 'border border-slate-200 bg-white text-[#0B1220] hover:border-[#2563EB]/50 hover:text-[#2563EB]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <LoadingGrid count={6} />
          ) : error ? (
            <ErrorNotice message={error} onRetry={() => fetchProjects(selectedCategory)} />
          ) : projects.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-[#0B1220]">
                No projects found in this category.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="mt-4 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-52 overflow-hidden bg-[#101D35]">
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/85 via-transparent to-transparent" />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                      <span className="rounded-md bg-[#0B1220]/90 px-2.5 py-1 text-[11px] font-semibold text-[#22D3EE]">
                        {project.category}
                      </span>
                      {project.is_sample && (
                        <span className="rounded-md bg-amber-400 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B1220]">
                          Sample Project
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-200">
                      <span className="font-medium">{project.industry}</span>
                      <span className="text-[11px] text-[#22D3EE]">{project.duration}</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#0B1220] group-hover:text-[#2563EB] transition-colors">
                        <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                        {project.summary}
                      </p>

                      {project.metrics && project.metrics.length > 0 && (
                        <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-[#F5F8FC] p-3">
                          {project.metrics.slice(0, 2).map((m) => (
                            <div key={m.label}>
                              <p className="font-display text-base font-bold text-[#2563EB]">
                                {m.value}
                              </p>
                              <p className="text-[11px] text-[#64748B]">{m.label}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {(project.technologies || []).slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-[#0B1220]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                      >
                        Read Full Case Study <ExternalLink className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
