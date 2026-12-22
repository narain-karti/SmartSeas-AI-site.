import { Plug, Ship, Cpu, ShieldCheck } from 'lucide-react';
import { SOLUTIONS_DATA } from '../data/siteContent';
import { PageHero } from '../components/PageHero';
import { FloatingBadge } from '../components/FloatingBadge';
import { FinalCTA } from '../components/FinalCTA';

export function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow={SOLUTIONS_DATA.hero.eyebrow}
        line1={SOLUTIONS_DATA.hero.line1}
        highlight={SOLUTIONS_DATA.hero.highlight}
        line3={SOLUTIONS_DATA.hero.line3}
        supporting={SOLUTIONS_DATA.hero.supporting}
        primaryCta={{ label: 'Schedule a Demo', to: '/request-a-demo' }}
        secondaryCta={{ label: 'View Pricing Tiers', to: '/pricing' }}
        bgImage="/assets/generated/engine-room.jpg"
      />

      {/* Overlapping White Panel: 8 Core Features */}
      <section className="relative z-20 mx-auto -mt-20 max-w-[1360px] px-4 sm:-mt-24 sm:px-6 lg:px-8">
        <div className="relative rounded-[36px] bg-white px-5 pt-20 pb-10 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-10 sm:pt-24 sm:pb-12">
          <div
            className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56"
            aria-hidden="true"
          />
          <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13">
            <FloatingBadge />
          </div>

          <div className="max-w-[700px]">
            <span className="inline-block rounded-full bg-[#C3FA08] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
              Core Product Modules
            </span>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
              Everything technical teams need to investigate faster.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTIONS_DATA.features.map((feat, idx) => (
              <article
                key={feat.id}
                className={`flex flex-col justify-between rounded-[26px] p-6 ${
                  idx === 0
                    ? 'bg-[#C3FA08] text-[#050505]'
                    : idx === 3 || idx === 6
                      ? 'bg-[#292929] text-white'
                      : 'border border-black/10 bg-[#F5F5F3] text-[#050505]'
                }`}
              >
                <div>
                  <span
                    className={`font-mono text-xs font-bold ${
                      idx === 3 || idx === 6 ? 'text-[#C3FA08]' : 'text-[#050505]/55'
                    }`}
                  >
                    {feat.index}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-extrabold leading-snug">
                    {feat.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[13.5px] leading-relaxed ${
                      idx === 3 || idx === 6 ? 'text-[#D0D0D0]' : 'text-[#4B4B4B]'
                    }`}
                  >
                    {feat.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {feat.tags.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                        idx === 0
                          ? 'bg-[#050505] text-white'
                          : idx === 3 || idx === 6
                            ? 'bg-white/10 text-white'
                            : 'bg-white text-[#050505]'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Vessels, Systems & Integrations */}
      <section className="bg-[#050505] py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[30px] border border-white/10 bg-[#141414] p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C3FA08] text-[#050505]">
                  <Ship className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  Vessel Types Covered*
                </h2>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {SOLUTIONS_DATA.vesselTypes.map((v) => (
                  <span
                    key={v}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white"
                  >
                    {v}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs text-[#8E8E8E]">
                *Based on published SmartSeas FAQ and homepage scope; confirm specific vessel classes during onboarding.
              </p>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-[#141414] p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C3FA08] text-[#050505]">
                  <Cpu className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  Supported Shipboard Systems
                </h2>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {SOLUTIONS_DATA.equipmentGroups.map((eq) => (
                  <span
                    key={eq}
                    className="rounded-full border border-[#C3FA08]/30 bg-[#C3FA08]/8 px-4 py-2 text-sm font-medium text-[#E5F89B]"
                  >
                    {eq}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Integration Ecosystem */}
          <div className="mt-10 rounded-[34px] border border-white/10 bg-[#1E1E1E] p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
                  <Plug className="h-3.5 w-3.5" /> Integration Ecosystem
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
                  Connects with the tools your fleet already uses.
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#D4D4D4]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#C3FA08]" /> Confirm live vs. custom connectors
              </span>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SOLUTIONS_DATA.integrations.map((intg) => (
                <div
                  key={intg.name}
                  className="rounded-2xl border border-white/10 bg-[#121212] p-5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C3FA08]">
                    {intg.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-white">{intg.name}</h3>
                  <p className="mt-1 text-xs text-[#A5A5A5]">{intg.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
