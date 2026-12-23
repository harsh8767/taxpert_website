import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import BrandMark from './BrandMark';
import { CONTACT_INFO } from '../data/siteData';
import { SERVICE_PAGES, SERVICE_SLUGS } from '../data/servicePages';

const Header = () => {
  const { pathname } = useLocation();
  const [drawerState, setDrawerState] = useState({ open: false, path: pathname });
  const [servicesState, setServicesState] = useState({ open: false, path: pathname });
  const [drawerServicesState, setDrawerServicesState] = useState({ open: false, path: pathname });
  const [activeSection, setActiveSection] = useState('/');
  const drawerOpen = drawerState.open && drawerState.path === pathname;
  const servicesOpen = servicesState.open && servicesState.path === pathname;
  const drawerServicesOpen =
    drawerServicesState.open && drawerServicesState.path === pathname;
  const setDrawerOpen = (open) => setDrawerState({ open, path: pathname });
  const setServicesOpen = (open) =>
    setServicesState((prev) => ({
      open: typeof open === 'function' ? open(prev.open && prev.path === pathname) : open,
      path: pathname,
    }));
  const toggleDrawerServices = () =>
    setDrawerServicesState((prev) => ({
      open: !(prev.open && prev.path === pathname),
      path: pathname,
    }));
  const navRef = useRef(null);
  const drawerRef = useRef(null);
  const burgerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const wasDrawerOpenRef = useRef(false);

  // Close dropdown on click outside & Escape
  useEffect(() => {
    const onMouseDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setServicesState((prev) => (prev.open ? { open: false, path: prev.path } : prev));
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setServicesState((prev) => (prev.open ? { open: false, path: prev.path } : prev));
        setDrawerState((prev) => (prev.open ? { open: false, path: prev.path } : prev));
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Lock body scroll, manage focus into drawer & trap Tab while mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';

    if (drawerOpen) {
      wasDrawerOpenRef.current = true;
      // Wait for inert/visibility commit before moving focus into the drawer (WebKit + Chromium safe)
      const focusRaf = requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
      const focusFallback = setTimeout(() => {
        if (drawerRef.current && !drawerRef.current.contains(document.activeElement)) {
          closeBtnRef.current?.focus();
        }
      }, 60);

      const onTrapTab = (e) => {
        if (e.key !== 'Tab' || !drawerRef.current) return;
        const focusable = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      };
      document.addEventListener('keydown', onTrapTab);
      return () => {
        cancelAnimationFrame(focusRaf);
        clearTimeout(focusFallback);
        document.removeEventListener('keydown', onTrapTab);
        document.body.style.overflow = '';
      };
    }

    if (wasDrawerOpenRef.current) {
      wasDrawerOpenRef.current = false;
      burgerRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  // Active Nav Spy on Home page: highlight header link matching the section in view
  useEffect(() => {
    if (pathname !== '/') return undefined;
    const sectionMap = [
      { id: 'aboutUs', target: '/about' },
      { id: 'services', target: '/services' },
      { id: 'team', target: '/team' },
      { id: 'contact', target: '/contact' },
    ];
    const onScroll = () => {
      if (window.scrollY < 260) {
        setActiveSection('/');
        return;
      }
      const probe = window.scrollY + Math.min(260, window.innerHeight * 0.35);
      let current = '/';
      for (const item of sectionMap) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probe) {
          current = item.target;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const isActive = (target) => {
    if (pathname === '/') return activeSection === target;
    return target === '/' ? false : pathname.startsWith(target);
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div
        className="bg-[var(--navy-deep)] text-[#bdcad8] text-[11.5px] border-b border-white/[0.06]"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="tx-container py-1.5">
          {/* Desktop & Tablet bar */}
          <div className="hidden md:flex items-center justify-between gap-4 whitespace-nowrap">
            <span className="truncate">
              <span className="hidden lg:inline">Expert Tax &amp; Business Advisory — Pune&apos;s Trusted Firm</span>
              <span className="lg:hidden">Pune · Tax &amp; Business Advisory</span>
            </span>
            <div className="flex items-center gap-4 lg:gap-5 shrink-0">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[var(--copper-soft)] transition-colors whitespace-nowrap"
              >
                <Mail size={12} />
                {CONTACT_INFO.email}
              </a>
              {CONTACT_INFO.phones.map((p, i) => (
                <a
                  key={p.href}
                  href={p.href}
                  className={`tx-mono items-center gap-1.5 hover:text-[var(--copper-soft)] transition-colors whitespace-nowrap ${
                    i === 1 ? 'hidden lg:inline-flex' : 'inline-flex'
                  }`}
                >
                  <Phone size={12} />
                  {p.display}
                </a>
              ))}
            </div>
          </div>
          {/* Compact mobile single-line bar */}
          <div className="flex md:hidden items-center justify-between gap-2 min-h-[30px]">
            <span className="truncate">Pune · Since {CONTACT_INFO.since}</span>
            <a
              href={CONTACT_INFO.phones[0].href}
              className="tx-mono text-[var(--copper-soft)] font-semibold whitespace-nowrap inline-flex items-center gap-1 min-h-[32px] px-1"
            >
              <Phone size={11} className="shrink-0" />
              {CONTACT_INFO.phones[0].display}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header (direct sibling of document flow so sticky spans full page) */}
      <header
        ref={navRef}
        className="sticky top-0 z-50 backdrop-blur-md border-b border-[#e6ad78]/20 text-[var(--paper)]"
        style={{ backgroundColor: 'rgba(10, 27, 46, 0.92)' }}
      >
        <div className="tx-container py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Lockup */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0" aria-label="TAXPERTS Home">
            <span className="inline-flex sm:hidden"><BrandMark size={42} /></span>
            <span className="hidden sm:inline-flex lg:hidden"><BrandMark size={50} /></span>
            <span className="hidden lg:inline-flex"><BrandMark size={56} /></span>
            <div className="leading-none">
              <div className="tx-serif text-[15px] sm:text-[19px] tracking-[0.06em] sm:tracking-[0.08em] text-[var(--paper)]">
                TAXPERTS
              </div>
              <div className="text-[7px] min-[360px]:text-[7.5px] sm:text-[8.5px] tracking-[0.12em] min-[360px]:tracking-[0.18em] sm:tracking-[0.26em] uppercase text-[var(--copper-soft)] mt-1 whitespace-nowrap">
                Tax · Audit · Advisory
              </div>
            </div>
          </Link>

          {/* Desktop Navigation — uniform full-span spacing between logo and CTA */}
          <nav
            className="hidden lg:flex flex-1 items-center justify-evenly px-3 xl:px-6 tx-nav-fluid uppercase tracking-[0.17em] text-[#c7d2df]"
            aria-label="Primary"
          >
            {[
              { label: 'Home', to: '/' },
              { label: 'About', to: '/about' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                data-active={isActive(item.to) ? 'true' : 'false'}
                className={`tx-nav-link py-2 whitespace-nowrap transition-colors ${
                  isActive(item.to)
                    ? 'text-[var(--copper-soft)]'
                    : 'hover:text-[var(--copper-soft)]'
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Services Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                aria-expanded={servicesOpen}
                data-active={isActive('/services') ? 'true' : 'false'}
                className={`tx-nav-link inline-flex items-center gap-1 py-2 whitespace-nowrap uppercase tracking-[0.17em] transition-colors cursor-pointer ${
                  isActive('/services')
                    ? 'text-[var(--copper-soft)]'
                    : 'hover:text-[var(--copper-soft)]'
                }`}
              >
                Services
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {servicesOpen && (
                <div className="absolute left-0 top-full mt-2 w-64 rounded-2xl bg-[var(--navy)] border border-[#e6ad78]/25 shadow-2xl p-2 text-left">
                  <Link
                    to="/services"
                    className="block px-3.5 py-2.5 rounded-xl text-[12px] tracking-[0.1em] text-[var(--copper-soft)] hover:bg-white/[0.06] transition-colors border-b border-white/10 mb-1"
                  >
                    All Services →
                  </Link>
                  {SERVICE_SLUGS.map((slug) => (
                    <Link
                      key={slug}
                      to={`/services/${slug}`}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[12.5px] normal-case tracking-normal text-[#d8e1ea] hover:bg-white/[0.06] hover:text-white transition-colors"
                    >
                      <span>{SERVICE_PAGES[slug].title}</span>
                      <span className="tx-mono text-[10px] text-[var(--copper-soft)]">
                        {SERVICE_PAGES[slug].num}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {[
              { label: 'Our Team', to: '/team' },
              { label: 'Industries', to: '/industries' },
              { label: 'Insights', to: '/insights' },
              { label: 'Contact', to: '/contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                data-active={isActive(item.to) ? 'true' : 'false'}
                className={`tx-nav-link py-2 whitespace-nowrap transition-colors ${
                  isActive(item.to)
                    ? 'text-[var(--copper-soft)]'
                    : 'hover:text-[var(--copper-soft)]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 min-[360px]:gap-2 sm:gap-2.5 shrink-0">
            <Link
              to="/contact"
              className="tx-btn-copper !min-h-[40px] sm:!min-h-[44px] !px-2.5 min-[380px]:!px-3.5 sm:!px-5 !py-2 !text-[9.5px] min-[380px]:!text-[10.5px] sm:!text-[11px] !tracking-[0.06em] min-[380px]:!tracking-[0.1em]"
            >
              Consult Now
            </Link>
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              className="lg:hidden w-10 h-10 min-[360px]:w-11 min-[360px]:h-11 rounded-full border border-[#e6ad78]/35 text-[var(--paper)] inline-flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <Menu size={19} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`fixed inset-0 z-[100] bg-[#061220]/60 backdrop-blur-sm transition-opacity duration-250 lg:hidden ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Slide-Out Drawer */}
      <aside
        ref={drawerRef}
        aria-label="Mobile Navigation"
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
        className={`tx-drawer-safe fixed top-0 right-0 h-[100dvh] z-[110] w-[min(328px,88vw)] bg-[var(--navy)] text-[var(--paper)] border-l border-[#e6ad78]/20 shadow-2xl pl-5 flex flex-col justify-between transition-transform duration-300 ease-[var(--ease-editorial)] overscroll-contain lg:hidden ${
          drawerOpen ? 'translate-x-0 visible' : 'translate-x-full invisible'
        }`}
      >
        <div className="flex flex-col min-h-0">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <BrandMark size={44} />
              <span className="tx-serif text-lg tracking-[0.08em]">TAXPERTS</span>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              className="w-11 h-11 rounded-full border border-white/20 inline-flex items-center justify-center hover:bg-white/10 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="flex flex-col py-2 overflow-y-auto overscroll-contain">
            {[
              { label: 'Home', to: '/', num: '01' },
              { label: 'About & Story', to: '/about', num: '02' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center justify-between py-3.5 min-h-[50px] border-b border-white/[0.08] tx-serif text-[20px] transition-colors ${
                  isActive(item.to) ? 'text-[var(--copper-soft)]' : 'hover:text-[var(--copper-soft)]'
                }`}
              >
                <span>{item.label}</span>
                <span className="tx-mono text-[11px] text-[var(--copper-soft)]">{item.num}</span>
              </Link>
            ))}

            {/* Expandable Services group */}
            <div className="border-b border-white/[0.08]">
              <button
                type="button"
                onClick={toggleDrawerServices}
                aria-expanded={drawerServicesOpen}
                className={`w-full flex items-center justify-between py-3.5 min-h-[50px] tx-serif text-[20px] transition-colors cursor-pointer ${
                  isActive('/services') ? 'text-[var(--copper-soft)]' : 'hover:text-[var(--copper-soft)]'
                }`}
              >
                <span>Our Services</span>
                <span className="inline-flex items-center gap-2 text-[var(--copper-soft)]">
                  <span className="tx-mono text-[11px]">03</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${drawerServicesOpen ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>
              {drawerServicesOpen && (
                <div className="pb-3 pl-2 space-y-1">
                  <Link
                    to="/services"
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-white/[0.05] text-[13px] font-semibold text-[var(--copper-soft)]"
                  >
                    <span>All 6 Practices</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  {SERVICE_SLUGS.map((slug) => (
                    <Link
                      key={slug}
                      to={`/services/${slug}`}
                      className="flex items-center justify-between py-2.5 px-3 rounded-xl text-[13.5px] text-[#d8e1ea] active:bg-white/[0.08]"
                    >
                      <span>{SERVICE_PAGES[slug].title}</span>
                      <span className="tx-mono text-[10px] text-[var(--copper-soft)]">
                        {SERVICE_PAGES[slug].num}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {[
              { label: 'Board & Team', to: '/team', num: '04' },
              { label: 'Industries', to: '/industries', num: '05' },
              { label: 'Insights', to: '/insights', num: '06' },
              { label: 'Contact', to: '/contact', num: '07' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center justify-between py-3.5 min-h-[50px] border-b border-white/[0.08] tx-serif text-[20px] transition-colors ${
                  isActive(item.to) ? 'text-[var(--copper-soft)]' : 'hover:text-[var(--copper-soft)]'
                }`}
              >
                <span>{item.label}</span>
                <span className="tx-mono text-[11px] text-[var(--copper-soft)]">{item.num}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="pt-4 space-y-2.5 border-t border-white/10">
          <Link to="/contact" className="tx-btn-copper w-full">
            Book a Consultation
          </Link>
          <div className="pt-1 space-y-0.5">
            {CONTACT_INFO.phones.map((p) => (
              <a
                key={p.href}
                href={p.href}
                className="tx-mono flex items-center gap-2 text-[13px] text-[var(--paper)] min-h-[38px] hover:text-[var(--copper-soft)]"
              >
                <Phone size={13} className="text-[var(--copper-soft)] shrink-0" />
                {p.display}
              </a>
            ))}
            <p className="text-[11.5px] text-[#9eb0c3] pt-0.5">Vadgaon Bk., Pune 411041</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Header;
