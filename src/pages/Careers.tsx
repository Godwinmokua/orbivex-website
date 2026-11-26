import { useEffect, useState } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  GraduationCap,
  HeartHandshake,
  Rocket,
  Award,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePageMeta } from '../lib/seo';
import PageBanner from '../components/PageBanner';
import { SectionHeading, LoadingGrid, ErrorNotice } from '../components/UIStates';
import type { JobItem } from '../types';

const CULTURE_PILLARS = [
  {
    icon: Rocket,
    title: 'High-Impact Engineering',
    desc: 'Work directly on mission-critical enterprise software, cloud platforms, security audits, and national-scale networks.',
  },
  {
    icon: GraduationCap,
    title: 'Continuous Learning & Certifications',
    desc: 'Sponsored cloud (AWS/Azure), Cisco/MikroTik networking, and cybersecurity certification tracks plus weekly architecture guilds.',
  },
  {
    icon: HeartHandshake,
    title: 'Collaborative, Low-Ego Culture',
    desc: 'Direct mentorship from principal architects, transparent code reviews, and flexible hybrid working arrangements.',
  },
  {
    icon: Award,
    title: 'Clear Growth & Leadership Tracks',
    desc: 'Structured career progression across Individual Contributor (Staff/Principal) and Engineering Management pathways.',
  },
];

const HIRING_STEPS = [
  { num: '01', title: 'Application & CV Review', desc: 'Our talent team and hiring leads review your technical profile within 5 business days.' },
  { num: '02', title: 'Introductory Discovery Call', desc: 'A 30-minute conversation covering your background, career goals, and role expectations.' },
  { num: '03', title: 'Practical Technical Session', desc: 'Real-world architecture discussion or hands-on exercise—no arbitrary trick puzzles.' },
  { num: '04', title: 'Leadership Chat & Offer', desc: 'Meet ORBIVEX leadership, align on onboarding, and receive a transparent offer.' },
];

