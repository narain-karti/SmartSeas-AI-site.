import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/siteContent';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';

const CATEGORIES = ['All', 'AI Trust', 'Maintenance', 'Knowledge Retention', 'Fleet Data', 'Decarbonization'];

export function BlogPage() {
  const [cat, setCat] = useState('All');
  const visible =
    cat === 'All' ? BLOG_ARTICLES : BLOG_ARTICLES.filter((a) => a.category === cat);

  return (
    <>
      <PageHero
        eyebrow="Editorial & Insights"
        line1="Practical writing"
        highlight="on maritime AI"
        line3="and fleet trust."
        supporting="Selected articles from the SmartSeas AI editorial library covering verification, troubleshooting continuity, aging vessels, and decarbonization."
      />

      <section className="bg-[#050505] py-10 sm:py-16">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap gap-2.5">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                  cat === c
                    ? 'bg-[#C3FA08] text-[#050505]'
                    : 'border border-white/15 bg-white/[0.04] text-[#D4D4D4] hover:border-[#C3FA08]/50'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((article) => (
              <a
                key={article.url}
                href={article.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex flex-col justify-between rounded-[28px] border border-white/10 bg-[#141414] p-7 transition-all hover:-translate-y-1 hover:border-[#C3FA08]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#C3FA08]/12 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#C3FA08]">
                      {article.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#8E8E8E]">{article.date}</span>
                  </div>
                  <h2 className="mt-5 font-display text-xl font-extrabold leading-snug text-white group-hover:text-[#C3FA08]">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#B5B5B5]">
                    {article.excerpt}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#C3FA08]">
                  Read on smartseas.ai <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
