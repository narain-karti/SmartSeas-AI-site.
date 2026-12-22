import { motion } from 'framer-motion';
import { PageHero } from '../components/PageHero';
import { FloatingBadge } from '../components/FloatingBadge';
import { FinalCTA } from '../components/FinalCTA';

const CONNECTORS = [
  { name: 'Email', group: 'Listed Integration', note: 'Operational correspondence & technical context', x: -240, y: -95 },
  { name: 'Google Drive', group: 'Listed Integration', note: 'Shared vessel & fleet documentation', x: 240, y: -95 },
  { name: 'SharePoint', group: 'Listed Integration', note: 'Controlled technical repositories', x: -275, y: 15 },
  { name: 'WhatsApp', group: 'Listed Integration', note: 'Field messaging workflow context', x: 275, y: 15 },
  { name: 'MariApps', group: 'Confirm Live Status', note: 'Named marine ERP connector', x: -210, y: 120 },
  { name: 'Lloyds CFM', group: 'Confirm Live Status', note: 'Named fleet management connector', x: 210, y: 120 },
  { name: 'PMS / ERP', group: 'Custom Scoping', note: 'Planned maintenance & ERP feeds', x: 0, y: -140 },
  { name: 'OEM Manuals', group: 'Core Ingestion', note: 'PDF & scanned manual indexing (OCR)', x: 0, y: 140 },
];

const ROLLOUT = [
  { step: '01', title: 'Initial Discovery', body: 'Review fleet types, technical pain points, and target user groups.' },
  { step: '02', title: 'Data Source Assessment', body: 'Inventory manuals, defect logs, emails, and ERP/PMS systems.' },
  { step: '03', title: 'Configuration', body: 'Map vessel equipment hierarchies and normalize technical naming.' },
  { step: '04', title: 'Validation', body: 'Test retrieval relevance alongside maritime engineers and superintendents.' },
  { step: '05', title: 'User Onboarding', body: 'Roll out mobile, web, and voice workflows to pilot vessels.' },
  { step: '06', title: 'Operational Rollout', body: 'Expand across sister vessels with ongoing feedback and governance.' },
];

export function IntegrationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Ecosystem & Connectivity"
        line1="Your maritime"
        highlight="knowledge."
        line3="Connected."
        supporting="Connect vessel documentation, correspondence, and fleet-management tools into one searchable intelligence layer—without ripping out existing systems."
        primaryCta={{ label: 'Discuss Integrations', to: '/request-a-demo' }}
        secondaryCta={{ label: 'Explore Platform', to: '/features' }}
      />

      {/* Animated Constellation Ecosystem Map */}
      <section className="relative z-20 mx-auto -mt-20 max-w-[1360px] px-4 sm:-mt-24 sm:px-6 lg:px-8">
        <div className="relative rounded-[36px] bg-white px-5 pt-20 pb-10 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-10 sm:pt-24 sm:pb-12">
          <div className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56" aria-hidden="true" />
          <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13">
            <FloatingBadge />
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#C3FA08] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
                Connected Ecosystem
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                Built around the systems fleets already trust.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4B4B4B]">
                Connector statuses below distinguish published public references from custom/scoped integrations. Confirm exact production readiness with the SmartSeas engineering team before rollout.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative hidden h-[360px] items-center justify-center overflow-hidden rounded-[30px] bg-[#0B0B0B] md:flex">
                <svg viewBox="0 0 760 360" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <circle cx="380" cy="180" r="145" stroke="rgba(195,250,8,0.16)" strokeDasharray="5 8" fill="none" />
                  {CONNECTORS.map((c) => (
                    <line
                      key={c.name}
                      x1="380"
                      y1="180"
                      x2={380 + c.x * 0.85}
                      y2={180 + c.y * 0.85}
                      stroke="rgba(195,250,8,0.45)"
                      strokeWidth="1.4"
                    />
                  ))}
                </svg>

                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 h-28 w-28 overflow-hidden rounded-full border-2 border-[#C3FA08] bg-[#111111] shadow-[0_0_50px_rgba(195,250,8,0.28)]"
                >
                  <img
                    src="/assets/generated/radar-node-3d.jpg"
                    alt="SmartSeas AI central sonar node"
                    className="h-full w-full object-cover"
                  />
                </motion.div>

                {CONNECTORS.map((c) => (
                  <div
                    key={c.name}
                    style={{ transform: `translate(${c.x * 0.86}px, ${c.y * 0.86}px)` }}
                    className="absolute z-10 rounded-full border border-white/15 bg-[#191919] px-3.5 py-1.5 text-xs font-bold text-white shadow-lg"
                  >
                    {c.name}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Honest Categorized Connector Directory */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CONNECTORS.map((c) => (
              <div key={c.name} className="rounded-2xl border border-black/10 bg-[#F5F5F3] p-5">
                <span className="inline-block rounded-full bg-[#050505] px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-[#C3FA08]">
                  {c.group}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-extrabold">{c.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#525252]">{c.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposed Implementation Approach */}
      <section className="bg-[#050505] py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
            Illustrative Rollout Sequence
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
            How fleets onboard technical intelligence.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ROLLOUT.map((r) => (
              <article key={r.step} className="rounded-[26px] border border-white/10 bg-[#141414] p-7">
                <span className="font-mono text-xs font-bold text-[#C3FA08]">{r.step}</span>
                <h3 className="mt-2 font-display text-xl font-extrabold text-white">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B8B8]">{r.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 font-mono text-[11px] text-[#7A7A7A]">
            *Proposed implementation workflow for illustration; formal onboarding scope and SLAs are agreed per fleet contract.
          </p>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
