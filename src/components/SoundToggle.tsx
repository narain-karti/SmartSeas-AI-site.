import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import { isSoundEnabled, setSoundEnabled } from '../lib/sound';

export function SoundToggle() {
  const [enabled, setEnabled] = useState(isSoundEnabled);

  useEffect(() => {
    const sync = (e: Event) => {
      setEnabled(Boolean((e as CustomEvent<boolean>).detail));
    };
    window.addEventListener('smartseas:sfx-change', sync);
    return () => window.removeEventListener('smartseas:sfx-change', sync);
  }, []);

  const toggle = () => {
    const next = !enabled;
    setSoundEnabled(next);
    setEnabled(next);
  };

  return (
    <button
      type="button"
      data-sfx-mute
      onClick={toggle}
      aria-label={enabled ? 'Mute website sound effects' : 'Enable website sound effects'}
      aria-pressed={enabled}
      className={`fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all hover:scale-105 ${
        enabled
          ? 'border-[#C3FA08]/55 bg-[#0A0F04]/90 text-[#C3FA08]'
          : 'border-white/20 bg-[#141414]/90 text-[#A5A5A5]'
      }`}
    >
      {enabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
      <span className="hidden font-mono sm:inline">{enabled ? 'SFX On' : 'SFX Off'}</span>
      {enabled && (
        <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
          {[0, 0.2, 0.4].map((d) => (
            <motion.span
              key={d}
              animate={{ height: ['35%', '100%', '45%'] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: d, ease: 'easeInOut' }}
              className="w-[2px] rounded-full bg-[#C3FA08]"
            />
          ))}
        </span>
      )}
    </button>
  );
}
