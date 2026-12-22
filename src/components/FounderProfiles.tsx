import { motion } from 'framer-motion';
import { FOUNDERS_SECTION } from '../data/aboutContent';

export function FounderProfiles() {
  return (
    <section id="leadership" className="relative bg-[#050505] py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-[780px] text-center"
        >
          <span className="inline-block rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C3FA08]">
            {FOUNDERS_SECTION.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
            {FOUNDERS_SECTION.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-[540px] text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
            {FOUNDERS_SECTION.subheading}
          </p>
        </motion.div>

        {/* Two Editorial Founder Profiles */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {FOUNDERS_SECTION.founders.map((founder, idx) => (
            <motion.article
              key={founder.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              className="group overflow-hidden rounded-[32px] border border-white/10 bg-[#141414] transition-colors duration-300 hover:border-[#C3FA08]/40 sm:rounded-[38px]"
            >
              <div className="grid sm:grid-cols-12">
                {/* Official Portrait Frame — color-matched vignette integrates seamlessly into dark theme */}
                <div className="relative flex min-h-[300px] items-end justify-center overflow-hidden bg-[#15324F] sm:col-span-5 sm:min-h-[380px]">
                  <img
                    src={founder.portrait}
                    alt={founder.portraitAlt}
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                      founder.id === 'sathish' ? 'object-[32%_top]' : 'object-[50%_top]'
                    }`}
                  />
                  {/* Subtle dark edge vignette unifying navy studio backdrop into charcoal card */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 35%, transparent 45%, rgba(16,18,20,0.72) 100%), linear-gradient(to top, rgba(20,20,20,0.92) 0%, transparent 32%)',
                    }}
                  />
                  <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C3FA08] backdrop-blur-md">
                    {founder.quoteLabel}
                  </span>
                </div>

                {/* Biography & Expertise */}
                <div className="flex flex-col justify-between p-7 sm:col-span-7 sm:p-8 lg:p-9">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
                      {founder.role}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-[26px]">
                      {founder.name}
                    </h3>
                    <p className="mt-4 text-[14px] leading-[1.7] text-[#C4C4C4] sm:text-[14.5px]">
                      {founder.bio}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {founder.focusAreas.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-[#E5E5E5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Transparent Verification Note */}
        <p className="mt-6 text-center font-mono text-[11px] text-[#787878]">
          {FOUNDERS_SECTION.experienceNote}
        </p>
      </div>
    </section>
  );
}
