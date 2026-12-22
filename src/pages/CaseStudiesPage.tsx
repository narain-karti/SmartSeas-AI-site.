import { useState } from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteContent';
import { PageHero } from '../components/PageHero';
import { FloatingBadge } from '../components/FloatingBadge';
import { FinalCTA } from '../components/FinalCTA';

export function CaseStudiesPage() {
  const [selectedId, setSelectedId] = useState(CASE_STUDIES[0].id);
  const active = CASE_STUDIES.find((c) => c.id === selectedId) ?? CASE_STUDIES[0];

  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        line1="Real incidents."
        highlight="Source-backed"
        line3="fleet intelligence."
        supporting="Published examples showing how matching sister-vessel records helps engineering teams move from broad troubleshooting to targeted corrective action."
        primaryCta={{ label: 'Book a Fleet Demo', to: '/request-a-demo' }}
        secondaryCta={{ label: 'Explore Solutions', to: '/solutions' }}
        bgImage="/assets/generated/engine-room.jpg"
      />

      <section className="relative z-20 mx-auto -mt-20 max-w-[1360px] px-4 sm:-mt-24 sm:px-6 lg:px-8">
        <div className="relative rounded-[36px] bg-white px-5 pt-20 pb-10 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-10 sm:pt-24 sm:pb-12">
          <div
            className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56"
            aria-hidden="true"
          />
          <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13">
            <FloatingBadge />
          </div>

          {/* Case Selector Tabs */}
          <div className="flex flex-wrap gap-3">
            {CASE_STUDIES.map((cs) => {
              const isSelected = cs.id === active.id;
              return (
                <button
                  key={cs.id}
                  type="button"
                  onClick={() => setSelectedId(cs.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                    isSelected
                      ? 'bg-[#050505] text-[#C3FA08]'
                      : 'border border-black/15 bg-[#F5F5F3] text-[#050505] hover:bg-[#C3FA08]'
                  }`}
                >
                  {cs.title}
                </button>
              );
            })}
          </div>

          {/* Active Case Overview */}
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#C3FA08] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em]">
                  {active.tag}
                </span>
                <span className="font-mono text-xs text-[#666666]">
                  {active.date} · {active.vesselContext}
                </span>
              </div>

              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
                {active.title}
              </h2>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  { label: '01 · Observed', text: active.observed },
                  { label: '02 · Retrieved', text: active.retrieved },
                  { label: '03 · Action Taken', text: active.action },
                  { label: '04 · Outcome', text: active.outcome },
                ].map((block) => (
                  <div
                    key={block.label}
                    className="rounded-2xl border border-black/8 bg-[#F5F5F3] p-5"
                  >
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5E5E5E]">
                      {block.label}
                    </span>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#292929]">{block.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-[28px] bg-[#292929] p-7 text-white lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C3FA08]">
                  Published Headline Metric
                </p>
                <p className="mt-2 font-display text-5xl font-extrabold tracking-[-0.04em] text-[#C3FA08]">
                  {active.headlineMetric}
                </p>
                <p className="mt-1 text-sm text-[#CCCCCC]">{active.headlineLabel}</p>

                <div className="mt-7 border-t border-white/12 pt-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5A5A5]">
                    Preventive Actions Captured
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[13.5px]">
                    {active.prevention.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C3FA08]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Published Cost-Benefit Table */}
          <div className="mt-10 overflow-hidden rounded-[26px] border border-black/10">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#050505] px-6 py-4 text-white">
              <h3 className="font-display text-lg font-bold">
                Published Cost-Benefit Model (Per Incident)
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C3FA08]">
                Illustrative published assumptions*
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead className="bg-[#F5F5F3] font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E5E5E]">
                  <tr>
                    <th className="px-6 py-3.5">Cost Model Item</th>
                    <th className="px-6 py-3.5">Without SmartSeas</th>
                    <th className="px-6 py-3.5">With SmartSeas</th>
                    <th className="px-6 py-3.5 text-right">Claimed Saving</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8">
                  {active.costRows.map((row) => (
                    <tr key={row.item}>
                      <td className="px-6 py-3.5 font-medium">{row.item}</td>
                      <td className="px-6 py-3.5 text-[#525252]">{row.without}</td>
                      <td className="px-6 py-3.5 text-[#525252]">{row.withSs}</td>
                      <td className="px-6 py-3.5 text-right font-bold">{row.saving}</td>
                    </tr>
                  ))}
                  <tr className="bg-[#C3FA08] font-display text-base font-extrabold text-[#050505]">
                    <td className="px-6 py-4">TOTAL</td>
                    <td className="px-6 py-4">{active.totalWithout}</td>
                    <td className="px-6 py-4">{active.totalWith}</td>
                    <td className="px-6 py-4 text-right">{active.totalSaving}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 flex items-start gap-2 rounded-2xl bg-[#F5F5F3] p-4 text-xs leading-relaxed text-[#525252]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#050505]" />
            <span>*{active.annualizedNote}</span>
          </p>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
