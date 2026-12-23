import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import ResponsivePicture from './ResponsivePicture';
import { BRAND_ASSETS, CONTACT_INFO } from '../data/siteData';
import { SERVICE_PAGES, SERVICE_SLUGS } from '../data/servicePages';

const Footer = () => (
  <footer className="tx-footer-safe bg-[var(--navy-deep)] text-[#bccad8] pt-12 sm:pt-16">
    <div className="tx-container">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.95fr_1.1fr] gap-8 sm:gap-10 pb-9 sm:pb-10 border-b border-white/10">
        {/* Brand */}
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-[var(--ivory)] border border-[#d8cfc0] px-4 py-3 shadow-md hover:border-[var(--copper-soft)] transition-colors"
            aria-label="TAXPERTS Home"
          >
            <ResponsivePicture
              asset={BRAND_ASSETS.wordmark}
              sizes="120px"
              alt="TAXPERTS logo"
              pictureClassName="block"
              className="h-14 w-auto object-contain"
            />
          </Link>
          <div className="text-[10px] tracking-[0.24em] uppercase text-[var(--copper-soft)]">
            - {CONTACT_INFO.tagline} -
          </div>
          <p className="text-[13.5px] leading-relaxed text-[#a6b7c8] max-w-xs">
            A professional services firm in Pune providing end-to-end solutions in taxation,
            audit, compliance and business advisory.
          </p>
          <div className="flex items-center gap-2.5 pt-1">
            {CONTACT_INFO.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-white/15 inline-flex items-center justify-center text-[12px] font-bold text-[#d5e0eb] hover:border-[var(--copper-soft)] hover:text-[var(--copper-soft)] transition-colors"
              >
                {s.short}
              </a>
            ))}
          </div>
        </div>

        {/* Links paired side-by-side on mobile, direct grid columns on sm+ */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:contents">
          {/* Quick Links */}
          <div>
            <h4 className="text-[10.5px] uppercase tracking-[0.2em] text-[var(--copper-soft)] font-bold mb-3.5 sm:mb-4">
              Quick Links
            </h4>
            <ul className="space-y-1.5 sm:space-y-2.5 text-[13.5px]">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Our Services', to: '/services' },
                { label: 'Our Team', to: '/team' },
                { label: 'Industries', to: '/industries' },
                { label: 'Insights', to: '/insights' },
                { label: 'Contact', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="tx-footer-link py-1 sm:py-0 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[10.5px] uppercase tracking-[0.2em] text-[var(--copper-soft)] font-bold mb-3.5 sm:mb-4">
              Our Services
            </h4>
            <ul className="space-y-1.5 sm:space-y-2.5 text-[13.5px]">
              {SERVICE_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link
                    to={`/services/${slug}`}
                    className="tx-footer-link py-1 sm:py-0 hover:text-white transition-colors"
                  >
                    {SERVICE_PAGES[slug].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[10.5px] uppercase tracking-[0.2em] text-[var(--copper-soft)] font-bold mb-4">
            Pune Office
          </h4>
          <ul className="space-y-3.5 text-[13px]">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="text-[var(--copper-soft)] shrink-0 mt-0.5" />
              <a
                href={CONTACT_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="leading-relaxed text-[#b2c2d2] hover:text-white hover:underline underline-offset-4 transition-colors"
              >
                {CONTACT_INFO.address}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone size={16} className="text-[var(--copper-soft)] shrink-0 mt-0.5" />
              <div className="flex flex-col gap-0.5">
                {CONTACT_INFO.phones.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    className="tx-mono inline-flex items-center min-h-[36px] sm:min-h-0 text-[var(--copper-soft)] hover:text-white transition-colors"
                  >
                    {p.display}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail size={16} className="text-[var(--copper-soft)] shrink-0 mt-0.5" />
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="break-all hover:text-white transition-colors"
              >
                {CONTACT_INFO.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#7e93aa]">
        <span>© 2026 TAXPERTS. All Rights Reserved.</span>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="hover:text-[#cbd6e2] transition-colors">
            Privacy Policy
          </Link>
          <span>|</span>
          <Link to="/contact" className="hover:text-[#cbd6e2] transition-colors">
            Terms of Use
          </Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
