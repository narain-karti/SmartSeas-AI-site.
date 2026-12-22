import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { PILLARS_SECTION } from '../data/aboutContent';

/**
 * Reproduces the signature rounded charcoal container with three tall cards
 * (white / lime highlighted with floating black top badge / white) from the reference.
 */
export function PrincipleCards() {
  return (
    <section className="bg-[#050505] py-16 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[36px] border border-white/8 bg-[#222222] px-5 py-12 sm:rounded-[48px] sm:px-10 sm:py-16 lg:px-12 lg:py-20">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-[740px] text-center"
          >
            <h2 className="font-display text-[clamp(1.9rem,4vw,3.1rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white">
              <span className="text-[#C3FA08]">{PILLARS_SECTION.headingStart}</span>{' '}
              {PILLARS_SECTION.headingRest}
            </h2>
            <p className="mx-auto mt-3.5 max-w-[520px] text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
              {PILLARS_SECTION.subheading}
            </p>
          </motion.div>

          {/* 3 Pillar Cards */}
          <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch lg:gap-7">
            {PILLARS_SECTION.pillars.map((pillar, idx) => {
              const isLime = pillar.theme === 'lime';

              return (
                <motion.article
                  key={pillar.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className={`relative flex flex-col justify-between rounded-[28px] p-7 transition-transform duration-300 hover:-translate-y-1.5 sm:rounded-[32px] sm:p-8 ${
                    isLime
                      ? 'bg-[#C3FA08] text-[#050505] shadow-[0_24px_60px_rgba(195,250,8,0.18)] lg:-my-2'
                      : 'bg-white text-[#050505] shadow-[0_20px_50px_rgba(0,0,0,0.28)]'
                  }`}
                >
                  {/* Floating small black label above the highlighted middle card */}
                  {pillar.featuredTag && (
                    <span className="absolute left-1/2 -top-3.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#050505] px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-md">
                      {pillar.featuredTag}
                    </span>
                  )}

                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[11px] font-bold uppercase tracking-[0.12em] ${
                          isLime ? 'text-[#050505]/70' : 'text-[#666666]'
                        }`}
                      >
                        {pillar.label}
                      </span>
                      <span
                        className={`font-mono text-xs font-bold ${
                          isLime ? 'text-[#050505]' : 'text-[#050505]/40'
                        }`}
                      >
                        {pillar.index}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[26px] font-extrabold leading-tight tracking-[-0.025em] text-[#050505]">
                      {pillar.title}
                    </h3>

                    <p
                      className={`mt-3 text-[14px] leading-relaxed ${
                        isLime ? 'text-[#050505]/80' : 'text-[#525252]'
                      }`}
                    >
                      {pillar.description}
                    </p>

                    <div
                      className={`my-6 h-px w-full ${
                        isLime ? 'bg-[#050505]/15' : 'bg-[#050505]/10'
                      }`}
                    />

                    <ul className="space-y-3">
                      {pillar.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-[13.5px] font-medium">
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              isLime
                                ? 'bg-[#050505] text-[#C3FA08]'
                                : 'bg-[#C3FA08] text-[#050505]'
                            }`}
                          >
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={pillar.ctaHref}
                    className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#050505] px-5 py-3.5 text-[13.5px] font-bold text-white transition-all duration-200 hover:bg-[#191919]"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C3FA08] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
