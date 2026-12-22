import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Mail, AlertCircle, Wrench, BookOpen, FolderOpen, Sparkles } from 'lucide-react';

const NODES = [
  { id: 'manuals', label: 'Equipment Manuals', icon: BookOpen, x: -245, y: -95 },
  { id: 'defects', label: 'Defect Records', icon: AlertCircle, x: 245, y: -90 },
  { id: 'incidents', label: 'Incident History', icon: FileText, x: -280, y: 20 },
  { id: 'maintenance', label: 'Maintenance Logs', icon: Wrench, x: 280, y: 25 },
  { id: 'emails', label: 'Operational Emails', icon: Mail, x: -200, y: 120 },
  { id: 'docs', label: 'Vessel Documentation', icon: FolderOpen, x: 205, y: 118 },
];

/**
 * Interactive scroll-aware knowledge fragmentation visualizer:
 * toggles between fragmented silos and connected SmartSeas fleet intelligence.
 */
export function KnowledgeNetwork() {
  const [connected, setConnected] = useState(true);

  return (
    <div className="rounded-[34px] border border-white/10 bg-[#0E0E0E] p-6 sm:p-10">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
            Interactive System View
          </span>
          <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white">
            {connected ? 'One connected maritime knowledge network' : 'Six disconnected operational silos'}
          </h3>
        </div>
        <div className="inline-flex rounded-full border border-white/15 bg-[#181818] p-1">
          <button
            type="button"
            onClick={() => setConnected(false)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
              !connected ? 'bg-white text-[#050505]' : 'text-[#A5A5A5] hover:text-white'
            }`}
          >
            Fragmented
          </button>
          <button
            type="button"
            onClick={() => setConnected(true)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
              connected ? 'bg-[#C3FA08] text-[#050505]' : 'text-[#A5A5A5] hover:text-white'
            }`}
          >
            Connected
          </button>
        </div>
      </div>

      {/* Desktop Animated SVG Graph */}
      <div className="relative mt-8 hidden h-[360px] items-center justify-center overflow-hidden rounded-[26px] border border-white/6 bg-[#070707] md:flex">
        <svg viewBox="0 0 800 360" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="400" cy="180" r="145" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 8" fill="none" />
          <circle cx="400" cy="180" r="90" stroke="rgba(195,250,8,0.12)" fill="none" />
          {NODES.map((n) => (
            <motion.line
              key={n.id}
              x1="400"
              y1="180"
              x2={400 + n.x * 0.85}
              y2={180 + n.y * 0.85}
              stroke={connected ? '#C3FA08' : '#333333'}
              strokeWidth={connected ? '1.8' : '1'}
              strokeDasharray={connected ? '0' : '6 8'}
              animate={{ opacity: connected ? 0.8 : 0.25 }}
              transition={{ duration: 0.5 }}
            />
          ))}
        </svg>

        {/* Center Core Hub */}
        <motion.div
          animate={{ scale: connected ? 1.05 : 0.88, opacity: connected ? 1 : 0.55 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[#C3FA08] bg-[#101606] text-center shadow-[0_0_50px_rgba(195,250,8,0.22)]"
        >
          <Sparkles className="h-5 w-5 text-[#C3FA08]" />
          <span className="mt-1 font-display text-xs font-extrabold text-white">SmartSeas</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#C3FA08]">
            {connected ? 'Indexed' : 'Idle'}
          </span>
        </motion.div>

        {/* Outer Nodes */}
        {NODES.map((node, i) => {
          const Icon = node.icon;
          const dx = connected ? node.x * 0.82 : node.x * 1.12;
          const dy = connected ? node.y * 0.82 : node.y * 1.08 + (i % 2 === 0 ? -10 : 12);
          return (
            <motion.div
              key={node.id}
              animate={{ x: dx, y: dy, rotate: connected ? 0 : i % 2 === 0 ? -5 : 5 }}
              transition={{ type: 'spring', stiffness: 130, damping: 18 }}
              className={`absolute z-10 flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-bold shadow-lg ${
                connected
                  ? 'border-[#C3FA08]/45 bg-[#151A0D] text-white'
                  : 'border-white/15 bg-[#1B1B1B] text-[#A5A5A5]'
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${connected ? 'text-[#C3FA08]' : 'text-[#888]'}`} />
              <span>{node.label}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile Clean Grid Fallback */}
      <div className="mt-6 grid grid-cols-2 gap-3 md:hidden">
        {NODES.map((node) => {
          const Icon = node.icon;
          return (
            <div
              key={node.id}
              className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-xs font-bold ${
                connected
                  ? 'border-[#C3FA08]/40 bg-[#141A0B] text-white'
                  : 'border-white/12 bg-[#1B1B1B] text-[#A5A5A5]'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${connected ? 'text-[#C3FA08]' : 'text-[#888]'}`} />
              <span>{node.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
