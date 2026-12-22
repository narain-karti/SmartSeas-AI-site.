import { Check, ArrowUpRight } from 'lucide-react';
import { PRICING_DATA } from '../data/siteContent';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { Link } from '../lib/router';

export function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Commercial Model"
        line1="Flexible plans"
        highlight="built around"
        line3="your fleet size."
        supporting="Demo-led commercial tiers scaling with vessel count, selected AI modules, and integration depth. Legacy template placeholders removed for clarity."
        primaryCta={{ label: 'Request a Quote', to: '/request-a-demo' }}
      />

      <section className="bg-[#050505] py-8 sm:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-[36px] border border-white/8 bg-[#222222] px-5 py-12 sm:rounded-[48px] sm:px-10 sm:py-16">
            <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch lg:gap-7">
              {PRICING_DATA.tiers.map((tier) => {
                const isLime = tier.theme === 'lime';
                return (
                  <article
                    key={tier.id}
                    className={`relative flex flex-col justify-between rounded-[28px] p-7 sm:rounded-[32px] sm:p-8 ${
                      isLime
                        ? 'bg-[#C3FA08] text-[#050505] shadow-[0_24px_60px_rgba(195,250,8,0.18)] lg:-my-2'
                        : 'bg-white text-[#050505]'
                    }`}
                  >
                    {tier.featuredTag && (
                      <span className="absolute left-1/2 -top-3.5 -translate-x-1/2 rounded-full bg-[#050505] px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                        {tier.featuredTag}
                      </span>
                    )}

                    <div>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#050505]/65">
                        {tier.label}
                      </span>
                      <h2 className="mt-3 font-display text-3xl font-extrabold">{tier.name}</h2>
                      <p className="mt-1 font-mono text-xs font-bold text-[#050505]/80">
                        {tier.users}
                      </p>
                      <p className="mt-3 text-[14px] leading-relaxed text-[#050505]/80">
                        {tier.summary}
                      </p>
                      <div className="my-6 h-px bg-black/12" />
                      <ul className="space-y-3">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-[13.5px] font-medium">
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                isLime ? 'bg-[#050505] text-[#C3FA08]' : 'bg-[#C3FA08] text-[#050505]'
                              }`}
                            >
                              <Check className="h-3 w-3 stroke-[3]" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to="/request-a-demo"
                      className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#050505] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#191919]"
                    >
                      <span>{tier.cta}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#C3FA08]" />
                    </Link>
                  </article>
                );
              })}
            </div>

            <p className="mt-8 text-center font-mono text-[11px] text-[#A5A5A5]">
              *Exact numeric pricing, billing cycles, and SLA tiers are provided upon fleet scoping and client confirmation.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {PRICING_DATA.faqs.map((faq) => (
              <article key={faq.q} className="rounded-[24px] border border-white/10 bg-[#141414] p-6">
                <h3 className="font-display text-base font-bold text-[#C3FA08]">{faq.q}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C4C4C4]">{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
