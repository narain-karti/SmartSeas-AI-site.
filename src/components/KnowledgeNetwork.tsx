import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  AlertCircle,
  FileText,
  Wrench,
  Mail,
  FolderOpen,
  ArrowUpRight,
  CheckCircle2,
  Unlink,
} from 'lucide-react';
import { Link } from '../lib/router';

interface SourceNode {
  id: string;
  label: string;
  tag: string;
  snippet: string;
  icon: typeof BookOpen;
  role: string;
  col: 'left' | 'right';
  scatterRotate: number;
  scatterX: number;
  scatterY: number;
  pathToCenter: string;
  pulseDelay: number;
}

const SOURCES: SourceNode[] = [
  {
    id: 'manuals',
    label: 'Equipment Manuals',
    tag: 'OEM · Sec 4.2',
    snippet: 'Fuel-rack calibration & torque limits',
    icon: BookOpen,
    role: 'Indexed by fitted make & model so engineers jump straight to relevant OEM pages and diagrams.',
    col: 'left',
    scatterRotate: -4.5,
    scatterX: -14,
    scatterY: -10,
    pathToCenter: 'M 206 58 C 335 58, 360 186, 444 186',
    pulseDelay: 0,
  },
  {
    id: 'incidents',
    label: 'Incident History',
    tag: 'Nov 2024 · Sister',
    snippet: 'Pos 84 solenoid valve fluctuation',
    icon: FileText,
    role: 'Past sister-vessel incidents surface proven corrective steps instead of restarting diagnosis.',
    col: 'left',
    scatterRotate: 3.5,
    scatterX: -22,
    scatterY: 4,
    pathToCenter: 'M 206 186 C 330 186, 375 186, 444 186',
    pulseDelay: 0.7,
  },
  {
    id: 'emails',
    label: 'Operational Emails',
    tag: 'RE: Port Thames',
    snippet: 'Superintendent notes & port threads',
    icon: Mail,
    role: 'Unstructured correspondence becomes searchable technical context linked back to the vessel.',
    col: 'left',
    scatterRotate: -3,
    scatterX: -8,
    scatterY: 14,
    pathToCenter: 'M 206 314 C 335 314, 360 186, 444 186',
    pulseDelay: 1.4,
  },
  {
    id: 'defects',
    label: 'Defect Records',
    tag: 'TD-204 · Active',
    snippet: 'Stiff hand steering report log',
    icon: AlertCircle,
    role: 'Connects open defects with prior similar reports so crews spot repeat root causes earlier.',
    col: 'right',
    scatterRotate: 4,
    scatterX: 14,
    scatterY: -12,
    pathToCenter: 'M 794 58 C 665 58, 640 186, 556 186',
    pulseDelay: 0.35,
  },
  {
    id: 'maintenance',
    label: 'Maintenance Logs',
    tag: 'PM-88 · 500 hr',
    snippet: 'Scheduled lubrication & bearing check',
    icon: Wrench,
    role: 'Brings planned maintenance records into troubleshooting so teams see recent overhaul history.',
    col: 'right',
    scatterRotate: -3.5,
    scatterX: 20,
    scatterY: 2,
    pathToCenter: 'M 794 186 C 670 186, 625 186, 556 186',
    pulseDelay: 1.05,
  },
  {
    id: 'docs',
    label: 'Vessel Documentation',
    tag: 'SMS · Rev 3.1',
    snippet: 'Procedures, drawings & audit packs',
    icon: FolderOpen,
    role: 'Keeps safety management procedures and scanned PDFs (OCR) accessible alongside live queries.',
    col: 'right',
    scatterRotate: 3,
    scatterX: 10,
    scatterY: 14,
    pathToCenter: 'M 794 314 C 665 314, 640 186, 556 186',
    pulseDelay: 1.75,
  },
];

const LEFT_SOURCES = SOURCES.filter((s) => s.col === 'left');
const RIGHT_SOURCES = SOURCES.filter((s) => s.col === 'right');

