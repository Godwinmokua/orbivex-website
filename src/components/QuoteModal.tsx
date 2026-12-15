import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { X, CheckCircle2, AlertCircle, Loader2, ArrowRight, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useQuoteModal } from '../contexts/QuoteContext';

const SERVICE_OPTIONS = [
  'Software Development',
  'IT Infrastructure & Networking',
  'Cybersecurity',
  'Cloud Computing & DevOps',
  'AI & Automation',
  'IT Consultancy',
  'Enterprise Software Solutions',
  'Business Automation',
  'Digital Platforms',
  'Network Management Solutions',
  'Cloud-Based Solutions',
  'Data Management',
  'Custom Technology Solutions',
];

const BUDGET_OPTIONS = [
  'Under $10,000',
  '$10,000 – $25,000',
  '$25,000 – $75,000',
  '$75,000 – $150,000',
  '$150,000+ (Enterprise)',
  'To be discussed',
];

const TIMELINE_OPTIONS = [
  'Immediate (Within 30 days)',
  'Short-term (1 – 3 months)',
  'Medium-term (3 – 6 months)',
  'Strategic roadmap (6+ months)',
];

export default function QuoteModal() {
  const { isOpen, defaultService, closeQuoteModal } = useQuoteModal();
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    company_name: '',
    service_category: defaultService,
    budget_range: 'To be discussed',
    timeline: 'Short-term (1 – 3 months)',
    project_details: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [autoReply, setAutoReply] = useState<{
    reference_id: string;
    email_status: string;
    whatsapp_status: string;
    reply_subject: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({ ...prev, service_category: defaultService || 'Software Development' }));
      setErrors({});
      setApiError('');
      setSubmittedMessage('');
      setAutoReply(null);
    }
  }, [isOpen, defaultService]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.full_name.trim()) next.full_name = 'Full name is required.';
    if (!form.email.trim()) {
      next.email = 'Work email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!form.service_category.trim()) next.service_category = 'Select a service or solution.';
    if (form.project_details.trim().length < 15) {
      next.project_details = 'Please describe your objectives (at least 15 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit quote request.');
      setSubmittedMessage(data.message);
      setAutoReply(data.auto_response || null);
      setForm({
        full_name: '',
        email: '',
        phone: '',
        company_name: '',
        service_category: defaultService,
        budget_range: 'To be discussed',
        timeline: 'Short-term (1 – 3 months)',
        project_details: '',
      });
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuoteModal}
            className="fixed inset-0 bg-[#0B1220]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-white/10 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between bg-[#0B1220] px-6 py-5 text-white">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                  ORBIVEX Solutions Desk
                </span>
                <h2 id="quote-modal-title" className="mt-1 font-display text-2xl font-bold">
                  Request a Proposal & Quote
                </h2>
                <p className="mt-1 text-xs text-slate-300">
                  Share your technical scope and our architecture team will prepare a tailored assessment.
                </p>
              </div>
              <button
                type="button"
                onClick={closeQuoteModal}
                aria-label="Close quote modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {submittedMessage ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0B1220]">
                    Proposal Request Received
                  </h3>
                  {autoReply?.reference_id && (
                    <div className="inline-flex items-center rounded-full bg-[#F5F8FC] border border-slate-200 px-3.5 py-1 text-xs font-bold text-[#2563EB]">
                      Reference ID: {autoReply.reference_id}
                    </div>
                  )}
                  <p className="mx-auto max-w-md text-sm text-[#64748B] leading-relaxed">
                    {submittedMessage}
                  </p>
                  {autoReply && (
                    <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-[#F5F8FC] p-3.5 text-xs text-slate-600 space-y-1">
                      <p className="font-semibold text-[#0B1220]">{autoReply.reply_subject}</p>
                      <p>
                        SMTP Auto-Reply:{' '}
                        <span className="font-semibold text-[#2563EB]">
                          {autoReply.email_status === 'sent'
                            ? 'Sent'
                            : 'Logged (Configure SMTP in .env to dispatch live)'}
                        </span>
                      </p>
                      <p>
                        WhatsApp API:{' '}
                        <span className="font-semibold text-emerald-700">
                          {autoReply.whatsapp_status === 'sent'
                            ? 'Sent'
                            : autoReply.whatsapp_status === 'skipped_no_phone'
                              ? 'Not sent (no phone provided)'
                              : 'Logged (Configure WhatsApp API in .env to dispatch live)'}
                        </span>
                      </p>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={closeQuoteModal}
                    className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                  >
                    Return to Website
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {apiError && (
                    <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{apiError}</span>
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
                        placeholder="Jane Mwangi"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {errors.full_name && (
                        <p className="mt-1 text-xs text-rose-600">{errors.full_name}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jane@organization.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+254 700 000 000"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                        Organization / Company
                      </label>
                      <input
                        type="text"
                        value={form.company_name}
                        onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                        placeholder="Acme Financial Group"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                      Service or Solution Category *
                    </label>
                    <select
                      value={form.service_category}
                      onChange={(e) => setForm({ ...form, service_category: e.target.value })}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                        Estimated Budget Range
                      </label>
                      <select
                        value={form.budget_range}
                        onChange={(e) => setForm({ ...form, budget_range: e.target.value })}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                        Target Timeline
                      </label>
                      <select
                        value={form.timeline}
                        onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      >
                        {TIMELINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]">
                      Project Scope & Objectives *
                    </label>
                    <textarea
                      rows={4}
                      value={form.project_details}
                      onChange={(e) => setForm({ ...form, project_details: e.target.value })}
                      placeholder="Outline your technical requirements, current systems, security needs, or desired deliverables..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                    {errors.project_details && (
                      <p className="mt-1 text-xs text-rose-600">{errors.project_details}</p>
                    )}
                  </div>

                  <div className="flex flex-col-reverse items-center justify-between gap-3 pt-2 sm:flex-row">
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <ShieldCheck className="h-4 w-4 text-[#06B6D4]" />
                      <span>NDA available upon request. 1-business-day SLA.</span>
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Proposal Request
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
