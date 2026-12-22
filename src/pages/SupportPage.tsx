import { useState } from 'react';
import { Smartphone, WifiOff, Mail, Phone, Clock, Search, Plus, Minus } from 'lucide-react';
import { BRAND } from '../data/aboutContent';
import { PageHero } from '../components/PageHero';
import { FloatingBadge } from '../components/FloatingBadge';

const HELP_FAQS = [
  { q: 'I cannot sign in to the app', a: 'Verify your company-provided credentials and confirm account activation with your fleet administrator.' },
  { q: 'The app feels slow or unresponsive', a: 'Ensure you are running the latest version from the App Store or Play Store and restart the app.' },
  { q: 'Data is not syncing while at sea', a: 'Cached content remains accessible per your offline configuration. Pending updates sync automatically once vessel connectivity resumes.' },
  { q: 'How do I report an issue directly?', a: 'Email support@smartseas.ai, call +91-9345462312 (Mon–Fri, 9:00 AM–6:00 PM IST), or use the in-app Support ticket option.' },
];

export function SupportPage() {
  const [search, setSearch] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const filteredFaqs = HELP_FAQS.filter(
    (f) => !search.trim() || f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <PageHero
        eyebrow="App Support"
        line1="Need help"
        highlight="navigating"
        line3="SmartSeas?"
        supporting="Onboarding guidance, offline sync tips, troubleshooting FAQs, and official support contacts for crews and fleet administrators."
      />

      <section className="relative z-20 mx-auto -mt-20 max-w-[1360px] px-4 pb-20 sm:-mt-24 sm:px-6 lg:px-8">
        <div className="relative rounded-[36px] bg-white px-5 pt-20 pb-10 text-[#050505] shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:rounded-[48px] sm:px-10 sm:pt-24 sm:pb-12">
          <div className="pointer-events-none absolute left-1/2 -top-12 h-24 w-44 -translate-x-1/2 rounded-t-full bg-white sm:-top-14 sm:h-28 sm:w-56" aria-hidden="true" />
          <div className="absolute left-1/2 -top-11 -translate-x-1/2 sm:-top-13">
            <FloatingBadge />
          </div>

          <div className="mx-auto max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search login, sync, OCR, offline help..."
                aria-label="Search support help"
                className="w-full rounded-full border border-black/15 bg-[#F5F5F3] py-3 pl-11 pr-5 text-sm outline-none focus:border-[#050505] focus:bg-white"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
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
                When operating with limited connectivity at sea, cached records stay available per configuration and sync automatically once back online.
              </p>
            </article>

            <article className="rounded-[26px] bg-[#292929] p-7 text-white">
              <Mail className="h-6 w-6 text-[#C3FA08]" />
              <h2 className="mt-4 font-display text-xl font-extrabold">Direct Support</h2>
              <div className="mt-3 space-y-2 text-sm text-[#D8D8D8]">
                <a href={`mailto:${BRAND.supportEmail}`} className="block hover:text-[#C3FA08]">{BRAND.supportEmail}</a>
                <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-[#C3FA08]" /> +91-9345462312</p>
                <p className="flex items-center gap-2 text-xs text-[#A5A5A5]"><Clock className="h-3.5 w-3.5 text-[#C3FA08]" /> {BRAND.supportHours}</p>
              </div>
            </article>
          </div>

          <div className="mt-10 space-y-3">
            {filteredFaqs.map((f, idx) => {
              const open = openIdx === idx;
              return (
                <div key={f.q} className="overflow-hidden rounded-2xl border border-black/10 bg-[#F5F5F3]">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(open ? null : idx)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left font-display text-base font-bold"
                    aria-expanded={open}
                  >
                    <span>{f.q}</span>
                    {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </button>
                  {open && <p className="px-6 pb-4 text-sm text-[#4B4B4B]">{f.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