export function KnowledgeNetwork() {
  const [connected, setConnected] = useState(true);
  const [activeId, setActiveId] = useState<string>('manuals');
  const activeSource = SOURCES.find((s) => s.id === activeId) ?? SOURCES[0];
  const ActiveIcon = activeSource.icon;

  return (
    <div
      className="relative overflow-hidden rounded-[36px] bg-white px-5 py-8 text-[#050505] shadow-[0_32px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-9 sm:py-11 lg:px-12 lg:py-14"
      style={{
        backgroundImage:
          'radial-gradient(rgba(5,5,5,0.085) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }}
    >
      {/* Subtle luminous lime wash in top-right corner */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#C3FA08]/35 blur-[90px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E8F5B5]/70 blur-[80px]"
        aria-hidden="true"
      />

      {/* Top Editorial Header Bar */}
      <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-[650px]">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#050505] px-3.5 py-1.5 text-white">
            <span className="h-2 w-2 rounded-full bg-[#C3FA08]" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
              Interactive Architecture Blueprint
            </span>
          </div>
          <h2 className="mt-4 font-display text-[clamp(1.95rem,3.9vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#050505]">
            Your fleet has the answers.{' '}
            <span className="rounded-xl bg-[#C3FA08] px-2 py-0.5 box-decoration-clone">
              SmartSeas links them.
            </span>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4B4B4B]">
            Toggle between siloed fleet files and a connected vessel knowledge graph. Click any source card to inspect how it powers grounded troubleshooting.
          </p>
        </div>

        {/* Toggle Switch + Live Status Counter */}
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
              connected
                ? 'bg-[#C3FA08] text-[#050505]'
                : 'bg-[#ECECE8] text-[#525252]'
            }`}
          >
            {connected ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" /> 6 / 6 Indexed
              </>
            ) : (
              <>
                <Unlink className="h-3.5 w-3.5" /> 0 / 6 Linked
              </>
            )}
          </span>

          <div
            className="relative inline-flex rounded-full bg-[#050505] p-1"
            role="group"
            aria-label="Knowledge network state"
          >
            {(['fragmented', 'connected'] as const).map((mode) => {
              const isSelected = (mode === 'connected') === connected;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setConnected(mode === 'connected')}
                  aria-pressed={isSelected}
                  className={`relative z-10 rounded-full px-5 py-2 text-xs font-extrabold capitalize transition-colors ${
                    isSelected ? 'text-[#050505]' : 'text-[#CCCCCC] hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="knToggleThumb"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#C3FA08]"
                    />
                  )}
                  {mode === 'fragmented' ? 'Fragmented' : 'Connected'}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Bright Blueprint Stage */}
      <div className="relative z-10 mt-10 hidden h-[372px] items-center justify-between lg:flex">
        {/* Crisp Curved SVG Splines + Animated Data Pulses */}
        <svg
          viewBox="0 0 1000 372"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Drafting compass target rings centered behind hub */}
          <circle cx="500" cy="186" r="142" stroke="rgba(5,5,5,0.09)" strokeDasharray="4 7" />
          <circle cx="500" cy="186" r="102" stroke={connected ? 'rgba(195,250,8,0.85)' : 'rgba(5,5,5,0.12)'} strokeWidth="1.5" />
          <circle cx="500" cy="186" r="172" stroke="rgba(5,5,5,0.05)" />

          {SOURCES.map((src) => {
            const isActive = connected && activeId === src.id;
            return (
              <g key={src.id}>
                <motion.path
                  d={src.pathToCenter}
                  stroke={
                    !connected
                      ? 'rgba(5,5,5,0.18)'
                      : isActive
                        ? '#050505'
                        : 'rgba(5,5,5,0.32)'
                  }
                  strokeWidth={isActive ? 2.6 : 1.6}
                  strokeDasharray={connected ? '0' : '6 8'}
                  strokeLinecap="round"
                  animate={{ opacity: connected ? 1 : 0.45 }}
                  transition={{ duration: 0.35 }}
                />
                {connected && (
                  <path
                    d={src.pathToCenter}
                    stroke="#C3FA08"
                    strokeWidth={isActive ? 6 : 3.5}
                    strokeOpacity={isActive ? 0.55 : 0.28}
                    strokeLinecap="round"
                  />
                )}
                {/* Animated traveling data bead */}
                {connected && (
                  <circle r={isActive ? 5.5 : 4} fill="#050505" stroke="#C3FA08" strokeWidth="2.2">
                    <animateMotion
                      dur={isActive ? '1.8s' : '3.2s'}
                      begin={`${src.pulseDelay}s`}
                      repeatCount="indefinite"
                      path={src.pathToCenter}
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* Left Column: 3 Source Preview Cards */}
        <div className="relative z-10 flex w-[268px] flex-col gap-5">
          {LEFT_SOURCES.map((src) => {
            const Icon = src.icon;
            const isActive = activeId === src.id;
            return (
              <motion.button
                key={src.id}
                type="button"
                onClick={() => setActiveId(src.id)}
                animate={
                  connected
                    ? { rotate: 0, x: 0, y: 0, scale: isActive ? 1.03 : 1 }
                    : { rotate: src.scatterRotate, x: src.scatterX, y: src.scatterY, scale: 0.96 }
                }
                transition={{ type: 'spring', stiffness: 190, damping: 18 }}
                className={`group flex w-full flex-col rounded-2xl border p-4 text-left transition-colors ${
                  !connected
                    ? 'border-dashed border-black/20 bg-[#F3F3EF] text-[#666666] shadow-sm'
                    : isActive
                      ? 'border-[#050505] bg-[#050505] text-white shadow-[0_18px_38px_rgba(0,0,0,0.22)]'
                      : 'border-black/12 bg-white text-[#050505] shadow-[0_10px_28px_rgba(0,0,0,0.06)] hover:border-[#050505]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      !connected
                        ? 'bg-black/8 text-[#666666]'
                        : isActive
                          ? 'bg-[#C3FA08] text-[#050505]'
                          : 'bg-[#F2F2EE] text-[#050505] group-hover:bg-[#C3FA08]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] ${
                      !connected
                        ? 'bg-black/8 text-[#666666]'
                        : isActive
                          ? 'bg-[#C3FA08]/20 text-[#C3FA08]'
                          : 'bg-[#F2F2EE] text-[#4B4B4B]'
                    }`}
                  >
                    {connected ? src.tag : 'Siloed'}
                  </span>
                </div>
                <p className="mt-2.5 font-display text-[15px] font-extrabold leading-tight">
                  {src.label}
                </p>
                <p
                  className={`mt-1 text-[11.5px] ${
                    !connected ? 'text-[#777777]' : isActive ? 'text-[#CCCCCC]' : 'text-[#666666]'
                  }`}
                >
                  {src.snippet}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Center Sculpted SmartSeas Core Hub */}
        <motion.div
          animate={{
            scale: connected ? 1 : 0.88,
            rotate: connected ? 0 : -4,
          }}
          transition={{ type: 'spring', stiffness: 170, damping: 18 }}
          className="relative z-10 flex flex-col items-center"
        >
          <div
            className={`relative flex h-40 w-40 items-center justify-center rounded-full p-2.5 transition-colors duration-300 ${
              connected
                ? 'bg-[#C3FA08] shadow-[0_22px_55px_rgba(195,250,8,0.5)]'
                : 'bg-[#E6E6E1] shadow-inner'
            }`}
          >
            <div className="relative h-full w-full overflow-hidden rounded-full border-[3px] border-[#050505] bg-[#0B0B0B]">
              <img
                src="/assets/generated/radar-node-3d.jpg"
                alt="SmartSeas AI central intelligence hub"
                className={`h-full w-full object-cover transition-all duration-500 ${
                  connected ? 'opacity-100 scale-105' : 'opacity-35 grayscale'
                }`}
              />
            </div>
            {/* Floating label pill overlapping bottom of core */}
            <span
              className={`absolute -bottom-3 whitespace-nowrap rounded-full px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] shadow-md ${
                connected ? 'bg-[#050505] text-[#C3FA08]' : 'bg-[#666666] text-white'
              }`}
            >
              {connected ? 'SmartSeas Core · Active' : 'Disconnected'}
            </span>
          </div>
        </motion.div>

        {/* Right Column: 3 Source Preview Cards */}
        <div className="relative z-10 flex w-[268px] flex-col gap-5">
          {RIGHT_SOURCES.map((src) => {
            const Icon = src.icon;
            const isActive = activeId === src.id;
            return (
              <motion.button
                key={src.id}
                type="button"
                onClick={() => setActiveId(src.id)}
                animate={
                  connected
                    ? { rotate: 0, x: 0, y: 0, scale: isActive ? 1.03 : 1 }
                    : { rotate: src.scatterRotate, x: src.scatterX, y: src.scatterY, scale: 0.96 }
                }
                transition={{ type: 'spring', stiffness: 190, damping: 18 }}
                className={`group flex w-full flex-col rounded-2xl border p-4 text-left transition-colors ${
                  !connected
                    ? 'border-dashed border-black/20 bg-[#F3F3EF] text-[#666666] shadow-sm'
                    : isActive
                      ? 'border-[#050505] bg-[#050505] text-white shadow-[0_18px_38px_rgba(0,0,0,0.22)]'
                      : 'border-black/12 bg-white text-[#050505] shadow-[0_10px_28px_rgba(0,0,0,0.06)] hover:border-[#050505]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      !connected
                        ? 'bg-black/8 text-[#666666]'
                        : isActive
                          ? 'bg-[#C3FA08] text-[#050505]'
                          : 'bg-[#F2F2EE] text-[#050505] group-hover:bg-[#C3FA08]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] ${
                      !connected
                        ? 'bg-black/8 text-[#666666]'
                        : isActive
                          ? 'bg-[#C3FA08]/20 text-[#C3FA08]'
                          : 'bg-[#F2F2EE] text-[#4B4B4B]'
                    }`}
                  >
                    {connected ? src.tag : 'Siloed'}
                  </span>
                </div>
                <p className="mt-2.5 font-display text-[15px] font-extrabold leading-tight">
                  {src.label}
                </p>
                <p
                  className={`mt-1 text-[11.5px] ${
                    !connected ? 'text-[#777777]' : isActive ? 'text-[#CCCCCC]' : 'text-[#666666]'
                  }`}
                >
                  {src.snippet}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet Responsive Cards */}
      <div className="relative z-10 mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
        {SOURCES.map((src) => {
          const Icon = src.icon;
          const isActive = activeId === src.id;
          return (
            <button
              key={src.id}
              type="button"
              onClick={() => setActiveId(src.id)}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                !connected
                  ? 'border-dashed border-black/20 bg-[#F3F3EF] text-[#666666]'
                  : isActive
                    ? 'border-[#050505] bg-[#050505] text-white'
                    : 'border-black/12 bg-white text-[#050505]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <Icon className={`h-4 w-4 ${isActive && connected ? 'text-[#C3FA08]' : ''}`} />
                <span className="font-mono text-[10px] uppercase opacity-70">
                  {connected ? src.tag : 'Siloed'}
                </span>
              </div>
              <p className="mt-2 font-display text-sm font-extrabold">{src.label}</p>
              <p className="mt-0.5 text-xs opacity-75">{src.snippet}</p>
            </button>
          );
        })}
      </div>

      {/* Live Source Inspector Strip + CTA */}
      <div className="relative z-10 mt-9 grid items-center gap-4 rounded-[26px] border border-black/10 bg-[#F5F5F1] p-5 sm:p-6 lg:grid-cols-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeSource.id}-${connected}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="flex items-start gap-4 lg:col-span-8"
          >
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                connected ? 'bg-[#C3FA08] text-[#050505]' : 'bg-[#292929] text-white'
              }`}
            >
              <ActiveIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#525252]">
                {connected ? `Selected Source · ${activeSource.label}` : 'When Siloed'}
              </p>
              <p className="mt-1 text-[14.5px] font-semibold leading-snug text-[#050505]">
                {connected
                  ? activeSource.role
                  : `${activeSource.label} stays trapped in separate folders or inboxes—forcing engineers to hunt manually during time-critical faults.`}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
          <Link
            to="/integrations"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#050505] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#222222] sm:w-auto"
          >
            <span>Explore Integrations</span>
            <ArrowUpRight className="h-4 w-4 text-[#C3FA08] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Bottom 3-Pillar Mini Highlights */}
      <div className="relative z-10 mt-5 grid gap-3 sm:grid-cols-3">
        {[
          { k: '01 · Normalization', v: 'Standardizes OEM & defect terms across vessels' },
          { k: '02 · Traceability', v: 'Every insight links back to source records' },
          { k: '03 · Continuity', v: 'Retains engineering memory past crew changes' },
        ].map((item, i) => (
          <div
            key={item.k}
            className={`rounded-2xl px-5 py-4 ${
              i === 1
                ? 'bg-[#C3FA08] text-[#050505]'
                : i === 0
                  ? 'bg-[#292929] text-white'
                  : 'border border-black/10 bg-white text-[#050505]'
            }`}
          >
            <p
              className={`font-mono text-[10px] font-bold uppercase tracking-[0.12em] ${
                i === 0 ? 'text-[#C3FA08]' : 'text-[#050505]/65'
              }`}
            >
              {item.k}
            </p>
            <p className="mt-1 font-display text-sm font-extrabold leading-snug">{item.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
