import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { Link, useRoute } from '../lib/router';

interface DropdownChild {
  label: string;
  desc: string;
  to: string;
}

interface NavGroup {
  label: string;
  to?: string;
  matchPaths?: string[];
  children?: DropdownChild[];
}

const NAV_GROUPS: NavGroup[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Platform',
    matchPaths: ['/features', '/integrations'],
    children: [
      { label: 'Platform Overview', desc: '10 core maritime AI modules', to: '/features' },
      { label: 'Integrations', desc: 'Connected ecosystem & ERP/PMS map', to: '/integrations' },
      { label: 'AI Troubleshooting', desc: 'Ship-specific guided diagnostics', to: '/features#explorer' },
      { label: 'Predictive Intelligence', desc: 'Early defect pattern detection', to: '/features#explorer' },
    ],
  },
  { label: 'Why Us', to: '/smartseas-ai-why-us', matchPaths: ['/smartseas-ai-why-us', '/why-smartseas'] },
  {
    label: 'Solutions',
    matchPaths: ['/solutions'],
    children: [
      { label: 'Chief Engineers', desc: 'At-sea manual & defect retrieval', to: '/solutions#chief-engineers' },
      { label: 'Technical Superintendents', desc: 'Cross-vessel defect context', to: '/solutions#superintendents' },
      { label: 'Fleet Managers', desc: 'Fleet trends & reliability insights', to: '/solutions#fleet-managers' },
      { label: 'Compliance & IT', desc: 'Audit evidence & connectors', to: '/solutions#compliance' },
    ],
  },
  {
    label: 'Resources',
    matchPaths: ['/blog', '/case-studies', '/support', '/webinars/cutting-vessel-downtime-with-ai', '/case-studies-hand-steering-seizure-avoidance', '/case-studies-resolving-engine-rpm-fluctuations'],
    children: [
      { label: 'Case Studies', desc: 'Documented vessel incidents', to: '/case-studies' },
      { label: 'Blog & Insights', desc: 'Maritime AI & engineering journal', to: '/blog' },
      { label: 'Webinar', desc: 'Cutting Vessel Downtime with AI', to: '/webinars/cutting-vessel-downtime-with-ai' },
      { label: 'App Support', desc: 'Onboarding & offline sync help', to: '/support' },
    ],
  },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const currentPath = useRoute();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    setOpenDropdown(null);
    setMenuOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    const onOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onOutside);
    };
  }, []);

  const isActive = (group: NavGroup) => {
    if (group.matchPaths) return group.matchPaths.includes(currentPath);
    return group.to === currentPath;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#050505]/92 py-3 backdrop-blur-xl'
            : 'bg-gradient-to-b from-[#050505]/95 via-[#050505]/55 to-transparent py-4 md:py-5'
        }`}
      >
        <div
          ref={navRef}
          className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-10"
        >
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2.5 focus-visible:rounded-full" aria-label="SmartSeas AI Home">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/15 transition-colors group-hover:ring-[#C3FA08]/60">
              <img src="/assets/official/smartseas-mark-tight.png" alt="" className="h-4.5 w-auto object-contain" />
            </span>
            <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-white whitespace-nowrap">
              SmartSeas <span className="text-[#C3FA08]">AI</span>
            </span>
          </Link>

          {/* Desktop Navigation with Dropdowns */}
          <nav
            className="hidden items-center gap-0.5 rounded-full bg-[#111111]/75 p-1 ring-1 ring-white/10 backdrop-blur-md xl:flex"
            aria-label="Primary Navigation"
          >
            {NAV_GROUPS.map((group) => {
              const active = isActive(group);
              if (group.children) {
                const isOpen = openDropdown === group.label;
                return (
                  <div
                    key={group.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(group.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                      aria-expanded={isOpen}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                        active || isOpen
                          ? 'bg-white/14 text-white'
                          : 'text-[#A5A5A5] hover:bg-white/6 hover:text-white'
                      }`}
                    >
                      <span>{group.label}</span>
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180 text-[#C3FA08]' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-0 top-full pt-2.5"
                        >
                          <div className="w-72 rounded-2xl border border-white/12 bg-[#111111]/96 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl">
                            {group.children.map((child) => (
                              <Link
                                key={child.label}
                                to={child.to}
                                onClick={() => setOpenDropdown(null)}
                                className="group block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-white/8"
                              >
                                <span className="block text-[13px] font-bold text-white group-hover:text-[#C3FA08]">
                                  {child.label}
                                </span>
                                <span className="mt-0.5 block text-[11.5px] text-[#9E9E9E]">
                                  {child.desc}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={group.label}
                  to={group.to!}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                    active ? 'bg-white/14 text-white' : 'text-[#A5A5A5] hover:bg-white/6 hover:text-white'
                  }`}
                >
                  {group.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center xl:flex">
            <Link
              to="/request-a-demo"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-5 py-2 text-[13px] font-semibold text-white transition-all hover:border-[#C3FA08] hover:bg-[#C3FA08] hover:text-[#050505]"
            >
              <span>Book a Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile / Tablet Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#C3FA08]/60 hover:text-[#C3FA08] xl:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#050505]/98 backdrop-blur-2xl xl:hidden"
          >
            <nav className="flex min-h-full flex-col justify-between px-6 pt-24 pb-10" aria-label="Mobile Navigation">
              <div className="space-y-2">
                {NAV_GROUPS.map((group) => {
                  if (group.children) {
                    const expanded = mobileAccordion === group.label;
                    return (
                      <div key={group.label} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                        <button
                          type="button"
                          onClick={() => setMobileAccordion(expanded ? null : group.label)}
                          className="flex w-full items-center justify-between px-5 py-3.5 font-display text-xl font-bold text-white"
                          aria-expanded={expanded}
                        >
                          <span>{group.label}</span>
                          <ChevronDown className={`h-5 w-5 text-[#C3FA08] transition-transform ${expanded ? 'rotate-180' : ''}`} />
                        </button>
                        {expanded && (
                          <div className="space-y-1 border-t border-white/10 px-3 py-2.5">
                            {group.children.map((child) => (
                              <Link
                                key={child.label}
                                to={child.to}
                                onClick={() => setMenuOpen(false)}
                                className="block rounded-xl px-3 py-2 text-sm text-[#D4D4D4] hover:bg-white/6 hover:text-[#C3FA08]"
                              >
                                <span className="font-semibold text-white">{child.label}</span>
                                <span className="block text-xs text-[#8E8E8E]">{child.desc}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={group.label}
                      to={group.to!}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between rounded-2xl border px-5 py-3.5 font-display text-xl font-bold ${
                        isActive(group)
                          ? 'border-[#C3FA08]/40 bg-[#C3FA08]/10 text-[#C3FA08]'
                          : 'border-white/10 bg-white/[0.03] text-white'
                      }`}
                    >
                      <span>{group.label}</span>
                      <ArrowUpRight className="h-5 w-5 opacity-60" />
                    </Link>
                  );
                })}
              </div>

              <div className="mt-8">
                <Link
                  to="/request-a-demo"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-between rounded-full bg-[#C3FA08] py-2 pl-6 pr-2 text-base font-bold text-[#050505]"
                >
                  <span>Book a Demo</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#050505] text-[#C3FA08]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
