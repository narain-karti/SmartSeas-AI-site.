import { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { playReveal } from '../lib/sound';

interface ScrollAnimatorProps {
  routeKey: string;
}

/**
 * Global scroll-reveal engine + top neon-lime reading progress bar.
 * Animates sections, headings, copy blocks, cards, and media smoothly on appear
 * across every page while respecting prefers-reduced-motion.
 */
export function ScrollAnimator({ routeKey }: ScrollAnimatorProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    // Ensure newly mounted <main> children settle cleanly before measuring fold positions
    const main = document.querySelector('main');
    if (!main) return;

    // Never hide interactive buttons' inner text nodes or SVG sub-elements
    const targets = Array.from(
      main.querySelectorAll<HTMLElement>(
        'section, article, h1, h2, h3, table, form, [data-reveal]'
      )
    ).filter((el) => {
      if (el.closest('header') || el.closest('[data-no-reveal]')) return false;
      return true;
    });

    const viewportH = window.innerHeight || 900;

    targets.forEach((el) => {
      el.classList.remove('ss-reveal', 'ss-in');
      const rect = el.getBoundingClientRect();
      // Keep above-the-fold hero content snappy on route entry
      if (rect.top < viewportH * 0.92 && rect.bottom > 0) {
        el.classList.add('ss-reveal');
        const delay = el.tagName === 'H1' ? 40 : el.tagName === 'P' ? 110 : 70;
        window.setTimeout(() => el.classList.add('ss-in'), delay);
      } else {
        el.classList.add('ss-reveal');
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        let revealedCount = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          if (!el.classList.contains('ss-in')) {
            const stagger = Math.min(revealedCount * 45, 220);
            el.style.transitionDelay = `${stagger}ms`;
            el.classList.add('ss-in');
            revealedCount += 1;
            if (el.tagName === 'SECTION' || el.tagName === 'H2') {
              playReveal();
            }
          }
          observer.unobserve(el);
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => {
      if (!el.classList.contains('ss-in')) observer.observe(el);
    });

    // Safety sweep: ensure no element remains invisible after fast programmatic scrolls
    const fallback = window.setTimeout(() => {
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 40) el.classList.add('ss-in');
      });
    }, 900);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [routeKey]);

  return (
    <motion.div
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-[#C3FA08] via-[#e2ff73] to-[#C3FA08] shadow-[0_0_12px_rgba(195,250,8,0.6)]"
      aria-hidden="true"
    />
  );
}
