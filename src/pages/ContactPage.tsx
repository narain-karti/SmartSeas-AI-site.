import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Phone, Clock, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/aboutContent';
import { PageHero } from '../components/PageHero';
import { FloatingBadge } from '../components/FloatingBadge';

interface ContactPageProps {
  demoMode?: boolean;
}

export function ContactPage({ demoMode = false }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [fleetSize, setFleetSize] = useState('1–10 vessels');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    const subject = encodeURIComponent(
      `${demoMode ? 'Fleet Demo Request' : 'Inquiry'} — ${company || name}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nFleet Size: ${fleetSize}\n\nNotes:\n${message}`
    );
    window.open(`mailto:${BRAND.email}?subject=${subject}&body=${body}`, '_self');
  };

  return (
    <>
      <PageHero
        eyebrow={demoMode ? 'Request a Demo' : 'Contact SmartSeas AI'}
        line1={demoMode ? 'See SmartSeas' : "Let's connect"}
        highlight={demoMode ? 'with your fleet' : 'your vessel'}
        line3={demoMode ? 'workflows.' : 'knowledge.'}
        supporting="Reach our teams in Singapore and Chennai to discuss technical troubleshooting, system integrations, or a tailored fleet pilot."
        bgImage="/assets/generated/final-cta-ocean.jpg"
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

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Interactive Form */}
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#C3FA08] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
                {demoMode ? 'Schedule a Fleet Demo' : 'Send a Message'}
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em]">
                Tell us about your fleet.
              </h2>

              {submitted ? (
                <div className="mt-8 rounded-[26px] bg-[#C3FA08] p-7 text-[#050505]">
                  <div className="flex items-center gap-2.5 font-display text-xl font-extrabold">
                    <CheckCircle2 className="h-6 w-6" />
                    <span>Draft email prepared</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed">
                    Your mail app should open with a pre-filled message to <strong>{BRAND.email}</strong>. You can also reach our team directly at {BRAND.singaporePhone} or {BRAND.indiaPhones[0]}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 rounded-full bg-[#050505] px-5 py-2.5 text-sm font-bold text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#525252]">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Capt. / Engineer Name"
                        className="w-full rounded-2xl border border-black/15 bg-[#F5F5F3] px-4 py-3 text-sm outline-none focus:border-[#050505] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#525252]">
                        Work Email *
                      </label>
                      <input
                        id="email"
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@fleetcompany.com"
                        className="w-full rounded-2xl border border-black/15 bg-[#F5F5F3] px-4 py-3 text-sm outline-none focus:border-[#050505] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#525252]">
                        Company / Ship Manager
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Organization name"
                        className="w-full rounded-2xl border border-black/15 bg-[#F5F5F3] px-4 py-3 text-sm outline-none focus:border-[#050505] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="fleet" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#525252]">
                        Fleet Size
                      </label>
                      <select
                        id="fleet"
                        value={fleetSize}
                        onChange={(e) => setFleetSize(e.target.value)}
                        className="w-full rounded-2xl border border-black/15 bg-[#F5F5F3] px-4 py-3 text-sm outline-none focus:border-[#050505] focus:bg-white"
                      >
                        <option>1–10 vessels</option>
                        <option>11–30 vessels</option>
                        <option>31–75 vessels</option>
                        <option>75+ vessels</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="msg" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#525252]">
                      What would you like to explore?
                    </label>
                    <textarea
                      id="msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Vessel types, manuals/defect history, offline needs, or ERP integrations..."
                      className="w-full rounded-2xl border border-black/15 bg-[#F5F5F3] px-4 py-3 text-sm outline-none focus:border-[#050505] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex items-center justify-between gap-5 rounded-full bg-[#C3FA08] py-2 pl-7 pr-2 text-sm font-extrabold text-[#050505] shadow-[0_12px_28px_rgba(195,250,8,0.28)] transition-all hover:bg-[#d4ff3c]"
                  >
                    <span>{demoMode ? 'Request Demo via Email' : 'Send Inquiry'}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#050505] text-[#C3FA08]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Official Contacts & Offices */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-[28px] bg-[#292929] p-7 text-white">
                <h3 className="font-display text-xl font-extrabold text-[#C3FA08]">
                  Direct Channels
                </h3>
                <div className="mt-5 space-y-3.5 text-sm text-[#E0E0E0]">
                  <a href={`mailto:${BRAND.email}`} className="flex items-center gap-3 hover:text-[#C3FA08]">
                    <Mail className="h-4 w-4 text-[#C3FA08]" />
                    <span>{BRAND.email} (Sales &amp; General)</span>
                  </a>
                  <a href={`mailto:${BRAND.supportEmail}`} className="flex items-center gap-3 hover:text-[#C3FA08]">
                    <Mail className="h-4 w-4 text-[#C3FA08]" />
                    <span>{BRAND.supportEmail} (Product Support)</span>
                  </a>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#C3FA08]" />
                    <span>SG: {BRAND.singaporePhone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#C3FA08]" />
                    <span>IN: {BRAND.indiaPhones.join(' · ')}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#A5A5A5]">
                    <Clock className="h-4 w-4 text-[#C3FA08]" />
                    <span>Support: {BRAND.supportHours}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] border border-black/10 bg-[#F5F5F3] p-7">
                <h3 className="font-display text-xl font-extrabold">Global Offices</h3>
                <div className="mt-4 space-y-4 text-sm text-[#3A3A3A]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#050505]" />
                    <span>
                      <strong>Singapore:</strong> {BRAND.singaporeAddress}
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#050505]" />
                    <span>
                      <strong>India:</strong> {BRAND.indiaAddress}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
