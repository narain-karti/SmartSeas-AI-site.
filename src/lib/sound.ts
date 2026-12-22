const STORAGE_KEY = 'smartseas_sfx_enabled';

let ctx: AudioContext | null = null;
let lastHoverTs = 0;
let lastRevealTs = 0;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) ctx = new AudioCtx();
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  return raw === null ? true : raw === '1';
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0');
  window.dispatchEvent(new CustomEvent('smartseas:sfx-change', { detail: enabled }));
  if (enabled) playToggle(true);
}

function playTone(
  type: OscillatorType,
  startFreq: number,
  endFreq: number,
  durationSec: number,
  peakGain: number,
  delaySec = 0
) {
  if (!isSoundEnabled()) return;
  const ac = getCtx();
  if (!ac || ac.state !== 'running') return;

  const now = ac.currentTime + delaySec;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(startFreq, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + durationSec);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peakGain, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playHover() {
  const now = performance.now();
  if (now - lastHoverTs < 70) return;
  lastHoverTs = now;
  playTone('sine', 1120, 880, 0.032, 0.018);
}

export function playClick() {
  playTone('triangle', 540, 210, 0.05, 0.042);
}

export function playToggle(on: boolean) {
  if (on) {
    playTone('sine', 520, 740, 0.07, 0.032);
    playTone('sine', 780, 1040, 0.08, 0.024, 0.05);
  } else {
    playTone('sine', 680, 420, 0.07, 0.028);
  }
}

export function playNavigate() {
  playTone('sine', 340, 560, 0.11, 0.028);
  playTone('triangle', 680, 520, 0.08, 0.014, 0.04);
}

export function playReveal() {
  const now = performance.now();
  if (now - lastRevealTs < 520) return;
  lastRevealTs = now;
  playTone('sine', 640, 760, 0.055, 0.011);
}

/**
 * Installs delegated global interaction sounds (hover/click) and unlocks
 * AudioContext cleanly on the first user gesture.
 */
export function attachGlobalSoundListeners(): () => void {
  const unlock = () => {
    getCtx();
  };

  const onPointerOver = (e: PointerEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (target.closest('a, button, [role="button"]')) {
      playHover();
    }
  };

  const onClick = (e: MouseEvent) => {
    unlock();
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (target.closest('[data-sfx-mute]')) return;
    const el = target.closest('a, button, [role="button"]') as HTMLElement | null;
    if (!el) return;
    if (el.tagName === 'A') {
      playNavigate();
    } else if (el.getAttribute('aria-expanded') !== null || el.getAttribute('aria-pressed') !== null) {
      playToggle(el.getAttribute('aria-expanded') !== 'true');
    } else {
      playClick();
    }
  };

  window.addEventListener('pointerdown', unlock, { once: true, passive: true });
  window.addEventListener('keydown', unlock, { once: true, passive: true });
  document.addEventListener('pointerover', onPointerOver, { passive: true });
  document.addEventListener('click', onClick, { passive: true });

  return () => {
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
    document.removeEventListener('pointerover', onPointerOver);
    document.removeEventListener('click', onClick);
  };
}
