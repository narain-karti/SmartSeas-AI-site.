import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FINAL_CTA } from '../data/aboutContent';
import { Link } from '../lib/router';

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#050505] py-24 sm:py-32">
      {/* Dark cinematic ocean backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/assets/generated/final-cta-ocean.jpg"
          alt=""
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/55 to-[#050505]" />
      </div>

      {/* Subtle animated concentric radar arcs */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <motion.svg
          animate={{ rotate: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
          viewBox="0 0 600 600"
          className="h-[520px] w-[520px] opacity-25 sm:h-[680px] sm:w-[680px]"
          fill="none"
        >
          <circle cx="300" cy="300" r="280" stroke="rgba(195,250,8,0.22)" strokeWidth="1" />
          <circle cx="300" cy="300" r="210" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="6 10" />
          <circle cx="300" cy="300" r="140" stroke="rgba(195,250,8,0.18)" strokeWidth="1" />
          <line x1="300" y1="20" x2="300" y2="580" stroke="rgba(255,255,255,0.06)" />
          <line x1="20" y1="300" x2="580" y2="300" stroke="rgba(255,255,255,0.06)" />
          <path
            d="M300 300 L500 100"
            stroke="#C3FA08"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
        </motion.svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[960px] px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <span className="inline-block rounded-full border border-[#C3FA08]/35 bg-[#C3FA08]/10 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
            {FINAL_CTA.eyebrow}
          </span>

          <h2 className="mt-6 font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-white">
            {FINAL_CTA.heading}
          </h2>

          <p className="mx-auto mt-6 max-w-[600px] text-base leading-relaxed text-[#C8C8C8] sm:text-lg">
            {FINAL_CTA.body}
          </p>

          {/* Large Lime CTA */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/request-a-demo"
              className="group inline-flex w-full items-center justify-between gap-6 rounded-full bg-[#C3FA08] py-2.5 pl-8 pr-2.5 text-base font-extrabold text-[#050505] shadow-[0_18px_48px_rgba(195,250,8,0.28)] transition-all duration-200 hover:bg-[#d4ff3c] sm:w-auto"
            >
              <span>{FINAL_CTA.ctaLabel}</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#050505] text-[#C3FA08] transition-transform duration-200 group-hover:scale-105">
                <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>

            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/10 sm:w-auto"
            >
              {FINAL_CTA.secondaryLabel}
            </Link>
          </div>

          {/* Transparent published figure notes */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 border-t border-white/10 pt-8">
            {FINAL_CTA.statsNote.map((item) => (
              <div key={item.label} className="text-center">
                <p className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#C3FA08]">
                  {item.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#A5A5A5]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[10px] text-[#737373]">
            *Figures currently published on smartseas.ai; recommended for client re-confirmation prior to campaign launch.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
