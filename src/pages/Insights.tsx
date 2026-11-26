import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, Calendar, ArrowRight, User, Sparkles } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import PageBanner from '../components/PageBanner';
import { LoadingGrid, ErrorNotice } from '../components/UIStates';
import type { ArticleItem } from '../types';

const ARTICLE_CATEGORIES = [
  'All',
  'Cybersecurity',
  'Cloud Computing',
  'Software Development',
  'Artificial Intelligence',
  'Networking',
  'Digital Transformation',
];

export default function Insights() {
  usePageMeta({
    title: 'Insights & Technology Blog',
    description:
      'Read engineering articles, cybersecurity briefings, cloud guides, networking insights, and AI digital transformation perspectives from ORBIVEX TECHNOLOGIES.',
    path: '/insights',
  });

  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [category, setCategory] = useState('All');
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchArticles = async (cat: string, q: string) => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (cat && cat !== 'All') params.set('category', cat);
      if (q.trim()) params.set('q', q.trim());
      const res = await fetch(`/api/articles?${params.toString()}`);
      if (!res.ok) throw new Error('Unable to load technology insights.');
      const data = await res.json();
      setArticles(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch articles.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setQuery(searchInput);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    fetchArticles(category, query);
  }, [category, query]);

  const featuredArticle =
    category === 'All' && !query.trim()
      ? articles.find((a) => a.is_featured) || articles[0]
      : null;

  const listArticles = featuredArticle
    ? articles.filter((a) => a.id !== featuredArticle.id)
    : articles;

  return (
    <div>
      <PageBanner
        eyebrow="Insights & Knowledge Platform"
        title="Engineering Perspectives on Security, Cloud, AI & Digital Transformation"
        subtitle="Practical architectural guides, industry analyses, and technology updates authored by ORBIVEX TECHNOLOGIES engineers and consultants."
        breadcrumbs={[{ label: 'Insights' }]}
      />

      <section className="bg-[#F5F8FC] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search & Category Controls */}
          <div className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search articles by keyword, topic, or tag..."
                  aria-label="Search insights articles"
                  className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {ARTICLE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      category === cat
                        ? 'bg-[#2563EB] text-white shadow-sm'
                        : 'bg-[#F5F8FC] text-[#0B1220] hover:bg-slate-200/70'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {loading ? (
            <LoadingGrid count={6} />
          ) : error ? (
            <ErrorNotice message={error} onRetry={() => fetchArticles(category, query)} />
          ) : articles.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <p className="font-display text-lg font-bold text-[#0B1220]">
                No articles match your search criteria.
              </p>
              <p className="mt-1 text-sm text-[#64748B]">
                Try a broader keyword or switch back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setSearchInput('');
                }}
                className="mt-4 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Featured Article Spotlight */}
              {featuredArticle && (
                <article className="overflow-hidden rounded-3xl border border-slate-200 bg-[#0B1220] text-white shadow-xl">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="relative lg:col-span-6 min-h-[280px]">
                      <img
                        src={featuredArticle.image_url}
                        alt={featuredArticle.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white">
                        <Sparkles className="h-3.5 w-3.5" /> Featured Insight
                      </div>
                    </div>
                    <div className="flex flex-col justify-between p-8 lg:col-span-6 lg:p-10">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                          {featuredArticle.category}
                        </span>
                        <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl leading-tight">
                          <Link
                            to={`/insights/${featuredArticle.slug}`}
                            className="hover:text-[#22D3EE] transition-colors"
                          >
                            {featuredArticle.title}
                          </Link>
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                          {featuredArticle.excerpt}
                        </p>
                      </div>
                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                        <div className="flex items-center gap-4 text-xs text-slate-400">
                          <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium">
                            <User className="h-3.5 w-3.5 text-[#22D3EE]" />
                            {featuredArticle.author_name}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" /> {featuredArticle.read_time}
                          </span>
                        </div>
                        <Link
                          to={`/insights/${featuredArticle.slug}`}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                        >
                          Read Article <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              {/* Article Cards Grid */}
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {listArticles.map((article) => (
                  <article
                    key={article.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative h-48 overflow-hidden bg-[#101D35]">
                      <img
                        src={article.image_url}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-md bg-[#0B1220]/90 px-2.5 py-1 text-[11px] font-semibold text-[#22D3EE]">
                        {article.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center gap-3 text-[11px] text-[#64748B]">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" /> {article.published_at}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" /> {article.read_time}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-lg font-bold text-[#0B1220] group-hover:text-[#2563EB] transition-colors leading-snug">
                          <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="text-xs font-medium text-[#0B1220]">
                          {article.author_name}
                        </span>
                        <Link
                          to={`/insights/${article.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                        >
                          Read More <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
