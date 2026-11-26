import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, Share2, Check, ArrowRight } from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { useQuoteModal } from '../contexts/QuoteContext';
import PageBanner from '../components/PageBanner';
import { ErrorNotice } from '../components/UIStates';
import type { ArticleItem } from '../types';

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { openQuoteModal } = useQuoteModal();
  const [article, setArticle] = useState<ArticleItem | null>(null);
  const [related, setRelated] = useState<ArticleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  usePageMeta({
    title: article ? article.title : 'Technology Insight',
    description: article ? article.excerpt : 'ORBIVEX TECHNOLOGIES knowledge article.',
    path: `/insights/${slug || ''}`,
  });

  const fetchArticle = async () => {
    if (!slug) return;
    setLoading(true);
    setError('');
    try {
      const [artRes, allRes] = await Promise.all([
        fetch(`/api/articles?slug=${encodeURIComponent(slug)}`),
        fetch('/api/articles'),
      ]);
      if (!artRes.ok) throw new Error('Article not found.');
      const artData: ArticleItem = await artRes.json();
      setArticle(artData);

      if (allRes.ok) {
        const allArticles: ArticleItem[] = await allRes.json();
        setRelated(allArticles.filter((a) => a.slug !== artData.slug).slice(0, 3));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load article.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticle();
  }, [slug]);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24">
        <div className="animate-pulse space-y-5">
          <div className="h-6 w-32 rounded bg-slate-200" />
          <div className="h-12 w-4/5 rounded bg-slate-200" />
          <div className="h-72 w-full rounded-2xl bg-slate-200" />
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24">
        <ErrorNotice message={error || 'Article not found.'} onRetry={fetchArticle} />
        <div className="mt-6 text-center">
          <Link to="/insights" className="text-sm font-semibold text-[#2563EB]">
            ← Back to Insights
          </Link>
        </div>
      </div>
    );
  }

  const blocks = article.content.split('\n\n').filter(Boolean);

  return (
    <div>
      <PageBanner
        eyebrow={article.category}
        title={article.title}
        subtitle={article.excerpt}
        breadcrumbs={[
          { label: 'Insights', to: '/insights' },
          { label: article.category },
        ]}
      />

      <article className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Meta & Share Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="flex flex-wrap items-center gap-5 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-2 font-semibold text-[#0B1220]">
                <User className="h-4 w-4 text-[#2563EB]" />
                {article.author_name} · <span className="font-normal text-[#64748B]">{article.author_role}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#06B6D4]" /> {article.published_at}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#06B6D4]" /> {article.read_time}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0B1220] hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
              {copied ? 'Link Copied' : 'Share Article'}
            </button>
          </div>

          {/* Hero Image */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
            <img
              src={article.image_url}
              alt={article.title}
              className="h-[300px] w-full object-cover sm:h-[420px]"
            />
          </div>

          {/* Article Body */}
          <div className="mt-10 space-y-6 text-base leading-[1.85] text-slate-700">
            {blocks.map((block, i) => {
              if (block.startsWith('## ')) {
                return (
                  <h2
                    key={i}
                    className="pt-4 font-display text-2xl font-bold text-[#0B1220]"
                  >
                    {block.replace('## ', '')}
                  </h2>
                );
              }
              return <p key={i}>{block}</p>;
            })}
          </div>

          {/* Tags */}
          {article.tags && article.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Topics:
              </span>
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F5F8FC] border border-slate-200 px-3 py-1 text-xs font-medium text-[#0B1220]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Contextual CTA */}
          <div className="mt-12 rounded-2xl bg-[#0B1220] p-8 text-white flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                ORBIVEX Advisory
              </span>
              <h3 className="mt-1 font-display text-xl font-bold">
                Need expert guidance on {article.category}?
              </h3>
              <p className="mt-1.5 text-xs text-slate-300">
                Speak directly with our senior architects for an evaluation tailored to your environment.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openQuoteModal(article.category)}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              Talk to an Architect <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <ArrowLeft className="h-4 w-4" /> Return to All Insights
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-[#F5F8FC] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#0B1220]">
              Continue Reading
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/insights/${item.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-[#2563EB]/40 hover:shadow-md"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#06B6D4]">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0B1220] group-hover:text-[#2563EB]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#64748B] line-clamp-2">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
