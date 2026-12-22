import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_FOOTER } from '../data/siteContent';
import { Link } from '../lib/router';

export function Footer() {
  const { brand } = SITE_FOOTER;

  return (
    <footer className="border-t border-white/10 bg-[#050505] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Intro */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/15">
                <img
                  src="/assets/official/smartseas-mark-tight.png"
                  alt=""
                  className="h-4.5 w-auto object-contain"
                />
              </span>
              <span className="font-display text-lg font-bold tracking-[-0.02em]">
                SmartSeas <span className="text-[#C3FA08]">AI</span>
              </span>
            </Link>

            <p className="mt-4 max-w-[320px] text-[13.5px] leading-relaxed text-[#A5A5A5]">
              {brand.tagline} Built for crews, superintendents, and fleet technical leaders worldwide.
            </p>

            <div className="mt-6 space-y-2.5 text-[13px] text-[#C8C8C8]">
              <a
                href={`mailto:${brand.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#C3FA08]"
              >
                <Mail className="h-4 w-4 text-[#C3FA08]" />
                <span>{brand.email}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#C3FA08]" />
                <span>SG: {brand.singaporePhone} · IN: {brand.indiaPhones[0]}</span>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#A5A5A5]">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                {SITE_FOOTER.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[#D4D4D4] transition-colors hover:text-[#C3FA08]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#A5A5A5]">
                Product
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                {SITE_FOOTER.product.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[#D4D4D4] transition-colors hover:text-[#C3FA08]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#A5A5A5]">
                Offices
              </h3>
              <div className="mt-4 space-y-3.5 text-[12.5px] leading-relaxed text-[#A5A5A5]">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C3FA08]" />
                  <span>
                    <strong className="text-white">Singapore:</strong> {brand.singaporeAddress}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C3FA08]" />
                  <span>
                    <strong className="text-white">India:</strong> {brand.indiaAddress}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[12px] text-[#8E8E8E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {brand.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            {SITE_FOOTER.legal.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="transition-colors hover:text-[#C3FA08]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
