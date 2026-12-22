import { Smartphone, WifiOff, Mail, Phone, Clock } from 'lucide-react';
import { BRAND } from '../data/aboutContent';
import { PageHero } from '../components/PageHero';
import { FloatingBadge } from '../components/FloatingBadge';

export function SupportPage() {
  return (
    <>
      <PageHero
        eyebrow="App Support"
        line1="Help for crews"
        highlight="and fleet admins"
        line3="at sea or ashore."
        supporting="Onboarding steps, troubleshooting tips, and direct product support contacts for the SmartSeas AI mobile and web platform."
      />

      <section className="relative z-20 mx-auto -mt-20 max-w-[1360px] px-4 pb-20 sm:-mt-24 sm:px-6 lg:px-8">
        <div className="relative rounded-[36px] bg-white px-5 pt-20 pb-10 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-10 sm:pt-24 sm:pb-12">
          <div
            className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56"
            aria-hidden="true"
          />
          <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13">
            <FloatingBadge />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <article className="rounded-[26px] bg-[#F5F5F3] p-7">
              <Smartphone className="h-6 w-6 text-[#050505]" />
              <h2 className="mt-4 font-display text-xl font-extrabold">Getting Started</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B4B4B]">
                Install the app from the App Store or Play Store, sign in with company-issued credentials, or request access from your fleet administrator.
              </p>
            </article>

            <article className="rounded-[26px] bg-[#C3FA08] p-7">
              <WifiOff className="h-6 w-6 text-[#050505]" />
              <h2 className="mt-4 font-display text-xl font-extrabold">Offline &amp; Sync Tips</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#050505]/85">
                If data does not sync at sea, cached records remain available per configuration and synchronize automatically once connectivity resumes.
              </p>
            </article>

            <article className="rounded-[26px] bg-[#292929] p-7 text-white">
              <Mail className="h-6 w-6 text-[#C3FA08]" />
              <h2 className="mt-4 font-display text-xl font-extrabold">Direct Support</h2>
              <div className="mt-3 space-y-2 text-sm text-[#D8D8D8]">
                <a href={`mailto:${BRAND.supportEmail}`} className="block hover:text-[#C3FA08]">
                  {BRAND.supportEmail}
                </a>
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#C3FA08]" /> +91-9345462312
                </p>
                <p className="flex items-center gap-2 text-xs text-[#A5A5A5]">
                  <Clock className="h-3.5 w-3.5 text-[#C3FA08]" /> {BRAND.supportHours}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
