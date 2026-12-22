import { Calendar, PlayCircle, Users, ArrowUpRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { FloatingBadge } from '../components/FloatingBadge';
import { Link } from '../lib/router';

const SPEAKERS = [
  { name: 'Capt. Sundeep Inkurthy', role: 'Founder & CEO, SmartSeas AI' },
  { name: 'Sanjay Nair', role: 'Director – Projects & Innovation, Scorpio Ship Management' },
  { name: 'Manas Vaid', role: 'Risk Management, Marsh Insurance' },
];

export function WebinarPage() {
  return (
    <>
      <PageHero
        eyebrow="Recorded Webinar"
        line1="Cutting Vessel"
        highlight="Downtime"
        line3="with AI."
        supporting="A maritime industry discussion on why troubleshooting delays happen, fragmented knowledge across vessels, and practical AI retrieval for fleet technical teams."
        bgImage="/assets/generated/deck-containers-night.jpg"
      />

      <section className="relative z-20 mx-auto -mt-20 max-w-[1360px] px-4 pb-20 sm:-mt-24 sm:px-6 lg:px-8">
        <div className="relative rounded-[36px] bg-white px-5 pt-20 pb-10 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-10 sm:pt-24 sm:pb-12">
          <div className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56" aria-hidden="true" />
          <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13">
            <FloatingBadge />
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-[28px] bg-[#0B0B0B] text-center text-white">
                <img src="/assets/generated/hero-vessel.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
                <div className="relative z-10 max-w-md px-6">
                  <PlayCircle className="mx-auto h-14 w-14 text-[#C3FA08]" />
                  <h2 className="mt-4 font-display text-2xl font-extrabold">
                    Recording Access Unavailable Here
                  </h2>
                  <p className="mt-2 text-sm text-[#CCCCCC]">
                    The official webinar recording is gated on smartseas.ai. Confirm recording authorization or visit the live event page to unlock playback.
                  </p>
                  <a
                    href="https://www.smartseas.ai/webinars/cutting-vessel-downtime-with-ai"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#C3FA08] px-5 py-2.5 text-sm font-bold text-[#050505]"
                  >
                    Open Official Webinar Page <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-[26px] bg-[#292929] p-6 text-white">
                <p className="flex items-center gap-2 font-mono text-xs text-[#C3FA08]">
                  <Calendar className="h-4 w-4" /> Published Date: 9 July 2026
                </p>
                <h3 className="mt-4 flex items-center gap-2 font-display text-xl font-extrabold">
                  <Users className="h-5 w-5 text-[#C3FA08]" /> Published Speakers*
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {SPEAKERS.map((s) => (
                    <li key={s.name} className="rounded-xl bg-white/5 px-4 py-3">
                      <strong className="block text-white">{s.name}</strong>
                      <span className="text-xs text-[#B5B5B5]">{s.role}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[11px] text-[#8E8E8E]">
                  *Verify speaker affiliations and permissions before promotional redistribution.
                </p>
              </div>

              <div className="rounded-[26px] bg-[#C3FA08] p-6 text-[#050505]">
                <h3 className="font-display text-lg font-extrabold">Key Topics Covered</h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm font-medium">
                  <li>Why maritime troubleshooting delays happen</li>
                  <li>Impact of fragmented vessel documentation</li>
                  <li>Faster manual &amp; defect history retrieval</li>
                  <li>Practical AI use cases for fleet technical teams</li>
                </ul>
                <Link to="/request-a-demo" className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold underline">
                  Request a live briefing →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
