import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Minus, CheckCircle2, ArrowRight } from 'lucide-react';
import { HOME_DATA, CASE_STUDIES } from '../data/siteContent';
import { HERO_CONTENT } from '../data/aboutContent';
import { FloatingBadge } from '../components/FloatingBadge';
import { CapabilityCards } from '../components/CapabilityCards';
import { FinalCTA } from '../components/FinalCTA';
import { Link } from '../lib/router';

export function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Hero */}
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

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C3FA08]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4D4D4]">
                  {HOME_DATA.hero.eyebrow}
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.55rem,5.4vw,4.7rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white">
                <span className="block">{HOME_DATA.hero.line1}</span>
                <span className="block text-[#C3FA08]">{HOME_DATA.hero.highlight}</span>
                <span className="block">{HOME_DATA.hero.line3}</span>
              </h1>

              <p className="mt-7 max-w-[560px] text-base leading-relaxed text-[#A5A5A5] sm:text-lg">
                {HOME_DATA.hero.supporting}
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
                  <span className="font-display text-lg font-extrabold text-white">
                    {HOME_DATA.hero.stat}
                  </span>
                </div>
                <p className="text-[13px] leading-snug text-[#D4D4D4]">{HOME_DATA.hero.statNote}</p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col lg:items-end">
                <Link
                  to={HOME_DATA.hero.primaryCta.to}
                  className="group inline-flex w-full items-center justify-between gap-6 rounded-full bg-[#C3FA08] py-2 pl-6 pr-2 text-[15px] font-bold text-[#050505] shadow-[0_12px_32px_rgba(195,250,8,0.22)] transition-all hover:bg-[#d4ff3c] sm:w-auto"
                >
                  <span>{HOME_DATA.hero.primaryCta.label}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#050505]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
                <Link
                  to={HOME_DATA.hero.secondaryCta.to}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-[14px] font-medium text-white hover:border-[#C3FA08]/60 hover:text-[#C3FA08]"
                >
                  <span>{HOME_DATA.hero.secondaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping White Panel: Chaos to Clarity (Before / After) */}
      <section className="relative z-20 mx-auto -mt-24 max-w-[1360px] px-4 sm:-mt-28 sm:px-6 lg:px-8">
        <div className="relative rounded-[36px] bg-white px-5 pt-20 pb-10 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-10 sm:pt-24 sm:pb-12">
          <div
            className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56 md:-top-16 md:h-32 md:w-64"
            aria-hidden="true"
          />
          <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13 md:-top-14">
            <FloatingBadge />
          </div>

          <div className="mx-auto max-w-[720px] text-center">
            <span className="inline-block rounded-full bg-[#C3FA08] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#050505]">
              Chaos to Clarity
            </span>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
              Troubleshooting then vs. with SmartSeas.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {HOME_DATA.beforeAfter.map((item) => (
              <article
                key={item.topic}
                className="overflow-hidden rounded-[26px] border border-black/8 bg-[#F5F5F3]"
              >
                <div className="border-b border-black/8 px-6 py-4">
                  <h3 className="font-display text-lg font-extrabold">{item.topic}</h3>
                </div>
                <div className="grid sm:grid-cols-2">
                  <div className="bg-[#292929] p-5 text-white">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5A5A5]">
                      Before
                    </span>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#D8D8D8]">{item.before}</p>
                  </div>
                  <div className="bg-[#C3FA08] p-5 text-[#050505]">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#050505]/70">
                      With SmartSeas
                    </span>
                    <p className="mt-2 text-[13.5px] font-semibold leading-relaxed">{item.after}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Workflow */}
      <section className="bg-[#050505] py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[640px]">
              <span className="inline-block rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C3FA08]">
                How It Works
              </span>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
                From technical question to verified action.
              </h2>
            </div>
            <Link
              to="/why-smartseas"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C3FA08] hover:underline"
            >
              See why it beats generic AI <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_DATA.workflow.map((w, i) => (
              <motion.article
                key={w.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className={`rounded-[28px] p-7 ${
                  i === 2
                    ? 'bg-[#C3FA08] text-[#050505]'
                    : 'border border-white/10 bg-[#141414] text-white'
                }`}
              >
                <span
                  className={`font-mono text-xs font-bold ${
                    i === 2 ? 'text-[#050505]/70' : 'text-[#C3FA08]'
                  }`}
                >
                  {w.step}
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold">{w.title}</h3>
                <p
                  className={`mt-2.5 text-[14px] leading-relaxed ${
                    i === 2 ? 'text-[#050505]/80' : 'text-[#C4C4C4]'
                  }`}
                >
                  {w.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Bento */}
      <CapabilityCards />

      {/* Featured Case Studies */}
      <section className="bg-[#050505] py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-[36px] border border-white/8 bg-[#222222] px-5 py-12 sm:rounded-[48px] sm:px-10 sm:py-16">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
                  Published Incidents
                </span>
                <h2 className="mt-2 font-display text-[clamp(1.9rem,3.8vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                  Real vessel cases. Traceable records.
                </h2>
              </div>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#050505] hover:bg-[#C3FA08]"
              >
                View Full Case Studies <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {CASE_STUDIES.map((cs, idx) => (
                <article
                  key={cs.id}
                  className={`flex flex-col justify-between rounded-[28px] p-7 sm:p-9 ${
                    idx === 0 ? 'bg-white text-[#050505]' : 'bg-[#C3FA08] text-[#050505]'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#050505] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#C3FA08]">
                        {cs.tag}
                      </span>
                      <span className="font-mono text-xs text-[#050505]/65">{cs.date}</span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-extrabold sm:text-[28px]">
                      {cs.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#050505]/80">
                      {cs.summary}
                    </p>
                  </div>

                  <div className="mt-8 flex items-end justify-between border-t border-black/12 pt-5">
                    <div>
                      <p className="font-display text-3xl font-extrabold tracking-[-0.03em]">
                        {cs.headlineMetric}
                      </p>
                      <p className="text-xs text-[#050505]/70">{cs.headlineLabel}</p>
                    </div>
                    <Link
                      to="/case-studies"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#050505] text-[#C3FA08]"
                      aria-label={`Read ${cs.title}`}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Role-Based Value + FAQ */}
      <section className="bg-[#050505] py-20 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold tracking-[-0.03em] text-white">
            Built for every role on the fleet.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_DATA.roles.map((r) => (
              <article key={r.role} className="rounded-[26px] border border-white/10 bg-[#141414] p-6">
                <h3 className="font-display text-lg font-extrabold text-[#C3FA08]">{r.role}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-[#A5A5A5]">{r.pain}</p>
                <div className="mt-4 flex items-start gap-2 border-t border-white/10 pt-4 text-[13px] text-white">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C3FA08]" />
                  <span>{r.outcome}</span>
                </div>
              </article>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="mt-20 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C3FA08]">
                FAQ
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-white">
                Common fleet buyer questions.
              </h2>
            </div>
            <div className="space-y-3 lg:col-span-8">
              {HOME_DATA.faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-white/12 bg-[#141414]"
                  >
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
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-sm leading-relaxed text-[#C4C4C4]">{faq.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
