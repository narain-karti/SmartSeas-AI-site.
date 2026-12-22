import { ArrowLeft, CheckCircle2, AlertTriangle } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteContent';
import { PageHero } from '../components/PageHero';
import { FloatingBadge } from '../components/FloatingBadge';
import { FinalCTA } from '../components/FinalCTA';
import { Link } from '../lib/router';

interface CaseStudyDetailPageProps {
  caseId: 'hand-steering' | 'engine-rpm';
}

export function CaseStudyDetailPage({ caseId }: CaseStudyDetailPageProps) {
  const cs = CASE_STUDIES.find((c) => c.id === caseId) ?? CASE_STUDIES[0];

  return (
    <>
      <PageHero
        eyebrow={cs.tag}
        line1={caseId === 'hand-steering' ? 'Hand Steering' : 'Resolving Engine'}
        highlight={caseId === 'hand-steering' ? 'Seizure' : 'RPM'}
        line3={caseId === 'hand-steering' ? 'Avoidance.' : 'Fluctuations.'}
        supporting={`${cs.date} · ${cs.vesselContext}`}
        primaryCta={{ label: 'Book a Fleet Demo', to: '/request-a-demo' }}
        secondaryCta={{ label: 'All Case Studies', to: '/case-studies' }}
        bgImage="/assets/generated/engine-room.jpg"
      />

      <section className="relative z-20 mx-auto -mt-20 max-w-[1360px] px-4 sm:-mt-24 sm:px-6 lg:px-8">
        <div className="relative rounded-[36px] bg-white px-5 pt-20 pb-10 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-10 sm:pt-24 sm:pb-12">
          <div className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56" aria-hidden="true" />
          <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13">
            <FloatingBadge />
          </div>

          <Link to="/case-studies" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#525252] hover:text-[#050505]">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Case Studies
          </Link>

          {/* Technical Diagram / Illustrative RPM Chart */}
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {[
                { label: '01 · What Happened', body: cs.observed },
                { label: '02 · Sister-Vessel Discovery', body: cs.retrieved },
                { label: '03 · Corrective Action', body: cs.action },
                { label: '04 · Operational Result', body: cs.outcome },
              ].map((step) => (
                <div key={step.label} className="rounded-2xl border border-black/10 bg-[#F5F5F3] p-6">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5E5E5E]">
                    {step.label}
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#222222]">{step.body}</p>
                </div>
              ))}
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-[28px] bg-[#141414] p-7 text-white">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
                  {caseId === 'hand-steering' ? 'Steering Gear Schematic (Illustrative)' : 'RPM Band Visualization (Illustrative)'}
                </span>

                {caseId === 'hand-steering' ? (
                  <svg viewBox="0 0 360 190" className="mt-4 w-full" fill="none" aria-label="Illustrative steering gear shaft and sleeve bearing diagram">
                    <rect x="20" y="75" width="320" height="40" rx="10" fill="#252525" stroke="#444" />
                    <rect x="135" y="55" width="90" height="80" rx="12" fill="#18210A" stroke="#C3FA08" strokeWidth="2" />
                    <circle cx="180" cy="95" r="22" fill="#0B0B0B" stroke="#C3FA08" strokeWidth="2" />
                    <line x1="180" y1="20" x2="180" y2="55" stroke="#C3FA08" strokeDasharray="4 4" />
                    <text x="180" y="16" textAnchor="middle" fill="#C3FA08" fontSize="11" fontFamily="Space Mono">Dry Sleeve Bearing Check</text>
                    <text x="180" y="162" textAnchor="middle" fill="#A5A5A5" fontSize="10" fontFamily="Space Mono">Shaft cleaned · Bearing polished · Fasteners replaced</text>
                  </svg>
                ) : (
                  <svg viewBox="0 0 360 190" className="mt-4 w-full" fill="none" aria-label="Illustrative RPM fluctuation band from 15 to 40 RPM">
                    <line x1="30" y1="30" x2="30" y2="155" stroke="#444" />
                    <line x1="30" y1="155" x2="340" y2="155" stroke="#444" />
                    <text x="22" y="42" textAnchor="end" fill="#A5A5A5" fontSize="10">40</text>
                    <text x="22" y="135" textAnchor="end" fill="#A5A5A5" fontSize="10">15</text>
                    <path
                      d="M35 120 L65 55 L95 130 L125 48 L155 128 L185 60 L215 90 L245 85 L275 88 L335 88"
                      stroke="#C3FA08"
                      strokeWidth="2.5"
                      fill="none"
                    />
                    <line x1="215" y1="30" x2="215" y2="155" stroke="#FFFFFF" strokeDasharray="4 4" strokeOpacity="0.4" />
                    <text x="222" y="42" fill="#FFFFFF" fontSize="10" fontFamily="Space Mono">Pos 84 Valve Replaced</text>
                    <text x="185" y="176" textAnchor="middle" fill="#A5A5A5" fontSize="10" fontFamily="Space Mono">Illustrative RPM band (not raw telemetry)</text>
                  </svg>
                )}

                <div className="mt-6 border-t border-white/12 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5A5A5]">Headline Result</p>
                  <p className="mt-1 font-display text-4xl font-extrabold text-[#C3FA08]">{cs.headlineMetric}</p>
                  <p className="mt-1 text-xs text-[#CCCCCC]">{cs.headlineLabel}</p>
                </div>
              </div>

              <div className="rounded-[28px] bg-[#C3FA08] p-7 text-[#050505]">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">Preventive Lessons</p>
                <ul className="mt-4 space-y-2.5 text-sm font-semibold">
                  {cs.prevention.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-[26px] border border-black/10">
            <div className="bg-[#050505] px-6 py-4 text-white">
              <h3 className="font-display text-lg font-bold">Published Cost-Benefit Breakdown</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead className="bg-[#F5F5F3] font-mono text-[11px] uppercase text-[#5E5E5E]">
                  <tr>
                    <th className="px-6 py-3.5">Line Item</th>
                    <th className="px-6 py-3.5">Without SmartSeas</th>
                    <th className="px-6 py-3.5">With SmartSeas</th>
                    <th className="px-6 py-3.5 text-right">Claimed Saving</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8">
                  {cs.costRows.map((row) => (
                    <tr key={row.item}>
                      <td className="px-6 py-3.5 font-medium">{row.item}</td>
                      <td className="px-6 py-3.5">{row.without}</td>
                      <td className="px-6 py-3.5">{row.withSs}</td>
                      <td className="px-6 py-3.5 text-right font-bold">{row.saving}</td>
                    </tr>
                  ))}
                  <tr className="bg-[#C3FA08] font-display font-extrabold">
                    <td className="px-6 py-4">TOTAL</td>
                    <td className="px-6 py-4">{cs.totalWithout}</td>
                    <td className="px-6 py-4">{cs.totalWith}</td>
                    <td className="px-6 py-4 text-right">{cs.totalSaving}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 flex items-start gap-2 rounded-2xl bg-[#F5F5F3] p-4 text-xs text-[#525252]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>*{cs.annualizedNote}</span>
          </p>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
