import { motion } from 'framer-motion';
import { STORY_PANEL } from '../data/aboutContent';
import { FloatingBadge } from './FloatingBadge';

const PILL_STYLES: Record<'black' | 'charcoal' | 'white', string> = {
  black: 'bg-[#050505] text-white border border-white/10',
  charcoal: 'bg-[#292929] text-white border border-white/15',
  white: 'bg-white text-[#050505] border border-[#050505]/10 shadow-sm',
};

export function CompanyStoryPanel() {
  return (
    <section
      id="story"
      className="relative z-20 mx-auto -mt-24 max-w-[1360px] px-4 sm:-mt-28 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[36px] bg-white px-5 pt-20 pb-8 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-8 sm:pt-24 sm:pb-10 lg:px-12 lg:pt-28 lg:pb-12"
      >
        {/* Top White Arch Dome echoing the reference overlapping notch */}
        <div
          className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56 md:-top-16 md:h-32 md:w-64"
          aria-hidden="true"
        />
        <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13 md:-top-14">
          <FloatingBadge />
        </div>

        {/* Top Row: Asymmetric Image + Who We Are Story */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded-[26px] bg-[#141414] sm:rounded-[32px]">
              <img
                src={STORY_PANEL.image}
                alt={STORY_PANEL.imageAlt}
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 sm:p-5">
                <span className="inline-flex max-w-full items-center gap-2 rounded-2xl bg-black/68 px-3.5 py-1.5 font-mono text-[10px] uppercase leading-snug tracking-[0.1em] text-white backdrop-blur-md sm:rounded-full">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C3FA08]" />
                  <span>{STORY_PANEL.imageCaption}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <span className="inline-block rounded-full bg-[#C3FA08] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#050505]">
              {STORY_PANEL.eyebrow}
            </span>

            <h2 className="mt-5 max-w-[520px] font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#050505]">
              {STORY_PANEL.heading}
            </h2>

            <p className="mt-5 max-w-[520px] text-[15px] leading-[1.7] text-[#4B4B4B] sm:text-base">
              {STORY_PANEL.body}
            </p>
          </div>
        </div>

        {/* Bottom Row: Card A (Charcoal Challenge) & Card B (Neon Lime Approach with tumbled pills) */}
        <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-12 lg:gap-6">
          {/* Card A — Dark Charcoal */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex min-h-[290px] flex-col justify-between rounded-[28px] bg-[#292929] p-7 text-white sm:min-h-[320px] sm:rounded-[34px] sm:p-9 lg:col-span-5"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5A5A5]">
                {STORY_PANEL.challenge.label}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-[26px]">
                {STORY_PANEL.challenge.title}
              </h3>
            </div>

            <div className="mt-10 border-t border-white/12 pt-6">
              <p className="font-display text-lg font-bold text-[#C3FA08]">
                {STORY_PANEL.challenge.subtitle}
              </p>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#CCCCCC]">
                {STORY_PANEL.challenge.body}
              </p>
            </div>
          </motion.article>

          {/* Card B — Neon Lime with rotated tumbled pills */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#C3FA08] p-7 text-[#050505] sm:rounded-[34px] sm:p-9 lg:col-span-7"
          >
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#050505]/70">
                {STORY_PANEL.approach.label}
              </span>
              <h3 className="mt-2.5 font-display text-2xl font-extrabold leading-tight tracking-[-0.025em] sm:text-[30px]">
                {STORY_PANEL.approach.title}
              </h3>
            </div>

            {/* Desktop tumbled cluster reproducing reference */}
            <div className="relative mt-8 hidden h-[175px] w-full sm:block">
              {STORY_PANEL.approach.pills.map((pill, idx) => (
                <motion.span
                  key={pill.label}
                  initial={{ opacity: 0, scale: 0.85, rotate: pill.rotate * 1.4 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: pill.rotate }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.07, rotate: 0, zIndex: 20 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1 + idx * 0.06,
                    type: 'spring',
                    stiffness: 260,
                    damping: 20,
                  }}
                  className={`absolute cursor-default select-none whitespace-nowrap rounded-full px-5 py-2.5 text-[13px] font-bold shadow-md transition-shadow hover:shadow-xl ${PILL_STYLES[pill.bg]} ${pill.offsetClass}`}
                >
                  {pill.label}
                </motion.span>
              ))}
            </div>

            {/* Mobile clean responsive wrapped cluster (never overflows viewport) */}
            <div className="mt-7 flex flex-wrap gap-2.5 sm:hidden">
              {STORY_PANEL.approach.pills.map((pill, idx) => (
                <span
                  key={pill.label}
                  style={{ transform: `rotate(${idx % 2 === 0 ? -2.5 : 2.5}deg)` }}
                  className={`rounded-full px-4 py-2 text-[12px] font-bold shadow-sm ${PILL_STYLES[pill.bg]}`}
                >
                  {pill.label}
                </span>
              ))}
            </div>
          </motion.article>
        </div>
      </motion.div>
    </section>
  );
}
