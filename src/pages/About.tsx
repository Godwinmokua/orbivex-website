import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  ShieldCheck,
  Lightbulb,
  Users,
  Award,
  Compass,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Linkedin,
} from 'lucide-react';
import { usePageMeta } from '../lib/seo';
import PageBanner from '../components/PageBanner';
import { SectionHeading, LoadingGrid, ErrorNotice } from '../components/UIStates';
import { useQuoteModal } from '../contexts/QuoteContext';
import type { TeamMember } from '../types';

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: 'Integrity & Security',
    desc: 'We protect client systems, intellectual property, and operational data with zero-compromise security discipline and ethical governance.',
  },
  {
    icon: Lightbulb,
    title: 'Purposeful Innovation',
    desc: 'We adopt emerging technologies—from cloud-native orchestration to AI—only where they create durable, measurable business value.',
  },
  {
    icon: Award,
    title: 'Engineering Excellence',
    desc: 'Clean architecture, rigorous peer review, automated testing, and thorough documentation define every project we deliver.',
  },
  {
    icon: Users,
    title: 'Client-First Partnership',
    desc: 'We act as an embedded extension of your leadership team, aligning every sprint and milestone with commercial and institutional goals.',
  },
  {
    icon: Compass,
    title: 'Accountability & Clarity',
    desc: 'No black-box delivery. We communicate risks early, honor SLAs, and stand behind every line of code and network link we deploy.',
  },
  {
    icon: Cpu,
    title: 'Continuous Evolution',
    desc: 'Technology never stands still; our teams continuously certify, benchmark, and refine best practices across modern platforms.',
  },
];

const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Discovery & Systems Audit',
    desc: 'We map business objectives, legacy constraints, compliance requirements, and security baselines before writing a single line of code or topology diagram.',
  },
  {
    step: '02',
    title: 'Blueprint & Architecture',
    desc: 'Solution architects produce resilient software designs, network topologies, cloud cost models, and zero-trust threat plans reviewed jointly with stakeholders.',
  },
  {
    step: '03',
    title: 'Iterative Engineering & QA',
    desc: 'Cross-functional pods build in transparent sprints with CI/CD pipelines, automated security checks, and staging environments for continuous validation.',
  },
  {
    step: '04',
    title: 'Deployment, Enablement & Care',
    desc: 'Zero-downtime rollouts, comprehensive team training, runbooks, and optional 24/7 managed monitoring keep your platform resilient long after launch.',
  },
];

