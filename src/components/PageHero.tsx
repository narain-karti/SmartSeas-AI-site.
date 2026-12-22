import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../lib/router';

interface PageHeroProps {
  eyebrow: string;
  line1: string;
  highlight: string;
  line3: string;
  supporting: string;
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
  bgImage?: string;
}

export function PageHero({
  eyebrow,
  line1,
  highlight,
  line3,
  supporting,
  primaryCta,
  secondaryCta,
  bgImage = '/assets/generated/final-cta-ocean.jpg',
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#050505] pt-28 pb-32 sm:pt-36 sm:pb-40 lg:pt-40 lg:pb-44">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img src={bgImage} alt="" className="h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/72 to-[#050505]/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/75 via-transparent to-[#050505]" />
      </div>

      <svg
        className="pointer-events-none absolute -right-24 top-14 h-[460px] w-[460px] opacity-[0.07]"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="185" stroke="#C3FA08" strokeWidth="1" />
        <circle cx="200" cy="200" r="130" stroke="#FFFFFF" strokeWidth="0.75" strokeDasharray="6 10" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C3FA08]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4D4D4]">
                {eyebrow}
              </span>
            </motion.div>

            <h1 className="font-display text-[clamp(2.45rem,5.2vw,4.55rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="block"
              >
                {line1}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.13 }}
                className="block text-[#C3FA08]"
              >
                {highlight}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.21 }}
                className="block"
              >
                {line3}
              </motion.span>
            </h1>

            <p className="mt-6 max-w-[580px] text-base leading-relaxed text-[#A5A5A5] sm:text-lg">
              {supporting}
            </p>
          </div>

          {(primaryCta || secondaryCta) && (
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end lg:pb-2">
              {primaryCta && (
                <Link
                  to={primaryCta.to}
                  className="group inline-flex w-full items-center justify-between gap-6 rounded-full bg-[#C3FA08] py-2 pl-6 pr-2 text-[15px] font-bold text-[#050505] shadow-[0_12px_32px_rgba(195,250,8,0.22)] transition-all hover:bg-[#d4ff3c] sm:w-auto"
                >
                  <span>{primaryCta.label}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#050505] transition-transform group-hover:scale-105">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
              )}
              {secondaryCta && (
                <Link
                  to={secondaryCta.to}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#C3FA08]/60 hover:text-[#C3FA08]"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
