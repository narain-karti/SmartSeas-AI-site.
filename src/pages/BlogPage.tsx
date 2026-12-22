import { useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/siteContent';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';

const CATEGORIES = ['All', 'AI Trust', 'Maintenance', 'Knowledge Retention', 'Fleet Data', 'Decarbonization'];

export function BlogPage() {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');

  const featured = BLOG_ARTICLES[0];
  const visible = BLOG_ARTICLES.filter((a) => {
    const matchCat = cat === 'All' || a.category === cat;
    const matchQ =
      !query.trim() ||
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <>
      <PageHero
        eyebrow="Editorial & Resources"
        line1="Ideas shaping"
        highlight="the future of"
        line3="maritime intelligence."
        supporting="Published perspectives on AI answer verification, troubleshooting continuity, aging vessels, fleet data, and decarbonization."
        bgImage="/assets/generated/deck-containers-night.jpg"
      />

      <section className="bg-[#050505] py-10 sm:py-16">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
          {/* Featured Magazine Cover + Side List */}
          <div className="grid gap-6 lg:grid-cols-12">
            <a
              href={featured.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[34px] border border-white/10 bg-[#141414] p-8 lg:col-span-7"
            >
              <img src="/assets/generated/engine-room.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
              <div className="relative z-10">
                <span className="inline-block rounded-full bg-[#C3FA08] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#050505]">
                  Featured · {featured.category}
                </span>
                <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-white group-hover:text-[#C3FA08] sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 max-w-[560px] text-sm text-[#D4D4D4]">{featured.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#C3FA08]">
                  Read Full Article on smartseas.ai <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>

            <div className="space-y-4 lg:col-span-5">
              {BLOG_ARTICLES.slice(1, 4).map((a) => (
                <a
                  key={a.url}
                  href={a.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group block rounded-[24px] border border-white/10 bg-[#141414] p-5 transition-colors hover:border-[#C3FA08]/45"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#C3FA08]">
                    {a.category} · {a.date}
                  </span>
                  <h3 className="mt-2 font-display text-base font-extrabold leading-snug text-white group-hover:text-[#C3FA08]">
                    {a.title}
                  </h3>
                </a>
              ))}
            </div>
          </div>

          {/* Search & Category Filter */}
          <div className="mt-12 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                    cat === c
                      ? 'bg-[#C3FA08] text-[#050505]'
                      : 'border border-white/15 bg-white/[0.04] text-[#D4D4D4] hover:border-[#C3FA08]/50'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8E8E]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full rounded-full border border-white/15 bg-[#141414] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#7A7A7A] focus:border-[#C3FA08] focus:outline-none"
              />
            </div>
          </div>

          {/* Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#B5B5B5]">{article.excerpt}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#C3FA08]">
                  Read on smartseas.ai <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
          {visible.length === 0 && (
            <p className="mt-8 text-center text-sm text-[#A5A5A5]">No articles match your search filter.</p>
          )}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
