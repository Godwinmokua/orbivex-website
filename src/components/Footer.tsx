import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Linkedin,
  Github,
  Globe,
  MessageCircle,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { ORBIVEX_CONTACT, getWhatsAppLink } from '../lib/contactConfig';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ type: 'error', message: 'Please enter a valid work email address.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Subscription failed.');
      setStatus({ type: 'success', message: data.message });
      if (!data.alreadySubscribed) setEmail('');
    } catch (err) {
      setStatus({
        type: 'error',
        message: err instanceof Error ? err.message : 'Unable to subscribe right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#0B1220] text-slate-300 border-t border-white/10">
      {/* Newsletter & Briefing Bar */}
      <div className="border-b border-white/10 bg-[#101D35]/70">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                Technology Briefings
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Stay ahead on Cloud, AI & Cybersecurity
              </h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Receive monthly architectural guides, security advisories, and digital transformation insights from our engineering team.
              </p>
            </div>
            <div className="lg:col-span-6">
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row" noValidate>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your business email"
                  aria-label="Business email for newsletter"
                  className="flex-1 rounded-lg border border-white/15 bg-[#0B1220] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/25"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Subscribing...
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
              {status && (
                <div
                  className={`mt-2.5 flex items-center gap-2 text-xs font-medium ${
                    status.type === 'success' ? 'text-[#22D3EE]' : 'text-rose-400'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="ORBIVEX TECHNOLOGIES">
              <BrandLogo variant="dark" layout="horizontal" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              ORBIVEX TECHNOLOGIES is an innovative technology partner engineering resilient software platforms, enterprise IT infrastructure, cybersecurity defenses, cloud architectures, and AI-driven automation for forward-thinking organizations.
            </p>
            <div className="inline-flex items-center rounded-md border border-[#22D3EE]/20 bg-[#101D35] px-3 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#22D3EE]">
              {ORBIVEX_CONTACT.tagline}
            </div>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={ORBIVEX_CONTACT.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ORBIVEX on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={ORBIVEX_CONTACT.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ORBIVEX on GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={ORBIVEX_CONTACT.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ORBIVEX on X"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with ORBIVEX on WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Industries', to: '/industries' },
                { label: 'Projects', to: '/projects' },
                { label: 'Technologies', to: '/technologies' },
                { label: 'Insights', to: '/insights' },
                { label: 'Careers', to: '/careers' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors hover:text-[#22D3EE]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Software Development', to: '/services#software-development' },
                { label: 'IT Infrastructure & Networking', to: '/services#it-infrastructure-networking' },
                { label: 'Cybersecurity', to: '/services#cybersecurity' },
                { label: 'Cloud Computing & DevOps', to: '/services#cloud-computing-devops' },
                { label: 'AI & Automation', to: '/services#ai-automation' },
                { label: 'IT Consultancy', to: '/services#it-consultancy' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors hover:text-[#22D3EE]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Solutions
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Enterprise Software', to: '/solutions#enterprise-software-solutions' },
                { label: 'Business Automation', to: '/solutions#business-automation' },
                { label: 'Digital Platforms', to: '/solutions#digital-platforms' },
                { label: 'Network Management', to: '/solutions#network-management-solutions' },
                { label: 'Cloud Solutions', to: '/solutions#cloud-based-solutions' },
                { label: 'Data Management', to: '/solutions#data-management' },
                { label: 'Custom Technology', to: '/solutions#custom-technology-solutions' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors hover:text-[#22D3EE]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                <span>
                  {ORBIVEX_CONTACT.addressLine1}, {ORBIVEX_CONTACT.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                <a href={ORBIVEX_CONTACT.phoneHref} className="hover:text-white transition-colors">
                  {ORBIVEX_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                <a href={`mailto:${ORBIVEX_CONTACT.email}`} className="hover:text-white transition-colors">
                  {ORBIVEX_CONTACT.email}
                </a>
              </li>
            </ul>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Desk
            </a>
          </div>
        </div>
      </div>

      {/* Legal & Copyright Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 ORBIVEX TECHNOLOGIES. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#22D3EE] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#22D3EE] transition-colors">
              Terms and Conditions
            </Link>
            <Link to="/contact" className="hover:text-[#22D3EE] transition-colors">
              Security & Compliance
            </Link>
            <Link to="/admin" className="font-semibold text-slate-300 hover:text-[#22D3EE] transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
