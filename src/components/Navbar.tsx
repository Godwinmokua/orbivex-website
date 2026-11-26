import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Code2,
  Network,
  ShieldCheck,
  Cloud,
  Cpu,
  Compass,
  Layers,
  Workflow,
  Globe,
  Database,
  Server,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from './BrandLogo';
import { useQuoteModal } from '../contexts/QuoteContext';

const SERVICE_MENU_LINKS = [
  {
    title: 'Software Development',
    desc: 'Custom web, mobile, enterprise apps & APIs',
    to: '/services#software-development',
    icon: Code2,
  },
  {
    title: 'IT Infrastructure & Networking',
    desc: 'Network architecture, servers & NOC monitoring',
    to: '/services#it-infrastructure-networking',
    icon: Network,
  },
  {
    title: 'Cybersecurity',
    desc: 'Audits, threat monitoring & risk management',
    to: '/services#cybersecurity',
    icon: ShieldCheck,
  },
  {
    title: 'Cloud Computing & DevOps',
    desc: 'Cloud migration, Kubernetes & CI/CD pipelines',
    to: '/services#cloud-computing-devops',
    icon: Cloud,
  },
  {
    title: 'AI & Automation',
    desc: 'AI apps, RPA & intelligent data pipelines',
    to: '/services#ai-automation',
    icon: Cpu,
  },
  {
    title: 'IT Consultancy',
    desc: 'Digital transformation & IT strategy',
    to: '/services#it-consultancy',
    icon: Compass,
  },
];

