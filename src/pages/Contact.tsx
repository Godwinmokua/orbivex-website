import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Linkedin,
  Github,
  Globe,
  Info,
} from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import { ORBIVEX_CONTACT, getWhatsAppLink } from '../lib/contactConfig';
import PageBanner from '../components/PageBanner';

const SERVICES_LIST = [
  'Software Development',
  'IT Infrastructure & Networking',
  'Cybersecurity',
  'Cloud Computing & DevOps',
  'AI & Automation',
  'IT Consultancy',
  'Enterprise Software Solutions',
  'Managed IT & Support',
  'General Partnership Inquiry',
];

export default function Contact() {
  usePageMeta({
    title: 'Contact Us',
    description:
      "Let's Build Something Extraordinary Together. Reach ORBIVEX TECHNOLOGIES for software engineering, IT infrastructure, cybersecurity, cloud, and AI consultations.",
    path: '/contact',
  });

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    company_name: '',
    service_of_interest: 'Software Development',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [autoReply, setAutoReply] = useState<{
    reference_id: string;
    email_status: string;
    whatsapp_status: string;
    reply_subject: string;
    reply_preview: string;
  } | null>(null);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.full_name.trim()) next.full_name = 'Full name is required.';
    if (!form.email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.service_of_interest.trim()) {
      next.service_of_interest = 'Please select a service of interest.';
    }
    if (form.message.trim().length < 15) {
      next.message = 'Please share a brief overview of your inquiry (minimum 15 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError('');
    setSuccessMsg('');
    setAutoReply(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send your inquiry.');
      setSuccessMsg(data.message);
      setAutoReply(data.auto_response || null);
      setForm({
        full_name: '',
        email: '',
        phone: '',
        company_name: '',
        service_of_interest: 'Software Development',
        message: '',
      });
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageBanner
        eyebrow="Contact ORBIVEX TECHNOLOGIES"
        title="Let's Build Something Extraordinary Together."
        subtitle="Whether you are planning a custom software platform, securing enterprise infrastructure, migrating to the cloud, or seeking strategic IT guidance, our team is ready to engage."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="bg-[#F5F8FC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                <h2 className="font-display text-2xl font-bold text-[#0B1220]">
                  Send Us a Message
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Complete the form below and an ORBIVEX technology advisor will respond within one business day.
                </p>

                {successMsg && (
                  <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 text-sm text-emerald-900 space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      <div>
                        <p className="font-semibold">
                          Inquiry Logged & Automated Response Triggered
                          {autoReply?.reference_id ? ` (${autoReply.reference_id})` : ''}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm text-emerald-800">{successMsg}</p>
                      </div>
                    </div>

                    {autoReply && (
                      <div className="rounded-xl border border-emerald-200/80 bg-white p-4 text-xs text-slate-700 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/10 px-2.5 py-1 font-semibold text-[#2563EB]">
                            <Mail className="h-3.5 w-3.5" />
                            SMTP Auto-Reply:{' '}
                            {autoReply.email_status === 'sent'
                              ? 'Sent'
                              : 'Logged (Pending SMTP Credentials)'}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 font-semibold text-emerald-800">
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp API:{' '}
                            {autoReply.whatsapp_status === 'sent'
                              ? 'Sent'
                              : autoReply.whatsapp_status === 'skipped_no_phone'
                                ? 'Add phone for WhatsApp reply'
                                : 'Logged (Pending WhatsApp Token)'}
                          </span>
                        </div>
                        <div className="border-t border-slate-100 pt-2.5">
                          <p className="font-semibold text-[#0B1220]">{autoReply.reply_subject}</p>
                          <p className="mt-1 whitespace-pre-line text-[11px] leading-relaxed text-[#64748B]">
                            {autoReply.reply_preview}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {apiError && (
                  <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <span>{apiError}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.full_name}
                        onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                        placeholder="Samuel Kamau"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {errors.full_name && (
                        <p className="mt-1 text-xs text-rose-600">{errors.full_name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="samuel@company.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+254 700 000 000"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                      <p className="mt-1 text-[11px] text-[#64748B]">
                        Include country code to receive automated WhatsApp confirmation.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]"
                      >
                        Company / Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={form.company_name}
                        onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                        placeholder="Horizon Capital Ltd"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]"
                    >
                      Service of Interest *
                    </label>
                    <select
                      id="contact-service"
                      value={form.service_of_interest}
                      onChange={(e) => setForm({ ...form, service_of_interest: e.target.value })}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    >
                      {SERVICES_LIST.map((srv) => (
                        <option key={srv} value={srv}>
                          {srv}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#0B1220]"
                    >
                      Message & Project Details *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your project goals, timelines, current infrastructure, or questions..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        Send Inquiry <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Right: Corporate Contact Details & WhatsApp */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#0B1220] p-7 text-white shadow-xl sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                  Direct Channels
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold">
                  Connect With ORBIVEX
                </h3>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#101D35] text-[#22D3EE]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">Business Email</p>
                      <a
                        href={`mailto:${ORBIVEX_CONTACT.email}`}
                        className="font-semibold text-white hover:text-[#22D3EE]"
                      >
                        {ORBIVEX_CONTACT.email}
                      </a>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Solutions Desk: {ORBIVEX_CONTACT.salesEmail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#101D35] text-[#22D3EE]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">Phone Line</p>
                      <a
                        href={ORBIVEX_CONTACT.phoneHref}
                        className="font-semibold text-white hover:text-[#22D3EE]"
                      >
                        {ORBIVEX_CONTACT.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#101D35] text-[#22D3EE]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">Headquarters</p>
                      <p className="font-semibold text-white">{ORBIVEX_CONTACT.addressLine1}</p>
                      <p className="text-xs text-slate-300">{ORBIVEX_CONTACT.addressLine2}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#101D35] text-[#22D3EE]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">Operating Hours</p>
                      <p className="text-xs leading-relaxed text-slate-200">
                        {ORBIVEX_CONTACT.businessHours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Direct CTA */}
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp Business
                </a>

                {/* Social Media */}
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs text-slate-400">Follow ORBIVEX</span>
                  <div className="flex items-center gap-2.5">
                    <a
                      href={ORBIVEX_CONTACT.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="rounded-lg bg-white/8 p-2 text-slate-200 hover:bg-[#2563EB] hover:text-white transition-colors"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                    <a
                      href={ORBIVEX_CONTACT.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="rounded-lg bg-white/8 p-2 text-slate-200 hover:bg-[#2563EB] hover:text-white transition-colors"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    <a
                      href={ORBIVEX_CONTACT.socials.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X / Web"
                      className="rounded-lg bg-white/8 p-2 text-slate-200 hover:bg-[#2563EB] hover:text-white transition-colors"
                    >
                      <Globe className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Editable Placeholder Notice */}
              <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-4 text-xs text-[#64748B]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                <span>{ORBIVEX_CONTACT.isPlaceholderNotice}</span>
              </div>
            </div>
          </div>

          {/* Google Maps Integration */}
          <div className="mt-14 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-6 py-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#0B1220]">
                  ORBIVEX TECHNOLOGIES Office Location
                </h3>
                <p className="text-xs text-[#64748B]">
                  {ORBIVEX_CONTACT.addressLine1}, {ORBIVEX_CONTACT.addressLine2}
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Westlands,Nairobi,Kenya"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
            <iframe
              title="ORBIVEX TECHNOLOGIES Nairobi Location Map"
              src={ORBIVEX_CONTACT.mapEmbedUrl}
              className="h-[340px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
