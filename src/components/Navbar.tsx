import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_NAV } from '../data/siteContent';
import { Link, useRoute } from '../lib/router';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPath = useRoute();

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

  const isActive = (to: string, matchPaths?: string[]) => {
    if (matchPaths) return matchPaths.includes(currentPath);
    return currentPath === to;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#050505]/90 py-3 backdrop-blur-xl'
            : 'bg-gradient-to-b from-[#050505]/95 via-[#050505]/50 to-transparent py-4 md:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Logo */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 focus-visible:rounded-full"
            aria-label="SmartSeas AI Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/15 transition-colors group-hover:ring-[#C3FA08]/60">
              <img
                src="/assets/official/smartseas-mark-tight.png"
                alt=""
                className="h-4.5 w-auto object-contain"
              />
            </span>
            <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-white">
              SmartSeas <span className="text-[#C3FA08]">AI</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-1 rounded-full bg-[#111111]/72 p-1 ring-1 ring-white/10 backdrop-blur-md lg:flex"
            aria-label="Primary Navigation"
          >
            {SITE_NAV.map((link) => {
              const active = isActive(link.to, link.matchPaths);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                    active
                      ? 'bg-white/14 text-white'
                      : 'text-[#A5A5A5] hover:bg-white/6 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center lg:flex">
            <Link
              to="/request-a-demo"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-5 py-2 text-[13px] font-semibold text-white transition-all duration-200 hover:border-[#C3FA08] hover:bg-[#C3FA08] hover:text-[#050505]"
            >
              <span>Schedule a Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#C3FA08]/60 hover:text-[#C3FA08] lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-[#050505]/96 backdrop-blur-2xl lg:hidden"
          >
            <motion.nav
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col justify-between px-6 pt-24 pb-10"
              aria-label="Mobile Navigation"
            >
              <div className="flex flex-col gap-2">
                {SITE_NAV.map((link) => {
                  const active = isActive(link.to, link.matchPaths);
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between rounded-2xl border px-5 py-4 font-display text-2xl font-bold transition-colors ${
                        active
                          ? 'border-[#C3FA08]/40 bg-[#C3FA08]/10 text-[#C3FA08]'
                          : 'border-white/10 bg-white/[0.03] text-white hover:border-white/25'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-5 w-5 opacity-60" />
                    </Link>
                  );
                })}
              </div>

              <div className="space-y-4">
                <Link
                  to="/request-a-demo"
                  onClick={() => setMenuOpen(false)}
                  className="group flex w-full items-center justify-between rounded-full bg-[#C3FA08] py-2 pl-6 pr-2 text-base font-bold text-[#050505]"
                >
                  <span>Schedule a Demo</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#050505] text-[#C3FA08]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
                <p className="text-center text-xs text-[#A5A5A5]">
                  contact@smartseas.ai · Singapore &amp; Chennai
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
