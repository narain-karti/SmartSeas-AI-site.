import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/aboutContent';
import { Link } from '../lib/router';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/15">
                <img src="/assets/official/smartseas-mark-tight.png" alt="" className="h-4.5 w-auto object-contain" />
              </span>
              <span className="font-display text-lg font-bold tracking-[-0.02em]">
                SmartSeas <span className="text-[#C3FA08]">AI</span>
              </span>
            </Link>
            <p className="mt-4 max-w-[320px] text-[13.5px] leading-relaxed text-[#A5A5A5]">
              {BRAND.tagline} Built for crews, superintendents, and fleet technical leaders worldwide.
            </p>
            <div className="mt-6 space-y-2 text-[13px] text-[#C8C8C8]">
              <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2.5 hover:text-[#C3FA08]">
                <Mail className="h-4 w-4 text-[#C3FA08]" />
                <span>{BRAND.email}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#C3FA08]" />
                <span>SG: {BRAND.singaporePhone} · IN: {BRAND.indiaPhones[0]}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#A5A5A5]">Company</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#D4D4D4]">
                <li><Link to="/" className="hover:text-[#C3FA08]">Home</Link></li>
                <li><Link to="/about" className="hover:text-[#C3FA08]">About Us</Link></li>
                <li><Link to="/smartseas-ai-why-us" className="hover:text-[#C3FA08]">Why SmartSeas</Link></li>
                <li><Link to="/case-studies" className="hover:text-[#C3FA08]">Case Studies</Link></li>
                <li><Link to="/blog" className="hover:text-[#C3FA08]">Blog &amp; Insights</Link></li>
                <li><Link to="/webinars/cutting-vessel-downtime-with-ai" className="hover:text-[#C3FA08]">Webinar</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#A5A5A5]">Platform</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#D4D4D4]">
                <li><Link to="/features" className="hover:text-[#C3FA08]">Features Overview</Link></li>
                <li><Link to="/solutions" className="hover:text-[#C3FA08]">Solutions by Role</Link></li>
                <li><Link to="/integrations" className="hover:text-[#C3FA08]">Integrations</Link></li>
                <li><Link to="/pricing" className="hover:text-[#C3FA08]">Pricing</Link></li>
                <li><Link to="/request-a-demo" className="hover:text-[#C3FA08]">Book a Demo</Link></li>
                <li><Link to="/support" className="hover:text-[#C3FA08]">App Support</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#A5A5A5]">Offices</h3>
              <div className="mt-4 space-y-3 text-[12.5px] leading-relaxed text-[#A5A5A5]">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C3FA08]" />
                  <span><strong className="text-white">Singapore:</strong> {BRAND.singaporeAddress}</span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C3FA08]" />
                  <span><strong className="text-white">India:</strong> {BRAND.indiaAddress}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[12px] text-[#8E8E8E] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/trust-center" className="hover:text-[#C3FA08]">Trust Center</Link>
            <Link to="/privacy-policy" className="hover:text-[#C3FA08]">Privacy Policy</Link>
            <Link to="/posh-policy" className="hover:text-[#C3FA08]">POSH Policy</Link>
            <Link to="/terms" className="hover:text-[#C3FA08]">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
