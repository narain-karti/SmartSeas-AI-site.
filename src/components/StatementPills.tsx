import { motion } from 'framer-motion';
import { Anchor, Compass, Radio, ShieldCheck, CheckCircle2, FileText, Sparkles } from 'lucide-react';
import { PHILOSOPHY_SECTION } from '../data/aboutContent';

const ICONS = {
  anchor: Anchor,
  compass: Compass,
  radio: Radio,
  shield: ShieldCheck,
};

const TONE_CLASSES = {
  white: 'bg-white text-[#050505] border border-black/5',
  lime: 'bg-[#C3FA08] text-[#050505]',
  charcoal: 'bg-[#292929] text-white border border-white/10',
};

const ICON_BG_CLASSES = {
  white: 'bg-[#050505] text-[#C3FA08]',
  lime: 'bg-[#050505] text-white',
  charcoal: 'bg-[#C3FA08] text-[#050505]',
};

export function StatementPills() {
  return (
    <section className="relative overflow-hidden bg-[#050505] pt-24 pb-0 sm:pt-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Centered Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-[760px] text-center"
        >
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
            {PHILOSOPHY_SECTION.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-[540px] text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
            {PHILOSOPHY_SECTION.subtitle}
          </p>
        </motion.div>

        {/* Reference Composition: 3D sculptures flanking floating horizontal pill statements */}
        <div className="relative mt-14 grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Floating 3D Maritime Compass Sculpture */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 1.5, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:col-span-3 lg:flex lg:justify-start"
          >
            <div className="w-56 overflow-hidden rounded-[30px] border border-white/10 bg-[#111111] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)] xl:w-64">
              <img
                src="/assets/generated/sculpture-compass.jpg"
                alt="Abstract 3D neon lime maritime gimbal compass sculpture"
                className="aspect-square w-full rounded-[22px] object-cover"
              />
            </div>
          </motion.div>

          {/* Center Staggered Statement Bubbles */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {PHILOSOPHY_SECTION.bubbles.map((bubble, idx) => {
              const Icon = ICONS[bubble.icon];
              const alignClass =
                bubble.align === 'right'
                  ? 'md:self-end'
                  : bubble.align === 'left'
                    ? 'md:self-start'
                    : 'md:self-center';

              return (
                <motion.div
                  key={bubble.id}
                  initial={{ opacity: 0, y: 22, x: bubble.align === 'left' ? -18 : 18 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className={`flex max-w-[470px] items-center gap-4 rounded-[26px] px-5 py-4 shadow-[0_14px_38px_rgba(0,0,0,0.35)] sm:rounded-full sm:px-6 sm:py-4 ${TONE_CLASSES[bubble.tone]} ${alignClass}`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${ICON_BG_CLASSES[bubble.tone]}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p
                      className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                        bubble.tone === 'charcoal' ? 'text-[#C3FA08]' : 'text-[#050505]/60'
                      }`}
                    >
                      {bubble.sublabel}
                    </p>
                    <p className="mt-0.5 text-[14px] font-semibold leading-snug sm:text-[15px]">
                      {bubble.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Floating 3D Propeller Radar Cube Sculpture */}
          <motion.div
            animate={{ y: [0, 10, 0], rotate: [0, -1.5, 0] }}
            transition={{ duration: 8.2, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:col-span-3 lg:flex lg:justify-end"
          >
            <div className="w-56 overflow-hidden rounded-[30px] border border-white/10 bg-[#111111] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)] xl:w-64">
              <img
                src="/assets/generated/sculpture-propeller.jpg"
                alt="Abstract 3D neon lime marine propeller suspended inside radar cube"
                className="aspect-square w-full rounded-[22px] object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Mobile pair of 3D sculptures */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:hidden">
          <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#111111] p-2">
            <img
              src="/assets/generated/sculpture-compass.jpg"
              alt="Abstract 3D neon lime maritime gimbal compass sculpture"
              className="aspect-square w-full rounded-[16px] object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#111111] p-2">
            <img
              src="/assets/generated/sculpture-propeller.jpg"
              alt="Abstract 3D neon lime marine propeller suspended inside radar cube"
              className="aspect-square w-full rounded-[16px] object-cover"
            />
          </div>
        </div>

        {/* Centered Realistic Dark-Mode Product Device Composition */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-[760px]"
        >
          {/* Ambient glow behind device */}
          <div
            className="pointer-events-none absolute -top-8 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#C3FA08]/12 blur-[70px]"
            aria-hidden="true"
          />

          <div className="relative rounded-t-[34px] border-x border-t border-white/15 bg-gradient-to-b from-[#171717] to-[#0D0D0D] p-3 pb-0 shadow-[0_-20px_70px_rgba(0,0,0,0.65)] sm:rounded-t-[40px] sm:p-5 sm:pb-0">
            {/* Tablet / Console Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#C3FA08]" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5A5A5]">
                {PHILOSOPHY_SECTION.mockupTitle}
              </span>
              <span className="rounded-full bg-[#C3FA08]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#C3FA08]">
                Illustrative UI
              </span>
            </div>

            {/* Simulated Dark Maritime Troubleshooting Assistant Screen */}
            <div className="grid gap-4 p-4 pb-8 sm:grid-cols-12 sm:p-6 sm:pb-10">
              <div className="space-y-3 sm:col-span-7">
                <div className="rounded-2xl border border-white/10 bg-[#222222] p-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A5A5A5]">
                    Engineer Query
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    “{PHILOSOPHY_SECTION.mockupQuery}”
                  </p>
                </div>

                <div className="rounded-2xl border border-[#C3FA08]/35 bg-[#111907] p-4">
                  <div className="flex items-center gap-2 text-[#C3FA08]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                      SmartSeas Guidance
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#E5E5E5]">
                    {PHILOSOPHY_SECTION.mockupResponse}
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-[11px] text-[#C3FA08]/90">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{PHILOSOPHY_SECTION.mockupMeta}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:col-span-5">
                <div className="flex-1 rounded-2xl border border-white/10 bg-[#141414] p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A5A5A5]">
                      Signal Match
                    </span>
                    <FileText className="h-3.5 w-3.5 text-[#C3FA08]" />
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {['OEM Manual · Sec 4.2', 'Sister-Vessel Defect Log', 'Superintendent Note'].map(
                      (doc, i) => (
                        <div
                          key={doc}
                          className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-[11px] text-[#D4D4D4]"
                        >
                          <span>{doc}</span>
                          <span
                            className={`h-2 w-2 rounded-full ${
                              i === 0 ? 'bg-[#C3FA08]' : 'bg-white/30'
                            }`}
                          />
                        </div>
                      )
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-[#C3FA08] px-4 py-3 text-[#050505]">
                  <span className="text-xs font-bold">Share to Shore Team</span>
                  <span className="font-mono text-[10px] font-bold uppercase">Ready</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
