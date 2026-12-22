import { CheckCircle2, XCircle, Shield } from 'lucide-react';
import { WHY_DATA } from '../data/siteContent';
import { PageHero } from '../components/PageHero';
import { FloatingBadge } from '../components/FloatingBadge';
import { PrincipleCards } from '../components/PrincipleCards';
import { FinalCTA } from '../components/FinalCTA';

export function WhySmartSeasPage() {
  return (
    <>
      <PageHero
        eyebrow={WHY_DATA.hero.eyebrow}
        line1={WHY_DATA.hero.line1}
        highlight={WHY_DATA.hero.highlight}
        line3={WHY_DATA.hero.line3}
        supporting={WHY_DATA.hero.supporting}
        primaryCta={{ label: 'Schedule a Demo', to: '/request-a-demo' }}
        secondaryCta={{ label: 'Read Case Studies', to: '/case-studies' }}
        bgImage="/assets/generated/hero-vessel.jpg"
      />

      {/* Overlapping White Panel: SmartSeas vs Generic AI */}
      <section className="relative z-20 mx-auto -mt-20 max-w-[1360px] px-4 sm:-mt-24 sm:px-6 lg:px-8">
        <div className="relative rounded-[36px] bg-white px-5 pt-20 pb-10 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-10 sm:pt-24 sm:pb-12">
          <div
            className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56"
            aria-hidden="true"
          />
          <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13">
            <FloatingBadge />
          </div>

          <div className="max-w-[680px]">
            <span className="inline-block rounded-full bg-[#C3FA08] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
              Purpose-Built Comparison
            </span>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
              Maritime context vs. generic chat answers.
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {WHY_DATA.comparison.map((row) => (
              <div
                key={row.dimension}
                className="grid overflow-hidden rounded-[24px] border border-black/10 lg:grid-cols-12"
              >
                <div className="flex items-center bg-[#F5F5F3] p-5 font-display text-base font-extrabold lg:col-span-3">
                  {row.dimension}
                </div>
                <div className="flex items-start gap-3 bg-[#292929] p-5 text-[13.5px] leading-relaxed text-[#CCCCCC] lg:col-span-4">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A5A5A5]" />
                  <div>
                    <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-[#A5A5A5]">
                      Generic AI
                    </span>
                    {row.generic}
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-[#C3FA08] p-5 text-[13.5px] font-semibold leading-relaxed text-[#050505] lg:col-span-5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#050505]" />
                  <div>
                    <span className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#050505]/70">
                      SmartSeas AI
                    </span>
                    {row.smartseas}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Retrieval & Verification Flow */}
      <section className="bg-[#050505] py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[700px]">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
              Retrieval Architecture
            </span>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              Source-grounded intelligence with engineers in command.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
              Summarized from published SmartSeas Why Us documentation. Final production model names, vendor permissions, and tenant isolation architecture should be confirmed during technical review.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_DATA.pipeline.map((p) => (
              <article
                key={p.step}
                className="rounded-[26px] border border-white/10 bg-[#141414] p-7"
              >
                <span className="font-mono text-xs font-bold text-[#C3FA08]">STEP {p.step}</span>
                <h3 className="mt-2.5 font-display text-xl font-extrabold text-white">{p.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#C4C4C4]">{p.detail}</p>
              </article>
            ))}
          </div>

          {/* Security & Scale Cards */}
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {WHY_DATA.trustCards.map((card) => (
              <article
                key={card.title}
                className="rounded-[28px] border border-[#C3FA08]/25 bg-[#12160D] p-7"
              >
                <div className="flex items-center gap-2 text-[#C3FA08]">
                  <Shield className="h-4 w-4" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                    {card.label}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-white">
                  {card.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#C4C4C4]">{card.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 font-mono text-[11px] text-[#7A7A7A]">
            *Avoid treating “zero-hallucination target” or framework alignment statements as blanket guarantees; engineers always verify cited OEM sources.
          </p>
        </div>
      </section>

      <PrincipleCards />
      <FinalCTA />
    </>
  );
}
