import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FloatingBadge } from '../components/FloatingBadge';
import { FinalCTA } from '../components/FinalCTA';
import { Link } from '../lib/router';

const ROLES = [
  {
    id: 'chief-engineers',
    title: 'Chief Engineers',
    problem: 'Resolving time-critical equipment faults while searching manuals, past logs, and OEM sheets.',
    bullets: [
      'Vessel-specific manual & section retrieval',
      'Historical repairs & sister-vessel fixes',
      'Mobile & voice query modes for engine rooms',
      'Offline-capable reference access where supported',
    ],
    visualLabel: 'Engine-Room Retrieval Panel',
    image: '/assets/generated/engine-room.jpg',
  },
  {
    id: 'superintendents',
    title: 'Technical Superintendents',
    problem: 'Reviewing defects across multiple vessels without losing sight of recurring root causes.',
    bullets: [
      'Cross-vessel defect similarity search',
      'Shared ship-to-shore evidence context',
      'Structured technical defect reporting',
      'Faster escalation triage & handover continuity',
    ],
    visualLabel: 'Multi-Vessel Technical View',
    image: '/assets/generated/bridge-engineer.jpg',
  },
  {
    id: 'fleet-managers',
    title: 'Fleet Managers',
    problem: 'Tracking repeat machinery failures and understanding reliability impact across the fleet.',
    bullets: [
      'Fleet-to-component trend visibility',
      'Early pattern detection & risk flagging',
      'Consistent monthly reliability reporting',
      'Reusable institutional fleet learning',
    ],
    visualLabel: 'Fleet Intelligence Dashboard',
    image: '/assets/generated/deck-containers-night.jpg',
  },
  {
    id: 'compliance',
    title: 'Operations & Compliance',
    problem: 'Organizing technical logs, inspection evidence, and audit readiness across ships.',
    bullets: [
      'Structured defect & maintenance recordkeeping',
      'Easier evidence lookup for SIRE 2.0 & PSC reviews',
      'Centralized incident chronology',
      'Traceable corrective action documentation',
    ],
    visualLabel: 'Audit Evidence Workspace',
    image: '/assets/generated/hero-vessel.jpg',
  },
  {
    id: 'it',
    title: 'IT & Digital Transformation',
    problem: 'Integrating AI intelligence without ripping out established maritime workflows.',
    bullets: [
      'Interoperability with Email, Drive, SharePoint & WhatsApp',
      'Listed ERP workflows (MariApps, Lloyds CFM)',
      'Role-based access & cloud security review',
      'Phased fleet onboarding approach',
    ],
    visualLabel: 'Integration Architecture',
    image: '/assets/generated/final-cta-ocean.jpg',
  },
  {
    id: 'executive',
    title: 'C-Suite & Management',
    problem: 'Turning scattered technical data into concise, decision-ready fleet summaries.',
    bullets: [
      'Executive summary briefs & roll-ups',
      'Fleet-level incident & downtime visibility',
      'Evidence-backed investment prioritization',
      'Clear governance over AI-assisted operations',
    ],
    visualLabel: 'Management Brief Panel',
    image: '/assets/generated/hero-vessel.jpg',
  },
];

export function SolutionsPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ROLES[activeIdx];

  return (
    <>
      <PageHero
        eyebrow="Solutions by Role"
        line1="Intelligence for"
        highlight="every role across"
        line3="your entire fleet."
        supporting="Select your role to see how SmartSeas connects vessel knowledge, engineering workflows, and shore-side visibility."
        primaryCta={{ label: 'Book a Role Demo', to: '/request-a-demo' }}
        secondaryCta={{ label: 'Explore Platform', to: '/features' }}
        bgImage="/assets/generated/deck-containers-night.jpg"
      />

      <section className="relative z-20 mx-auto -mt-20 max-w-[1360px] px-4 sm:-mt-24 sm:px-6 lg:px-8">
        <div className="relative rounded-[36px] bg-white px-5 pt-20 pb-10 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-10 sm:pt-24 sm:pb-12">
          <div className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56" aria-hidden="true" />
          <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13">
            <FloatingBadge />
          </div>

          <div className="flex flex-wrap gap-2.5">
            {ROLES.map((r, i) => (
              <button
                key={r.id}
                id={r.id}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                  i === activeIdx
                    ? 'bg-[#050505] text-[#C3FA08]'
                    : 'border border-black/15 bg-[#F5F5F3] text-[#050505] hover:bg-[#C3FA08]'
                }`}
              >
                {r.title}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="mt-9 grid items-center gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <span className="inline-block rounded-full bg-[#C3FA08] px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                  Role Focus
                </span>
                <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
                  {current.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4B4B4B]">{current.problem}</p>

                <ul className="mt-6 space-y-3">
                  {current.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm font-semibold text-[#1B1B1B]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C3FA08]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#050505]" />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/request-a-demo"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#050505] px-6 py-3 text-sm font-bold text-white hover:bg-[#222]"
                >
                  <span>See SmartSeas for {current.title}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C3FA08]" />
                </Link>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-[28px] bg-[#141414]">
                  <img src={current.image} alt={current.title} className="aspect-[4/3] w-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C3FA08]">
                      {current.visualLabel}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