export default function Careers() {
  usePageMeta({
    title: 'Careers',
    description:
      'Build your career at ORBIVEX TECHNOLOGIES. Explore open engineering, cybersecurity, networking, and internship vacancies and submit your CV online.',
    path: '/careers',
  });

  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [filterType, setFilterType] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Application Modal State
  const [applyingJob, setApplyingJob] = useState<{ id: number | null; title: string } | null>(null);
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    portfolio_url: '',
    cover_note: '',
  });
  const [cvFile, setCvFile] = useState<{ name: string; url: string } | null>(null);
  const [uploadingCv, setUploadingCv] = useState(false);
  const [cvError, setCvError] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');

  const fetchJobs = async (type: string) => {
    setLoading(true);
    setError('');
    try {
      const url = type === 'All' ? '/api/jobs' : `/api/jobs?type=${encodeURIComponent(type)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Unable to load career vacancies.');
      const data = await res.json();
      setJobs(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch jobs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(filterType);
  }, [filterType]);

  const openApplicationModal = (jobId: number | null, title: string) => {
    setApplyingJob({ id: jobId, title });
    setForm({ full_name: '', email: '', phone: '', portfolio_url: '', cover_note: '' });
    setCvFile(null);
    setCvError('');
    setFormErrors({});
    setSubmitError('');
    setSubmitSuccess('');
  };

  const handleCvUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCvError('');

    if (file.size > 5 * 1024 * 1024) {
      setCvError('CV file must be 5MB or smaller.');
      return;
    }

    setUploadingCv(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const resultStr = String(reader.result || '');
        const base64 = resultStr.split(',')[1];
        const res = await fetch('/api/upload-cv', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName: file.name,
            fileBase64: base64,
            contentType: file.type || 'application/pdf',
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'CV upload failed.');
        setCvFile({ name: data.fileName || file.name, url: data.url });
      } catch (err) {
        setCvError(err instanceof Error ? err.message : 'Unable to upload file.');
      } finally {
        setUploadingCv(false);
      }
    };
    reader.onerror = () => {
      setCvError('Failed to read selected file.');
      setUploadingCv(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitApplication = async (e: FormEvent) => {
    e.preventDefault();
    if (!applyingJob) return;
    setSubmitError('');

    const nextErrors: Record<string, string> = {};
    if (!form.full_name.trim()) nextErrors.full_name = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Valid email address is required.';
    }
    if (!form.phone.trim()) nextErrors.phone = 'Phone number is required.';
    if (form.cover_note.trim().length < 20) {
      nextErrors.cover_note = 'Please tell us about your experience (at least 20 characters).';
    }
    setFormErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_id: applyingJob.id,
          job_title: applyingJob.title,
          ...form,
          cv_url: cvFile?.url || '',
          cv_filename: cvFile?.name || '',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Application submission failed.');
      setSubmitSuccess(data.message);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageBanner
        eyebrow="Careers at ORBIVEX"
        title="Build Systems That Matter Alongside Exceptional Technologists"
        subtitle="Join a disciplined, high-trust engineering company shaping software, cybersecurity, cloud, and network infrastructure across growing enterprises and institutions."
        breadcrumbs={[{ label: 'Careers' }]}
        actions={
          <a
            href="#open-vacancies"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            View Open Positions <ArrowRight className="h-4 w-4" />
          </a>
        }
      />

      {/* Why Work With Us & Culture */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Work With Us"
            title="A Culture Built Around Craftsmanship, Growth & Ownership"
            subtitle="We invest deeply in people who care about writing clean code, securing resilient infrastructure, and delivering measurable outcomes for clients."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CULTURE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-[#F5F8FC]/70 p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1220] text-[#22D3EE]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0B1220]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Vacancies & Internships */}
      <section id="open-vacancies" className="scroll-mt-24 bg-[#F5F8FC] py-20 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Available Opportunities"
              title="Open Vacancies & Internship Tracks"
              subtitle="Explore full-time roles and structured engineering internships. Apply directly online with your CV."
            />
            <div className="flex flex-wrap gap-2">
              {['All', 'Full-Time', 'Internship'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilterType(t)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    filterType === t
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-[#0B1220] hover:border-[#2563EB]'
                  }`}
                >
                  {t === 'All' ? 'All Openings' : `${t} Roles`}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10">
            {loading ? (
              <LoadingGrid count={4} cols={2} />
            ) : error ? (
              <ErrorNotice message={error} onRetry={() => fetchJobs(filterType)} />
            ) : (
              <div className="space-y-5">
                {jobs.map((job) => (
                  <article
                    key={job.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#2563EB]/40 hover:shadow-md sm:p-8"
                  >
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#2563EB]/10 px-3 py-1 text-xs font-semibold text-[#2563EB]">
                            {job.department}
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              job.employment_type === 'Internship'
                                ? 'bg-cyan-50 text-[#06B6D4] border border-cyan-200'
                                : 'bg-slate-100 text-[#0B1220]'
                            }`}
                          >
                            {job.employment_type}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                            <MapPin className="h-3.5 w-3.5" /> {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
                            <Clock className="h-3.5 w-3.5" /> {job.experience_level}
                          </span>
                        </div>
                        <h3 className="mt-3 font-display text-xl font-bold text-[#0B1220] sm:text-2xl">
                          {job.title}
                        </h3>
                        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#64748B]">
                          {job.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => openApplicationModal(job.id, job.title)}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                      >
                        Apply Now <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-100 pt-5 md:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1220]">
                          Key Responsibilities
                        </h4>
                        <ul className="mt-2.5 space-y-1.5">
                          {(job.responsibilities || []).map((r) => (
                            <li key={r} className="flex items-start gap-2 text-xs text-slate-600 sm:text-sm">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1220]">
                          Qualifications & Experience
                        </h4>
                        <ul className="mt-2.5 space-y-1.5">
                          {(job.requirements || []).map((req) => (
                            <li key={req} className="flex items-start gap-2 text-xs text-slate-600 sm:text-sm">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* General Talent Pool / Spontaneous CV */}
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#0B1220] p-8 text-white md:flex-row">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#22D3EE]">
                <Briefcase className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">
                  Don’t See Your Exact Role Listed?
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  We continuously meet outstanding software engineers, network specialists, cloud architects, and cybersecurity analysts. Submit a general CV to join our talent bench.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openApplicationModal(null, 'General Engineering & Talent Pool Application')}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#22D3EE]/40 bg-[#101D35] px-5 py-3 text-sm font-semibold text-[#22D3EE] hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] transition-colors cursor-pointer"
            >
              Submit General CV <Upload className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Hiring Journey"
            title="Transparent, Respectful Application Process"
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HIRING_STEPS.map((s) => (
              <div key={s.num} className="rounded-2xl border border-slate-200 bg-[#F5F8FC] p-6">
                <span className="font-display text-3xl font-bold text-[#2563EB]/30">{s.num}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0B1220]">{s.title}</h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Application & CV Upload Modal */}
      <AnimatePresence>
        {applyingJob && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setApplyingJob(null)}
              className="fixed inset-0 bg-[#0B1220]/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex items-start justify-between bg-[#0B1220] px-6 py-5 text-white">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                    ORBIVEX Talent Application
                  </span>
                  <h2 id="apply-modal-title" className="mt-1 font-display text-xl font-bold">
                    {applyingJob.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setApplyingJob(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                  aria-label="Close application modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
                {submitSuccess ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#0B1220]">
                      Application Received
                    </h3>
                    <p className="text-sm text-[#64748B]">{submitSuccess}</p>
                    <button
                      type="button"
                      onClick={() => setApplyingJob(null)}
                      className="rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitApplication} className="space-y-4" noValidate>
                    {submitError && (
                      <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={form.full_name}
                          onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                          placeholder="David Ochieng"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                        {formErrors.full_name && (
                          <p className="mt-1 text-xs text-rose-600">{formErrors.full_name}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="david@example.com"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                        {formErrors.email && (
                          <p className="mt-1 text-xs text-rose-600">{formErrors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+254 700 000 000"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                        {formErrors.phone && (
                          <p className="mt-1 text-xs text-rose-600">{formErrors.phone}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                          LinkedIn / GitHub / Portfolio
                        </label>
                        <input
                          type="url"
                          value={form.portfolio_url}
                          onChange={(e) => setForm({ ...form, portfolio_url: e.target.value })}
                          placeholder="https://github.com/username"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                        />
                      </div>
                    </div>

                    {/* CV File Upload */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                        Upload CV / Resume (PDF, DOC, DOCX — Max 5MB)
                      </label>
                      <div className="mt-1.5 rounded-xl border border-dashed border-slate-300 bg-[#F5F8FC] p-4">
                        {cvFile ? (
                          <div className="flex items-center justify-between gap-2 text-sm">
                            <span className="inline-flex items-center gap-2 font-medium text-emerald-700 truncate">
                              <FileText className="h-4 w-4 shrink-0" />
                              {cvFile.name}
                            </span>
                            <button
                              type="button"
                              onClick={() => setCvFile(null)}
                              className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        ) : (
                          <label className="flex cursor-pointer flex-col items-center justify-center gap-1.5 text-center">
                            {uploadingCv ? (
                              <>
                                <Loader2 className="h-5 w-5 animate-spin text-[#2563EB]" />
                                <span className="text-xs font-medium text-[#2563EB]">
                                  Uploading CV securely...
                                </span>
                              </>
                            ) : (
                              <>
                                <Upload className="h-5 w-5 text-[#2563EB]" />
                                <span className="text-xs font-semibold text-[#0B1220]">
                                  Click to choose your CV file
                                </span>
                                <span className="text-[11px] text-[#64748B]">
                                  Stored securely for hiring review
                                </span>
                              </>
                            )}
                            <input
                              type="file"
                              accept=".pdf,.doc,.docx"
                              onChange={handleCvUpload}
                              className="hidden"
                              disabled={uploadingCv}
                            />
                          </label>
                        )}
                      </div>
                      {cvError && <p className="mt-1 text-xs text-rose-600">{cvError}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                        Cover Note & Key Achievements *
                      </label>
                      <textarea
                        rows={4}
                        value={form.cover_note}
                        onChange={(e) => setForm({ ...form, cover_note: e.target.value })}
                        placeholder="Summarize your technical strengths, projects you are proud of, and why ORBIVEX excites you..."
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {formErrors.cover_note && (
                        <p className="mt-1 text-xs text-rose-600">{formErrors.cover_note}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting || uploadingCv}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Submitting Application...
                        </>
                      ) : (
                        <>
                          Submit Application <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
