import type { ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Link } from '../lib/router';

interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalLayoutProps {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  reviewBanner: string;
  sections: LegalSection[];
}

export function LegalLayout({
  eyebrow,
  title,
  lastUpdated,
  reviewBanner,
  sections,
}: LegalLayoutProps) {
  return (
    <div className="bg-[#050505] pt-28 pb-20 sm:pt-36">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <span className="inline-block rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C3FA08]">
          {eyebrow}
        </span>
        <h1 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold tracking-[-0.03em] text-white">
          {title}
        </h1>
        <p className="mt-2 font-mono text-xs text-[#A5A5A5]">Last published reference: {lastUpdated}</p>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#C3FA08]/35 bg-[#161B0D] p-4 text-sm text-[#E5E5E5]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#C3FA08]" />
          <p>{reviewBanner}</p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="sticky top-28 rounded-2xl border border-white/10 bg-[#121212] p-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#A5A5A5]">
                Contents
              </p>
              <nav className="mt-3 space-y-2">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-sm text-[#CCCCCC] transition-colors hover:text-[#C3FA08]"
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
              <div className="mt-5 border-t border-white/10 pt-4 text-xs text-[#8E8E8E]">
                <Link to="/trust-center" className="text-[#C3FA08] hover:underline">
                  Visit Trust Center →
                </Link>
              </div>
            </div>
          </aside>

          <article className="space-y-8 rounded-[30px] bg-white p-7 text-[#1B1B1B] sm:p-10 lg:col-span-9">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 border-b border-black/10 pb-7 last:border-b-0 last:pb-0">
                <h2 className="font-display text-2xl font-extrabold text-[#050505]">{s.title}</h2>
                <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#3F3F3F]">
                  {s.content}
                </div>
              </section>
            ))}
          </article>
        </div>
      </div>
    </div>
  );
}