export default function About() {
  usePageMeta({
    title: 'About Us',
    description:
      'Learn about ORBIVEX TECHNOLOGIES — our story, mission, vision, core values, approach to technology, leadership team, and commitment to innovation.',
    path: '/about',
  });

  const { openQuoteModal } = useQuoteModal();
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTeam = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/team');
      if (!res.ok) throw new Error('Unable to load leadership profiles.');
      const data = await res.json();
      setTeam(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch team.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  return (
    <div>
      <PageBanner
        eyebrow="About ORBIVEX TECHNOLOGIES"
        title="Engineering Digital Resilience for Forward-Thinking Organizations"
        subtitle="Founded on the belief that world-class software, dependable infrastructure, and resilient cybersecurity should work in unison, ORBIVEX TECHNOLOGIES partners with institutions and enterprises to turn technology into lasting advantage."
        breadcrumbs={[{ label: 'About Us' }]}
        actions={
          <>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Explore Our Services <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Connect With Leadership
            </Link>
          </>
        }
      />

      {/* Company Overview & Our Story */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="Our Story"
                title="Built to Unite Software Craftsmanship with Enterprise Infrastructure"
              />
              <p className="text-base leading-relaxed text-[#64748B]">
                Many growing enterprises face a painful divide: software vendors deliver applications without understanding underlying networks or security compliance, while infrastructure contractors manage servers without aligning to modern DevOps and digital products.
              </p>
              <p className="text-base leading-relaxed text-[#64748B]">
                <strong className="text-[#0B1220]">ORBIVEX TECHNOLOGIES</strong> was established to close that gap. Guided by our brand ethos — <span className="font-semibold text-[#2563EB]">INNOVATE. DEVELOP. ELEVATE.</span> — we brought together software architects, network engineers, cybersecurity specialists, cloud consultants, and AI builders under one cohesive roof.
              </p>
              <p className="text-base leading-relaxed text-[#64748B]">
                Today, we serve financial institutions, healthcare providers, educational campuses, telecom operators, manufacturers, public agencies, and ambitious SMEs—helping them modernize legacy systems, fortify cyber defenses, automate workflows, and launch reliable digital platforms.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-xl shadow-[#0B1220]/8">
                <img
                  src="/images/about-team.jpg"
                  alt="ORBIVEX engineering and technology strategy collaboration"
                  className="h-[400px] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/80 to-transparent p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                    Company Philosophy
                  </p>
                  <p className="mt-1.5 font-display text-lg font-semibold">
                    “Reliability is the foundation of innovation. We engineer systems that perform today and adapt effortlessly to tomorrow.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#0B1220] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-white/12 bg-[#101D35] p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#22D3EE]">
                <Target className="h-6 w-6" />
              </div>
              <span className="mt-6 block text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                Our Mission
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Empowering Organizations Through Dependable Digital Engineering
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                To deliver innovative software engineering, resilient IT infrastructure, proactive cybersecurity, cloud transformation, and intelligent automation that empower businesses and institutions to operate securely, efficiently, and competitively in an evolving digital economy.
              </p>
            </div>

            <div className="rounded-2xl border border-white/12 bg-[#101D35] p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#06B6D4]/20 text-[#22D3EE]">
                <Eye className="h-6 w-6" />
              </div>
              <span className="mt-6 block text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                Our Vision
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Setting the Benchmark for Enterprise Technology Partnership
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                To be recognized as Africa’s and the global market’s most trusted full-spectrum technology partner—renowned for engineering excellence, architectural rigor, human-centered digital platforms, and enduring client impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F5F8FC] py-20 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Core Values"
            title="The Standards That Govern Every Engagement"
            subtitle="Our culture is anchored in engineering discipline, transparency, and deep respect for the mission-critical systems our clients entrust to us."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B1220] text-[#22D3EE]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#0B1220]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach to Technology */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Methodology"
            title="A Disciplined Four-Stage Approach to Technology Delivery"
            subtitle="From initial discovery to 24/7 operational excellence, our methodology eliminates ambiguity and safeguards timelines and budgets."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((s) => (
              <div
                key={s.step}
                className="relative rounded-2xl border border-slate-200 bg-[#F5F8FC] p-6"
              >
                <span className="font-display text-4xl font-bold text-[#2563EB]/20">
                  {s.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0B1220]">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Team Profiles */}
      <section className="bg-[#F5F8FC] py-20 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership & Specialists"
            title="Meet the Leaders Guiding ORBIVEX"
            subtitle="Experienced technologists, architects, and delivery leaders united by a shared commitment to client success."
            align="center"
          />

          <div className="mt-12">
            {loading ? (
              <LoadingGrid count={4} cols={2} />
            ) : error ? (
              <ErrorNotice message={error} onRetry={fetchTeam} />
            ) : (
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
                {team.map((member) => (
                  <div
                    key={member.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-lg"
                  >
                    <div className="relative h-60 overflow-hidden bg-[#101D35]">
                      <img
                        src={member.avatar_url}
                        alt={member.name}
                        className="h-full w-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/70 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 rounded-md bg-[#0B1220]/80 px-2.5 py-1 text-[11px] font-semibold text-[#22D3EE]">
                        {member.department}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-lg font-bold text-[#0B1220]">
                              {member.name}
                            </h3>
                            <p className="text-xs font-semibold text-[#2563EB]">
                              {member.role}
                            </p>
                          </div>
                          {member.linkedin_url && (
                            <a
                              href={member.linkedin_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${member.name} LinkedIn`}
                              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:border-[#2563EB] hover:text-[#2563EB]"
                            >
                              <Linkedin className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                        <p className="mt-3 text-xs leading-relaxed text-[#64748B]">
                          {member.bio}
                        </p>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                        {(member.expertise || []).map((skill) => (
                          <span
                            key={skill}
                            className="rounded bg-[#F5F8FC] px-2 py-0.5 text-[10px] font-semibold text-[#0B1220]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Commitment to Innovation & Brand Identity */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="Commitment to Innovation"
                title="Investing in R&D, Automation & Emerging Standards"
              />
              <p className="text-sm leading-relaxed text-[#64748B] sm:text-base">
                Our internal innovation labs continuously evaluate cloud-native orchestration, zero-trust security frameworks, intelligent data pipelines, and applied AI workflows so our clients benefit from tested, production-ready advancements—not hype.
              </p>
              <ul className="space-y-3">
                {[
                  'Dedicated cloud & DevSecOps reference blueprints for faster compliant launches',
                  'Continuous cybersecurity threat intelligence and automated vulnerability scanning',
                  'Applied AI & workflow automation focused on tangible ROI and staff productivity',
                  'Mentorship and internship pipelines nurturing the next generation of engineers',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#0B1220]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                >
                  Partner With ORBIVEX <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-[#0B1220] hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  Explore Careers
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <img
                  src="/images/orbivex-logo-light.png"
                  alt="ORBIVEX TECHNOLOGIES Light Brand Mark"
                  className="h-36 w-auto object-contain logo-on-light"
                />
                <span className="mt-4 text-[11px] font-semibold uppercase tracking-widest text-[#64748B]">
                  Corporate Light Identity
                </span>
              </div>
              <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0B1220] p-8 shadow-lg">
                <img
                  src="/images/orbivex-logo-dark.png"
                  alt="ORBIVEX TECHNOLOGIES Dark Brand Mark"
                  className="h-36 w-auto object-contain logo-on-dark"
                />
                <span className="mt-4 text-[11px] font-semibold uppercase tracking-widest text-[#22D3EE]">
                  Corporate Dark Identity
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
