import { useState, type FormEvent } from 'react';
import { CheckCircle2, Calendar, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/aboutContent';
import { PageHero } from '../components/PageHero';
import { InteractiveDemo } from '../components/InteractiveDemo';

export function RequestDemoPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [fleetSize, setFleetSize] = useState('1–10 vessels');
  const [vesselTypes, setVesselTypes] = useState('Tankers / Bulk Carriers');
  const [systems, setSystems] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Schedule a Fleet Demo"
        line1="See better-connected"
        highlight="fleet intelligence"
        line3="in action."
        supporting="Book a tailored walkthrough covering your vessel types, manuals, defect history, offline requirements, and ERP integrations."
        bgImage="/assets/generated/bridge-engineer.jpg"
      />

      <section className="bg-[#050505] py-12 pb-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Value + Preview */}
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-[30px] border border-white/10 bg-[#141414] p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#C3FA08]">
                  What We Cover
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-white">
                  A focused technical session built for maritime teams.
                </h2>
                <ul className="mt-5 space-y-3 text-sm text-[#D4D4D4]">
                  {[
                    'Ship-specific troubleshooting using manuals & past defects',
                    'How sister-vessel records accelerate repeat fault resolution',
                    'Offline / edge workflow options for limited-connectivity voyages',
                    'Integration review across PMS, ERP, SharePoint, Drive & Email',
                    'Security, access controls & deployment architecture discussion',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C3FA08]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[30px] border border-[#C3FA08]/25 bg-[#12160D] p-6">
                <div className="flex items-center gap-2 text-[#C3FA08]">
                  <Calendar className="h-4 w-4" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                    Calendar Booking Notice
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#CCCCCC]">
                  No live calendar credentials are connected in this static build. Submitting the form previews your confirmation state locally; wire an API/CRM endpoint or authorized calendar embed before production launch.
                </p>
              </div>
            </div>

            {/* Right: Lead Form */}
            <div className="lg:col-span-6">
              <div className="rounded-[34px] bg-white p-7 text-[#050505] sm:p-9">
                {sent ? (
                  <div className="rounded-2xl bg-[#C3FA08] p-7">
                    <div className="flex items-center gap-2 font-display text-2xl font-extrabold">
                      <CheckCircle2 className="h-6 w-6" /> Demo request captured (preview)
                    </div>
                    <p className="mt-3 text-sm leading-relaxed">
                      Thanks, <strong>{name}</strong>. Because this site is a static frontend without a live backend, no lead was transmitted over the network. To send directly right now, email <strong>{BRAND.email}</strong>.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={`mailto:${BRAND.email}?subject=${encodeURIComponent(`Demo Request — ${company || name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCompany: ${company}\nRole: ${role}\nFleet Size: ${fleetSize}\nVessel Types: ${vesselTypes}\nSystems: ${systems}`)}`}
                        className="rounded-full bg-[#050505] px-5 py-2.5 text-sm font-bold text-white"
                      >
                        Open Email Draft
                      </a>
                      <button
                        type="button"
                        onClick={() => setSent(false)}
                        className="rounded-full border border-[#050505]/25 px-5 py-2.5 text-sm font-bold"
                      >
                        Reset Form
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="font-display text-2xl font-extrabold">Book Your Fleet Demo</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input required type="text" placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} className="rounded-2xl border border-black/15 bg-[#F5F5F3] px-4 py-3 text-sm" />
                      <input required type="email" placeholder="Work Email *" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-2xl border border-black/15 bg-[#F5F5F3] px-4 py-3 text-sm" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input type="text" placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} className="rounded-2xl border border-black/15 bg-[#F5F5F3] px-4 py-3 text-sm" />
                      <input type="text" placeholder="Designation / Role" value={role} onChange={(e) => setRole(e.target.value)} className="rounded-2xl border border-black/15 bg-[#F5F5F3] px-4 py-3 text-sm" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <select value={fleetSize} onChange={(e) => setFleetSize(e.target.value)} className="rounded-2xl border border-black/15 bg-[#F5F5F3] px-4 py-3 text-sm">
                        <option>1–10 vessels</option>
                        <option>11–30 vessels</option>
                        <option>31–75 vessels</option>
                        <option>75+ vessels</option>
                      </select>
                      <input type="text" placeholder="Vessel Types" value={vesselTypes} onChange={(e) => setVesselTypes(e.target.value)} className="rounded-2xl border border-black/15 bg-[#F5F5F3] px-4 py-3 text-sm" />
                    </div>
                    <textarea rows={3} placeholder="Current PMS/ERP systems or areas of interest..." value={systems} onChange={(e) => setSystems(e.target.value)} className="w-full rounded-2xl border border-black/15 bg-[#F5F5F3] px-4 py-3 text-sm" />
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-between rounded-full bg-[#C3FA08] py-2 pl-7 pr-2 text-sm font-extrabold text-[#050505] hover:bg-[#d4ff3c]"
                    >
                      <span>Schedule a Demo</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#050505] text-[#C3FA08]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="mt-16">
            <InteractiveDemo />
          </div>
        </div>
      </section>
    </>
  );
}
