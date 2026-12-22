import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { HERO_CONTENT } from '../data/aboutContent';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505] pt-28 pb-36 sm:pt-36 sm:pb-44 lg:pt-40 lg:pb-52"
    >
      {/* Parallax cinematic vessel backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <img
          src="/assets/generated/hero-vessel.jpg"
          alt=""
          className="h-full w-full object-cover object-[74%_62%] opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/62 to-[#050505]/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-transparent to-[#050505]" />
        <div className="hero-watermark absolute inset-0" />
      </motion.div>

      {/* Faint decorative compass ring texture echoing reference background depth */}
      <svg
        className="pointer-events-none absolute -right-24 top-16 h-[520px] w-[520px] opacity-[0.07] md:right-8"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="185" stroke="#C3FA08" strokeWidth="1" />
        <circle cx="200" cy="200" r="135" stroke="#FFFFFF" strokeWidth="0.75" strokeDasharray="6 10" />
        <circle cx="200" cy="200" r="85" stroke="#FFFFFF" strokeWidth="0.75" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left: Oversized Display Headline */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C3FA08]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4D4D4]">
                {HERO_CONTENT.eyebrow}
              </span>
            </motion.div>

            <h1 className="font-display text-[clamp(2.55rem,5.4vw,4.7rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white">
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {HERO_CONTENT.headlineLine1}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[#C3FA08]"
              >
                {HERO_CONTENT.headlineHighlight}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {HERO_CONTENT.headlineLine3}
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-[540px] text-base leading-relaxed text-[#A5A5A5] sm:text-lg"
            >
              {HERO_CONTENT.supporting}
            </motion.p>
          </div>

          {/* Right: Social Proof + Reference Lime Pill CTA Cluster */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-6 lg:col-span-4 lg:items-end lg:pb-3"
          >
            {/* Floating Social Proof Card */}
            <div className="w-full max-w-[300px] lg:text-right">
              <div className="mb-3 flex items-center gap-3 lg:justify-end">
                <div className="flex -space-x-2.5">
                  {HERO_CONTENT.socialProof.avatars.map((avatar) => (
                    <img
                      key={avatar.src}
                      src={avatar.src}
                      alt={avatar.alt}
                      className="h-10 w-10 rounded-full border-2 border-[#050505] bg-[#15324F] object-cover object-top"
                    />
                  ))}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#050505] bg-[#C3FA08] font-mono text-[10px] font-bold text-[#050505]">
                    AI
                  </span>
                </div>
                <span className="font-display text-lg font-extrabold tracking-[-0.02em] text-white">
                  {HERO_CONTENT.socialProof.stat}
                </span>
              </div>
              <p className="text-[13px] leading-snug text-[#D4D4D4]">
                {HERO_CONTENT.socialProof.note}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#7A7A7A]">
                {HERO_CONTENT.socialProof.disclaimer}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col lg:items-end">
              <a
                href={HERO_CONTENT.primaryCta.href}
                className="group inline-flex w-full items-center justify-between gap-6 rounded-full bg-[#C3FA08] py-2 pl-6 pr-2 text-[15px] font-bold text-[#050505] shadow-[0_12px_32px_rgba(195,250,8,0.22)] transition-all duration-200 hover:bg-[#d4ff3c] sm:w-auto"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#050505] transition-transform duration-200 group-hover:scale-105">
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>

              <a
                href={HERO_CONTENT.secondaryCta.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-[14px] font-medium text-white backdrop-blur-sm transition-colors hover:border-[#C3FA08]/60 hover:text-[#C3FA08]"
              >
                <span>{HERO_CONTENT.secondaryCta.label}</span>
                <ChevronDown className="h-4 w-4 -rotate-90 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
