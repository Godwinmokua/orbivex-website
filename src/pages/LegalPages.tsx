import { usePageMeta } from '../lib/seo';
import PageBanner from '../components/PageBanner';
import { ORBIVEX_CONTACT } from '../lib/contactConfig';

export function PrivacyPolicy() {
  usePageMeta({
    title: 'Privacy Policy',
    description: 'Privacy Policy and data protection commitments of ORBIVEX TECHNOLOGIES.',
    path: '/privacy-policy',
  });

  return (
    <div>
      <PageBanner
        eyebrow="Legal & Data Protection"
        title="Privacy Policy"
        subtitle="How ORBIVEX TECHNOLOGIES collects, safeguards, and processes personal and corporate inquiry information."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-[#64748B]">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Effective Date: January 1, 2026
          </p>
          <h2 className="font-display text-2xl font-bold text-[#0B1220]">
            1. Information We Collect
          </h2>
          <p>
            When you submit a contact inquiry, request a project proposal, subscribe to our technology briefings, or apply for a position through our Careers portal, ORBIVEX TECHNOLOGIES collects the details you voluntarily provide—including your name, business email address, phone number, organization name, inquiry details, and uploaded CV documents.
          </p>
          <h2 className="font-display text-2xl font-bold text-[#0B1220]">
            2. How We Use Information
          </h2>
          <p>
            We use collected information strictly to respond to project and service inquiries, prepare technical proposals, evaluate employment applications, and deliver opted-in technology newsletters. We do not sell, rent, or trade personal data to third-party brokers.
          </p>
          <h2 className="font-display text-2xl font-bold text-[#0B1220]">
            3. Data Security & Retention
          </h2>
          <p>
            ORBIVEX TECHNOLOGIES applies industry-standard encryption in transit and at rest, role-based access controls, and strict confidentiality safeguards to protect client and applicant data. You may request access, correction, or deletion of your personal data at any time by contacting{' '}
            <a href={`mailto:${ORBIVEX_CONTACT.email}`} className="font-semibold text-[#2563EB]">
              {ORBIVEX_CONTACT.email}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}

export function TermsAndConditions() {
  usePageMeta({
    title: 'Terms and Conditions',
    description: 'Terms and Conditions governing use of the ORBIVEX TECHNOLOGIES corporate website.',
    path: '/terms',
  });

  return (
    <div>
      <PageBanner
        eyebrow="Legal Terms"
        title="Terms and Conditions"
        subtitle="Terms governing access to the ORBIVEX TECHNOLOGIES website, technical content, and inquiry services."
        breadcrumbs={[{ label: 'Terms and Conditions' }]}
      />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm leading-relaxed text-[#64748B]">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Last Updated: January 1, 2026
          </p>
          <h2 className="font-display text-2xl font-bold text-[#0B1220]">
            1. Scope of Website Information
          </h2>
          <p>
            All content published on this website—including service descriptions, solution architectures, insights articles, and clearly labeled sample case studies—is provided for corporate informational purposes. Formal project deliverables, SLAs, and commercial pricing are governed exclusively by executed Master Services Agreements (MSA) or Statements of Work (SOW).
          </p>
          <h2 className="font-display text-2xl font-bold text-[#0B1220]">
            2. Intellectual Property
          </h2>
          <p>
            The ORBIVEX TECHNOLOGIES name, logos, brand assets, architectural diagrams, and published articles are the intellectual property of ORBIVEX TECHNOLOGIES and may not be reproduced or redistributed without prior written consent.
          </p>
          <h2 className="font-display text-2xl font-bold text-[#0B1220]">
            3. Contact & Legal Notices
          </h2>
          <p>
            Questions regarding these terms may be directed to{' '}
            <a href={`mailto:${ORBIVEX_CONTACT.email}`} className="font-semibold text-[#2563EB]">
              {ORBIVEX_CONTACT.email}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