const SOLUTION_MENU_LINKS = [
  {
    title: 'Enterprise Software Solutions',
    desc: 'ERP, CRM & mission-critical core platforms',
    to: '/solutions#enterprise-software-solutions',
    icon: Layers,
  },
  {
    title: 'Business Automation',
    desc: 'End-to-end operational workflow engines',
    to: '/solutions#business-automation',
    icon: Workflow,
  },
  {
    title: 'Digital Platforms',
    desc: 'Customer portals, marketplaces & omni-channel',
    to: '/solutions#digital-platforms',
    icon: Globe,
  },
  {
    title: 'Network Management Solutions',
    desc: 'Multi-site visibility, SD-WAN & uptime SLA',
    to: '/solutions#network-management-solutions',
    icon: Server,
  },
  {
    title: 'Cloud-Based Solutions',
    desc: 'Hybrid & cloud-native elastic infrastructure',
    to: '/solutions#cloud-based-solutions',
    icon: Cloud,
  },
  {
    title: 'Data Management & Analytics',
    desc: 'Warehouses, governance & executive BI',
    to: '/solutions#data-management',
    icon: Database,
  },
  {
    title: 'Custom Technology Solutions',
    desc: 'Bespoke R&D and specialized system builds',
    to: '/solutions#custom-technology-solutions',
    icon: Sparkles,
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'solutions' | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<'services' | 'solutions' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { openQuoteModal } = useQuoteModal();
  const location = useLocation();
  const closeTimeout = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.hash]);

  const handleEnter = (menu: 'services' | 'solutions') => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setOpenDropdown(menu);
  };

  const handleLeave = () => {
    closeTimeout.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative px-2 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
      isActive
        ? 'text-[#22D3EE]'
        : 'text-slate-200 hover:text-white'
    }`;

  const isServicesActive = location.pathname.startsWith('/services');
  const isSolutionsActive = location.pathname.startsWith('/solutions');

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B1220]/95 backdrop-blur-md border-b border-white/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)]'
          : 'bg-[#0B1220] border-b border-white/8'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-[74px] items-center justify-between gap-3">
          {/* Logo */}
          <Link to="/" className="shrink-0 focus:outline-none" aria-label="ORBIVEX TECHNOLOGIES Home">
            <BrandLogo variant="dark" layout="horizontal" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary Navigation">
            <NavLink to="/" end className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Home
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-[#22D3EE]" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  About Us
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-[#22D3EE]" />
                  )}
                </>
              )}
            </NavLink>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleEnter('services')}
              onMouseLeave={handleLeave}
            >
              <Link
                to="/services"
                className={`relative inline-flex items-center gap-1 px-2 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isServicesActive || openDropdown === 'services'
                    ? 'text-[#22D3EE]'
                    : 'text-slate-200 hover:text-white'
                }`}
                aria-expanded={openDropdown === 'services'}
              >
                Services
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === 'services' ? 'rotate-180' : ''
                  }`}
                />
                {isServicesActive && (
                  <span className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-[#22D3EE]" />
                )}
              </Link>

              <AnimatePresence>
                {openDropdown === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 top-full mt-2 w-[600px] -translate-x-1/2 rounded-2xl border border-white/12 bg-[#101D35] p-5 shadow-2xl shadow-black/50"
                  >
                    <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                        Technology Services
                      </span>
                      <Link
                        to="/services"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white"
                      >
                        View all services <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {SERVICE_MENU_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.title}
                            to={item.to}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/6"
                          >
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#22D3EE] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                                {item.title}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-400 leading-snug">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleEnter('solutions')}
              onMouseLeave={handleLeave}
            >
              <Link
                to="/solutions"
                className={`relative inline-flex items-center gap-1 px-2 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isSolutionsActive || openDropdown === 'solutions'
                    ? 'text-[#22D3EE]'
                    : 'text-slate-200 hover:text-white'
                }`}
                aria-expanded={openDropdown === 'solutions'}
              >
                Solutions
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === 'solutions' ? 'rotate-180' : ''
                  }`}
                />
                {isSolutionsActive && (
                  <span className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-[#22D3EE]" />
                )}
              </Link>

              <AnimatePresence>
                {openDropdown === 'solutions' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 top-full mt-2 w-[640px] -translate-x-1/2 rounded-2xl border border-white/12 bg-[#101D35] p-5 shadow-2xl shadow-black/50"
                  >
                    <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                        Enterprise Solutions
                      </span>
                      <Link
                        to="/solutions"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white"
                      >
                        Explore all solutions <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {SOLUTION_MENU_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.title}
                            to={item.to}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/6"
                          >
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#06B6D4]/15 text-[#22D3EE] group-hover:bg-[#06B6D4] group-hover:text-[#0B1220] transition-colors">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                                {item.title}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-400 leading-snug">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/industries" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Industries
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-[#22D3EE]" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/projects" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Projects
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-[#22D3EE]" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/technologies" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Technologies
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-[#22D3EE]" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/insights" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Insights
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-[#22D3EE]" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/careers" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Careers
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-[#22D3EE]" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  Contact
                  {isActive && (
                    <span className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-[#22D3EE]" />
                  )}
                </>
              )}
            </NavLink>
          </nav>

          {/* CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-all hover:bg-[#1D4ED8] hover:shadow-[#2563EB]/40 active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex xl:hidden items-center justify-center rounded-lg border border-white/15 bg-white/5 p-2.5 text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="xl:hidden overflow-hidden border-t border-white/10 bg-[#0B1220]"
          >
            <div className="max-h-[calc(100vh-74px)] overflow-y-auto px-4 py-5 space-y-1">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#2563EB]/20 text-[#22D3EE]'
                        : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {/* Mobile Services Accordion */}
              <div>
                <div className="flex items-center justify-between rounded-lg hover:bg-white/5">
                  <NavLink
                    to="/services"
                    className={({ isActive }) =>
                      `flex-1 px-3.5 py-2.5 text-sm font-medium ${
                        isActive ? 'text-[#22D3EE]' : 'text-slate-200'
                      }`
                    }
                  >
                    Services
                  </NavLink>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((prev) => (prev === 'services' ? null : 'services'))
                    }
                    className="p-2.5 text-slate-300 hover:text-white"
                    aria-label="Toggle Services submenu"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileAccordion === 'services' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
                {mobileAccordion === 'services' && (
                  <div className="ml-4 mt-1 space-y-1 border-l border-white/10 pl-3 pb-2">
                    {SERVICE_MENU_LINKS.map((sub) => (
                      <Link
                        key={sub.title}
                        to={sub.to}
                        className="block rounded-md px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-[#22D3EE]"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Solutions Accordion */}
              <div>
                <div className="flex items-center justify-between rounded-lg hover:bg-white/5">
                  <NavLink
                    to="/solutions"
                    className={({ isActive }) =>
                      `flex-1 px-3.5 py-2.5 text-sm font-medium ${
                        isActive ? 'text-[#22D3EE]' : 'text-slate-200'
                      }`
                    }
                  >
                    Solutions
                  </NavLink>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((prev) => (prev === 'solutions' ? null : 'solutions'))
                    }
                    className="p-2.5 text-slate-300 hover:text-white"
                    aria-label="Toggle Solutions submenu"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileAccordion === 'solutions' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
                {mobileAccordion === 'solutions' && (
                  <div className="ml-4 mt-1 space-y-1 border-l border-white/10 pl-3 pb-2">
                    {SOLUTION_MENU_LINKS.map((sub) => (
                      <Link
                        key={sub.title}
                        to={sub.to}
                        className="block rounded-md px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-[#22D3EE]"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {[
                { label: 'Industries', to: '/industries' },
                { label: 'Projects', to: '/projects' },
                { label: 'Technologies', to: '/technologies' },
                { label: 'Insights', to: '/insights' },
                { label: 'Careers', to: '/careers' },
                { label: 'Contact', to: '/contact' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#2563EB]/20 text-[#22D3EE]'
                        : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openQuoteModal();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
