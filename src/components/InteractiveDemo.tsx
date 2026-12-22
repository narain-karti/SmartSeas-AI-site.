import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, FileText, Sparkles, Search, ShieldCheck, ArrowRight } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    label: 'Query Entered',
    title: '“What could cause this engine RPM fluctuation?”',
    body: 'Chief Engineer enters a natural-language question via text or voice during unmooring maneuvering.',
    badge: 'Vessel Context Detected',
    refs: ['Main Engine · 15–40 RPM anomaly', 'Unmooring operational state'],
  },
  {
    step: '02',
    label: 'Records Retrieved',
    title: 'Matching installed equipment manuals & defect history',
    body: 'SmartSeas searches connected vessel documentation, OEM manuals, and historical fleet defect logs.',
    badge: '3 Source Records Ranked',
    refs: ['OEM Governor & Control Manual · Sec 4.2', 'Sister-Vessel Defect Log (Nov 2024)'],
  },
  {
    step: '03',
    label: 'Prior Incident Matched',
    title: 'Sister-vessel Pos 84 solenoid valve case surfaced',
    body: 'A comparable fluctuation record links to a leaking Pos 84 solenoid valve and outlines the checks performed.',
    badge: 'Fleet Memory Match',
    refs: ['Leaking Pos 84 solenoid valve', 'Post-replacement test checklist'],
  },
  {
    step: '04',
    label: 'Engineer Verifies',
    title: 'Human judgment confirms OEM procedure & logs outcome',
    body: 'Onboard engineer reviews cited references against physical equipment before action and archives lessons for the fleet.',
    badge: 'Human-in-the-Loop',
    refs: ['Verified against approved SMS', 'Outcome logged for future handovers'],
  },
];

export function InteractiveDemo() {
  const [idx, setIdx] = useState(0);
  const current = STEPS[idx];

  return (
    <div className="overflow-hidden rounded-[34px] border border-white/12 bg-[#111111] shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
      {/* Browser Mockup Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#181818] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#C3FA08]" />
          <span className="ml-3 font-mono text-[11px] text-[#A5A5A5]">smartseas-console / vessel-assist</span>
        </div>
        <span className="rounded-full bg-[#C3FA08]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#C3FA08]">
          Illustrative Demonstration Only
        </span>
      </div>

      {/* Step Selector */}
      <div className="grid border-b border-white/10 bg-[#0D0D0D] sm:grid-cols-4">
        {STEPS.map((s, i) => (
          <button
            key={s.step}
            type="button"
            onClick={() => setIdx(i)}
            className={`flex items-center gap-2.5 border-b-2 px-5 py-4 text-left transition-colors ${
              i === idx
                ? 'border-[#C3FA08] bg-[#161B0E] text-white'
                : 'border-transparent text-[#8E8E8E] hover:bg-white/[0.03] hover:text-white'
            }`}
          >
            <span className={`font-mono text-xs font-bold ${i === idx ? 'text-[#C3FA08]' : 'text-[#666]'}`}>
              {s.step}
            </span>
            <span className="text-xs font-bold">{s.label}</span>
          </button>
        ))}
      </div>

      {/* Active Interactive Viewport */}
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-[#C3FA08]/30 bg-[#121908] p-6"
            >
              <div className="flex items-center gap-2 text-[#C3FA08]">
                {idx === 0 ? (
                  <Search className="h-4 w-4" />
                ) : idx === 3 ? (
                  <ShieldCheck className="h-4 w-4" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                  {current.badge}
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-white">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#D8D8D8]">{current.body}</p>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono text-[10px] text-[#A5A5A5]">
                  Step {idx + 1} of {STEPS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIdx((idx + 1) % STEPS.length)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C3FA08] px-4 py-1.5 text-xs font-bold text-[#050505]"
                >
                  {idx < STEPS.length - 1 ? 'Next Step' : 'Replay Demo'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="space-y-3 lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5A5A5]">
            Linked Evidence &amp; Context
          </p>
          {current.refs.map((ref) => (
            <div
              key={ref}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#181818] px-4 py-3.5 text-sm text-white"
            >
              <FileText className="h-4 w-4 shrink-0 text-[#C3FA08]" />
              <span>{ref}</span>
            </div>
          ))}
          <div className="flex items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-xs text-[#A5A5A5]">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C3FA08]" />
            <span>Sample workflow only — not live diagnostic telemetry.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
