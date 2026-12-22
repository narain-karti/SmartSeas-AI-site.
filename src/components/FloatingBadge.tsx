import { motion } from 'framer-motion';

interface FloatingBadgeProps {
  className?: string;
}

/**
 * Original maritime compass + wave emblem designed for SmartSeas AI,
 * reproducing the thick-ring protruding circular badge geometry from the reference.
 */
export function FloatingBadge({ className = '' }: FloatingBadgeProps) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      className={`relative flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-[0_14px_40px_rgba(0,0,0,0.28)] sm:h-28 sm:w-28 md:h-[124px] md:w-[124px] ${className}`}
      aria-hidden="true"
    >
      {/* Crisp black outer emblem ring echoing reference */}
      <div className="flex h-[74%] w-[74%] items-center justify-center rounded-full border-[3.5px] border-[#050505] bg-white">
        <svg
          viewBox="0 0 64 64"
          className="h-11 w-11 sm:h-12 sm:w-12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Compass outer cardinal ticks */}
          <circle cx="32" cy="32" r="26" stroke="#050505" strokeWidth="2.5" strokeDasharray="3 5" />
          {/* Sculpted compass star */}
          <path
            d="M32 7L39.5 24.5L57 32L39.5 39.5L32 57L24.5 39.5L7 32L24.5 24.5L32 7Z"
            fill="#050505"
          />
          {/* Neon lime inner horizon needle & wave core */}
          <path d="M32 13L36.5 27.5L32 32L27.5 27.5L32 13Z" fill="#C3FA08" />
          <circle cx="32" cy="32" r="4.5" fill="#C3FA08" stroke="#050505" strokeWidth="2" />
          {/* Subtle bow wave arc */}
          <path
            d="M17 44C22.5 40 27 40 32 43C37 46 41.5 46 47 42"
            stroke="#C3FA08"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </motion.div>
  );
}
