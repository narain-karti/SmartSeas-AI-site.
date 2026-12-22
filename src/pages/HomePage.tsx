import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, CheckCircle2, Plus, Minus } from 'lucide-react';
import { HOME_DATA, CASE_STUDIES, BLOG_ARTICLES } from '../data/siteContent';
import { HERO_CONTENT } from '../data/aboutContent';
import { FloatingBadge } from '../components/FloatingBadge';
import { KnowledgeNetwork } from '../components/KnowledgeNetwork';
import { InteractiveDemo } from '../components/InteractiveDemo';
import { CapabilityCards } from '../components/CapabilityCards';
import { FinalCTA } from '../components/FinalCTA';
import { Link } from '../lib/router';

export function HomePage() {
  const [selectedRole, setSelectedRole] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const role = HOME_DATA.roles[selectedRole];

  return (
    <>
      {/* 01 — Cinematic Maritime Hero */}
      <section className="relative overflow-hidden bg-[#050505] pt-28 pb-36 sm:pt-36 sm:pb-44 lg:pt-40 lg:pb-52">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/assets/generated/hero-vessel.jpg"
            alt=""
            className="h-full w-full object-cover object-[74%_62%] opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/62 to-[#050505]/25" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-transparent to-[#050505]" />
        </div>

        {/* Slow animated sonar sweep */}
        <motion.svg
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          viewBox="0 0 500 500"
          className="pointer-events-none absolute -right-24 top-10 h-[520px] w-[520px] opacity-[0.14]"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="250" cy="250" r="220" stroke="#C3FA08" strokeWidth="1" strokeDasharray="5 12" />
          <circle cx="250" cy="250" r="145" stroke="#FFFFFF" strokeWidth="0.75" />
          <line x1="250" y1="250" x2="430" y2="110" stroke="#C3FA08" strokeWidth="1.5" />
        </motion.svg>

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C3FA08]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4D4D4]">
                  Maritime AI &amp; Fleet Intelligence
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.55rem,5.4vw,4.7rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white">
                <span className="block">The intelligence</span>
                <span className="block text-[#C3FA08]">behind every</span>
                <span className="block">smarter voyage.</span>
              </h1>

              <p className="mt-7 max-w-[560px] text-base leading-relaxed text-[#A5A5A5] sm:text-lg">
                Connecting vessel knowledge, maritime expertise, and artificial intelligence to help shipping teams make better-informed technical decisions.
              </p>
            </div>

            <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:items-end lg:pb-3">
              <div className="w-full max-w-[300px] lg:text-right">
                <div className="mb-3 flex items-center gap-3 lg:justify-end">
                  <div className="flex -space-x-2.5">
                    {HERO_CONTENT.socialProof.avatars.map((a) => (
                      <img
                        key={a.src}
                        src={a.src}
                        alt={a.alt}
                        className="h-10 w-10 rounded-full border-2 border-[#050505] bg-[#15324F] object-cover object-top"
                      />
                    ))}
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#050505] bg-[#C3FA08] font-mono text-[10px] font-bold text-[#050505]">
                      AI
                    </span>
                  </div>
                  <span className="font-display text-lg font-extrabold text-white">70+ ships</span>
                </div>
                <p className="text-[13px] leading-snug text-[#D4D4D4]">
                  Published fleet reach supporting over 10,000 users across maritime technical workflows.*
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col lg:items-end">
                <Link
                  to="/request-a-demo"
                  className="group inline-flex w-full items-center justify-between gap-6 rounded-full bg-[#C3FA08] py-2 pl-6 pr-2 text-[15px] font-bold text-[#050505] shadow-[0_12px_32px_rgba(195,250,8,0.22)] transition-all hover:bg-[#d4ff3c] sm:w-auto"
                >
                  <span>Book a Demo</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#050505]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
                <Link
                  to="/features"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-[14px] font-medium text-white hover:border-[#C3FA08]/60 hover:text-[#C3FA08]"
                >
                  <span>Explore SmartSeas</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Overlapping White Solution Panel */}
      <section className="relative z-20 mx-auto -mt-24 max-w-[1360px] px-4 sm:-mt-28 sm:px-6 lg:px-8">
        <div className="relative rounded-[36px] bg-white px-5 pt-20 pb-10 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-10 sm:pt-24 sm:pb-12">
          <div
            className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56 md:-top-16 md:h-32 md:w-64"
            aria-hidden="true"
          />
          <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13 md:-top-14">
            <FloatingBadge />
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src="/assets/generated/bridge-engineer.jpg"
                alt="Maritime engineer examining ship console telemetry"
                className="aspect-[4/3] w-full rounded-[28px] object-cover"
              />
            </div>
            <div className="lg:col-span-6 lg:pl-4">
              <span className="inline-block rounded-full bg-[#C3FA08] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
                The SmartSeas Solution
              </span>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
                From scattered vessel data to connected fleet intelligence.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4B4B4B]">
                Every ship generates manuals, defect records, alarms, emails, and repair logs. SmartSeas unifies that scattered operational memory so crews and shore superintendents retrieve relevant answers fast.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#292929] p-5 text-white">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C3FA08]">Before</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#D8D8D8]">
                    Critical fixes trapped across folders, emails, and handovers.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#C3FA08] p-5 text-[#050505]">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#050505]/70">With SmartSeas</p>
                  <p className="mt-1.5 text-sm font-bold leading-relaxed">
                    Source-backed, vessel-specific context at sea and ashore.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Interactive Knowledge Fragmentation Network */}
      <section className="bg-[#050505] py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-[740px] text-center">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
              The Problem
            </span>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
              Your fleet has the information. SmartSeas helps connect it.
            </h2>
          </div>
          <div className="mt-10">
            <KnowledgeNetwork />
          </div>
        </div>
      </section>

      {/* 04 — Interactive Product Demonstration */}
      <section className="bg-[#050505] pb-20 sm:pb-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
                Interactive Walkthrough
              </span>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3.8vw,3rem)] font-extrabold leading-[1.08] text-white">
                Step through a vessel troubleshooting flow.
              </h2>
            </div>
            <Link to="/features" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C3FA08] hover:underline">
              Explore all 10 capabilities <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <InteractiveDemo />
        </div>
      </section>

      {/* 05 — Asymmetric Bento Capabilities */}
      <CapabilityCards />

      {/* 06 — Role Selector */}
      <section className="bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="rounded-[34px] border border-white/10 bg-[#141414] p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
                  Solutions by Role
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
                  Built for the people running real ships.
                </h2>
              </div>
              <Link to="/solutions" className="text-sm font-bold text-[#C3FA08] hover:underline">
                View all role solutions →
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {HOME_DATA.roles.map((r, i) => (
                <button
                  key={r.role}
                  type="button"
                  onClick={() => setSelectedRole(i)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    selectedRole === i
                      ? 'bg-[#C3FA08] text-[#050505]'
                      : 'border border-white/12 bg-white/[0.04] text-[#CCCCCC] hover:text-white'
                  }`}
                >
                  {r.role}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={role.role}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="mt-6 grid gap-5 md:grid-cols-2"
              >
                <div className="rounded-2xl bg-[#222222] p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5A5A5]">Operational Challenge</p>
                  <p className="mt-2 text-base font-medium leading-relaxed text-white">{role.pain}</p>
                </div>
                <div className="rounded-2xl bg-[#C3FA08] p-6 text-[#050505]">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#050505]/70">SmartSeas Value</p>
                  <div className="mt-2 flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                    <p className="text-base font-bold leading-relaxed">{role.outcome}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 07 — Featured Case Studies */}
      <section className="bg-[#050505] py-12 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-[36px] border border-white/8 bg-[#222222] px-5 py-12 sm:rounded-[48px] sm:px-10 sm:py-16">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
                  Published Incidents
                </span>
                <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold text-white">
                  Real vessel cases. Traceable records.
                </h2>
              </div>
              <Link to="/case-studies" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#050505] hover:bg-[#C3FA08]">
                Case Studies Index <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {CASE_STUDIES.map((cs, idx) => (
                <Link
                  key={cs.id}
                  to={
                    cs.id === 'hand-steering'
                      ? '/case-studies-hand-steering-seizure-avoidance'
                      : '/case-studies-resolving-engine-rpm-fluctuations'
                  }
                  className={`group flex flex-col justify-between rounded-[28px] p-7 transition-transform hover:-translate-y-1 sm:p-9 ${
                    idx === 0 ? 'bg-white text-[#050505]' : 'bg-[#C3FA08] text-[#050505]'
                  }`}
                >
                  <div>
                    <span className="rounded-full bg-[#050505] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#C3FA08]">
                      {cs.tag}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-extrabold sm:text-[28px]">
                      {cs.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#050505]/80">{cs.summary}</p>
                  </div>
                  <div className="mt-7 flex items-end justify-between border-t border-black/12 pt-5">
                    <div>
                      <p className="font-display text-3xl font-extrabold">{cs.headlineMetric}</p>
                      <p className="text-xs text-[#050505]/70">{cs.headlineLabel}</p>
                    </div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#050505] text-[#C3FA08] transition-transform group-hover:scale-105">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 08 — Recent Insights + FAQ */}
      <section className="bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
                Insights
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
                Latest from SmartSeas Editorial.
              </h2>
            </div>
            <Link to="/blog" className="text-sm font-bold text-[#C3FA08] hover:underline">
              All Articles →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {BLOG_ARTICLES.slice(0, 3).map((a) => (
              <a
                key={a.url}
                href={a.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group rounded-[24px] border border-white/10 bg-[#141414] p-6 transition-colors hover:border-[#C3FA08]/45"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#C3FA08]">
                  {a.category} · {a.date}
                </span>
                <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-white group-hover:text-[#C3FA08]">
                  {a.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A5A5A5]">{a.excerpt}</p>
              </a>
            ))}
          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C3FA08]">FAQ</span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-white">Common fleet questions.</h2>
            </div>
            <div className="space-y-3 lg:col-span-8">
              {HOME_DATA.faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.q} className="overflow-hidden rounded-2xl border border-white/12 bg-[#141414]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-bold text-white"
                      aria-expanded={open}
                    >
                      <span>{faq.q}</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/8 text-[#C3FA08]">
                        {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    {open && <p className="px-6 pb-5 text-sm leading-relaxed text-[#C4C4C4]">{faq.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
