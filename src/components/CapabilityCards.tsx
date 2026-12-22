import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wrench, Radar, BookOpen, Radio, Plus, Minus } from 'lucide-react';
import { CAPABILITIES_SECTION, type CapabilityItem } from '../data/aboutContent';

const CAP_ICONS: Record<string, typeof Wrench> = {
  troubleshooting: Wrench,
  predictive: Radar,
  knowledge: BookOpen,
  collaboration: Radio,
};

const CARD_SURFACE: Record<CapabilityItem['accent'], string> = {
  lime: 'bg-[#C3FA08] text-[#050505] border border-[#C3FA08]',
  charcoal: 'bg-[#222222] text-white border border-white/10',
  white: 'bg-white text-[#050505] border border-white',
  dark: 'bg-[#121212] text-white border border-white/12',
};

export function CapabilityCards() {
  const [activeId, setActiveId] = useState<string>('troubleshooting');

  return (
    <section id="capabilities" className="bg-[#050505] py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[680px]">
            <span className="inline-block rounded-full border border-[#C3FA08]/35 bg-[#C3FA08]/10 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
              {CAPABILITIES_SECTION.eyebrow}
            </span>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
              {CAPABILITIES_SECTION.heading}
            </h2>
          </div>
          <p className="max-w-[380px] text-sm leading-relaxed text-[#A5A5A5] sm:text-[15px]">
            {CAPABILITIES_SECTION.subtitle}
          </p>
        </div>

        {/* Expressive Asymmetric Bento Arrangement */}
        <div className="mt-12 grid gap-5 md:grid-cols-12 md:gap-6">
          {CAPABILITIES_SECTION.items.map((item, idx) => {
            const Icon = CAP_ICONS[item.id] ?? Wrench;
            const isExpanded = activeId === item.id;
            const isLight = item.accent === 'lime' || item.accent === 'white';
            // Asymmetric spans: 7/5 on row 1, 5/7 on row 2
            const spanClass =
              idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                onClick={() => setActiveId(isExpanded ? '' : item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(isExpanded ? '' : item.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-expanded={isExpanded}
                className={`group relative flex min-h-[290px] cursor-pointer flex-col justify-between overflow-hidden rounded-[30px] p-7 transition-transform duration-300 hover:-translate-y-1 sm:rounded-[34px] sm:p-9 ${CARD_SURFACE[item.accent]} ${spanClass}`}
              >
                {/* Optional subtle background photo reveal on predictive card */}
                {item.image && (
                  <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                    <img
                      src={item.image}
                      alt=""
                      className="h-full w-full object-cover opacity-20 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-28"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/85 to-[#161616]/65" />
                  </div>
                )}

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                        item.accent === 'lime'
                          ? 'bg-[#050505] text-[#C3FA08]'
                          : item.accent === 'white'
                            ? 'bg-[#050505] text-[#C3FA08]'
                            : 'bg-[#C3FA08] text-[#050505]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span
                        className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${
                          isLight ? 'text-[#050505]/60' : 'text-[#A5A5A5]'
                        }`}
                      >
                        {item.index} · {item.eyebrow}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isLight
                        ? 'border-[#050505]/20 text-[#050505] group-hover:bg-[#050505] group-hover:text-white'
                        : 'border-white/20 text-white group-hover:border-[#C3FA08] group-hover:text-[#C3FA08]'
                    }`}
                  >
                    {isExpanded ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </div>

                <div className="relative z-10 mt-10">
                  <h3 className="font-display text-2xl font-extrabold leading-tight tracking-[-0.025em] sm:text-[28px]">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-3 max-w-[540px] text-[14px] leading-relaxed sm:text-[15px] ${
                      isLight ? 'text-[#050505]/75' : 'text-[#CCCCCC]'
                    }`}
                  >
                    {item.summary}
                  </p>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28 }}
                        className={`overflow-hidden pt-3 text-[13.5px] leading-relaxed ${
                          isLight ? 'text-[#050505]/85' : 'text-[#E5E5E5]'
                        }`}
                      >
                        {item.detail}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.06em] ${
                          item.accent === 'lime'
                            ? 'bg-[#050505] text-white'
                            : item.accent === 'white'
                              ? 'bg-[#F0F0EC] text-[#050505]'
                              : 'bg-white/10 text-white'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
