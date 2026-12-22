import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wrench,
  BookOpen,
  History,
  Radar,
  ClipboardCheck,
  Mic,
  ScanText,
  Network,
  BarChart3,
  WifiOff,
  CheckCircle2,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FloatingBadge } from '../components/FloatingBadge';
import { FinalCTA } from '../components/FinalCTA';

const CAPABILITIES = [
  { id: 'troubleshoot', icon: Wrench, title: 'AI Maritime Troubleshooting', label: '01', desc: 'Natural-language diagnostics tuned to each vessel’s installed equipment and connected technical documentation.', detail: 'Ask equipment questions from bridge, engine room, or shore office and inspect cited references before acting.' },
  { id: 'manuals', icon: BookOpen, title: 'Equipment Manual Intelligence', label: '02', desc: 'Rapidly locate relevant OEM manual sections, procedures, and page references for fitted shipboard systems.', detail: 'Treats “100% accuracy” as a target requiring verification — engineers always review the original cited manual.' },
  { id: 'defects', icon: History, title: 'Historical Defect Intelligence', label: '03', desc: 'Timeline-based search across past technical defects, repairs, and sister-vessel cases.', detail: 'Turns one vessel’s solved fault into reusable operational memory across the entire fleet.' },
  { id: 'predictive', icon: Radar, title: 'Predictive Analytics', label: '04', desc: 'Identify recurring failure signals and deterioration patterns from defect history and available operating data.', detail: 'Helps technical superintendents intervene earlier and reduce avoidable downtime.' },
  { id: 'reporting', icon: ClipboardCheck, title: 'Proactive Technical Reporting', label: '05', desc: 'Structured defect and incident capture with key operational parameters ready for shore review.', detail: 'Improves completeness of records supporting SIRE 2.0, IMO, and PSC inspection readiness.' },
  { id: 'voice', icon: Mic, title: 'Voice & Multilingual Interaction', label: '06', desc: 'Voice and text query modes designed to lower friction across multinational shipboard crews.', detail: 'Specific supported language list should be confirmed during fleet scoping.' },
  { id: 'ocr', icon: ScanText, title: 'OCR & Document Intelligence', label: '07', desc: 'Make scanned legacy manuals, diagrams, and uploaded equipment photos searchable.', detail: 'Confirm supported file formats, image resolution limits, and language coverage.' },
  { id: 'fleet', icon: Network, title: 'Fleet-Wide Intelligence', label: '08', desc: 'Compare equipment trends, recurring issues, and outlier behavior across sister ships.', detail: 'Connects onboard teams and shore offices around the exact same evidence.' },
  { id: 'executive', icon: BarChart3, title: 'Executive Reporting', label: '09', desc: 'Concise management roll-ups summarizing fleet technical health and priority risks.', detail: 'Drill down from fleet level to individual vessel and component records.' },
  { id: 'offline', icon: WifiOff, title: 'Mobile & Offline Access', label: '10', desc: 'Mobile/tablet workflows and browser access supporting low-connectivity passages.', detail: 'Exact offline cache scope and sync conflict handling depend on deployment configuration.' },
];

export function FeaturesPage() {
  const [selected, setSelected] = useState(0);
  const active = CAPABILITIES[selected];
  const Icon = active.icon;

  return (
    <>
      <PageHero
        eyebrow="Platform Overview"
        line1="The intelligence layer"
        highlight="for maritime"
        line3="operations."
        supporting="Explore the 10 core capabilities uniting vessel documentation, troubleshooting workflows, predictive signals, and ship-to-shore collaboration."
        primaryCta={{ label: 'Book a Demo', to: '/request-a-demo' }}
        secondaryCta={{ label: 'View Integrations', to: '/integrations' }}
        bgImage="/assets/generated/deck-containers-night.jpg"
      />

      {/* Interactive 10-Capability Explorer */}
      <section id="explorer" className="relative z-20 mx-auto -mt-20 max-w-[1360px] px-4 sm:-mt-24 sm:px-6 lg:px-8">
        <div className="relative rounded-[36px] bg-white px-5 pt-20 pb-10 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-10 sm:pt-24 sm:pb-12">
          <div className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56" aria-hidden="true" />
          <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13">
            <FloatingBadge />
          </div>

          <span className="inline-block rounded-full bg-[#C3FA08] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
            Interactive Capability Explorer
          </span>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
            Inspect every module inside SmartSeas AI.
          </h2>

          <div className="mt-9 grid gap-7 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {CAPABILITIES.map((cap, idx) => {
                const isOn = idx === selected;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setSelected(idx)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left transition-all ${
                      isOn
                        ? 'bg-[#050505] text-[#C3FA08]'
                        : 'bg-[#F5F5F3] text-[#050505] hover:bg-[#E7E7E2]'
                    }`}
                  >
                    <span className="text-sm font-bold">{cap.title}</span>
                    <span className="font-mono text-xs opacity-70">{cap.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="flex h-full flex-col justify-between rounded-[30px] bg-[#292929] p-8 text-white sm:p-10"
                >
                  <div>
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C3FA08] text-[#050505]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-[#C3FA08]">
                      Module {active.label} / 10
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-extrabold">{active.title}</h3>
                    <p className="mt-4 text-base leading-relaxed text-[#E0E0E0]">{active.desc}</p>
                    <p className="mt-4 border-t border-white/12 pt-4 text-sm leading-relaxed text-[#A5A5A5]">
                      {active.detail}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center gap-2 rounded-2xl bg-[#C3FA08] px-4 py-3 text-sm font-bold text-[#050505]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Designed for source-grounded engineer review</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Technical Pipeline */}
      <section className="bg-[#050505] py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold text-white">
            From raw vessel data to reusable fleet knowledge.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-6">
            {[
              'Data Sources',
              'Normalization',
              'Retrieval',
              'Contextual Response',
              'Human Verification',
              'Fleet Reuse',
            ].map((stage, i) => (
              <div
                key={stage}
                className={`rounded-2xl p-5 ${
                  i === 2 || i === 3
                    ? 'bg-[#C3FA08] text-[#050505]'
                    : 'border border-white/10 bg-[#141414] text-white'
                }`}
              >
                <span className="font-mono text-[10px] font-bold opacity-70">0{i + 1}</span>
                <p className="mt-2 font-display text-base font-extrabold">{stage}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
