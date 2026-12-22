import { motion } from 'framer-motion';
import { MISSION_VISION } from '../data/aboutContent';

export function MissionVision() {
  return (
    <section className="relative bg-[#050505] py-16 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[36px] bg-white text-[#050505] sm:rounded-[48px]">
          <div className="grid lg:grid-cols-12">
            {/* Left Content Stack: Mission + Vision */}
            <div className="flex flex-col justify-between p-7 sm:p-12 lg:col-span-7 lg:p-14">
              <div>
                <span className="inline-block rounded-full bg-[#050505] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C3FA08]">
                  {MISSION_VISION.eyebrow}
                </span>

                {/* Mission */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55 }}
                  className="mt-10 border-b border-black/10 pb-10"
                >
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#5E5E5E]">
                    01 · {MISSION_VISION.mission.label}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.65rem,3vw,2.5rem)] font-extrabold leading-[1.22] tracking-[-0.03em] text-[#050505]">
                    {MISSION_VISION.mission.headlineParts.map((part, i) =>
                      part.highlight ? (
                        <span
                          key={i}
                          className="rounded-lg bg-[#C3FA08] px-1.5 py-0.5 box-decoration-clone"
                        >
                          {part.text}
                        </span>
                      ) : (
                        <span key={i}>{part.text}</span>
                      )
                    )}
                  </h2>
                  <p className="mt-4 max-w-[580px] text-[15px] leading-relaxed text-[#4B4B4B]">
                    {MISSION_VISION.mission.detail}
                  </p>
                </motion.div>

                {/* Vision */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="pt-10"
                >
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#5E5E5E]">
                    02 · {MISSION_VISION.vision.label}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.65rem,3vw,2.5rem)] font-extrabold leading-[1.22] tracking-[-0.03em] text-[#050505]">
                    {MISSION_VISION.vision.headlineParts.map((part, i) =>
                      part.highlight ? (
                        <span
                          key={i}
                          className="rounded-lg bg-[#050505] px-1.5 py-0.5 text-[#C3FA08] box-decoration-clone"
                        >
                          {part.text}
                        </span>
                      ) : (
                        <span key={i}>{part.text}</span>
                      )
                    )}
                  </h2>
                  <p className="mt-4 max-w-[580px] text-[15px] leading-relaxed text-[#4B4B4B]">
                    {MISSION_VISION.vision.detail}
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Right Full-Bleed Marine Engine Room Editorial Photography */}
            <div className="relative min-h-[340px] bg-[#141414] lg:col-span-5 lg:min-h-full">
              <img
                src={MISSION_VISION.image}
                alt={MISSION_VISION.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-[#050505]/75 p-4 backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C3FA08]">
                  Operational Grounding
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Built to complement approved vessel safety management systems and human engineering judgment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
