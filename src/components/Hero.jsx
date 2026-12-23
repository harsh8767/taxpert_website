import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import ResponsivePicture from './ResponsivePicture';
import { BRAND_ASSETS, HERO_SLIDES, TICKER_ITEMS } from '../data/siteData';

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [live, setLive] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [docHidden, setDocHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden
  );
  const swapTimerRef = useRef(null);
  const touchStartRef = useRef(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setLive(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const onVis = () => setDocHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const goTo = useCallback((nextIdx) => {
    setSwapping(true);
    if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
    swapTimerRef.current = setTimeout(() => {
      setCurrent((prev) => {
        const target = typeof nextIdx === 'function' ? nextIdx(prev) : nextIdx;
        return (target + HERO_SLIDES.length) % HERO_SLIDES.length;
      });
      setSwapping(false);
    }, 180);
  }, []);

  useEffect(() => () => {
    if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
  }, []);

  const isPaused = userPaused || hoverPaused || focusPaused || docHidden;

  // Gentle auto-advance every 7s; pauses on hover, focus, hidden tab, user toggle, or reduced motion
  useEffect(() => {
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || isPaused) return undefined;
    const timer = setInterval(() => {
      goTo((prev) => prev + 1);
    }, 7000);
    return () => clearInterval(timer);
  }, [goTo, isPaused]);

  const slide = HERO_SLIDES[current];
  const afterStartsWithDash = slide.line2After.startsWith('-');

  const handleTouchStart = (e) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goTo(dx < 0 ? current + 1 : current - 1);
    }
  };

  return (
    <>
      <section
        aria-roledescription="carousel"
        aria-label="TAXPERTS highlights"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocus={() => setFocusPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocusPaused(false);
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`tx-hero-section relative overflow-hidden touch-pan-y bg-[var(--navy)] text-[var(--paper)] ${
          live ? 'tx-hero-live' : ''
        }`}
      >
        {/* Soft copper ambient glow */}
        <div
          className="pointer-events-none absolute -right-20 -top-20 w-[340px] h-[340px] sm:w-[580px] sm:h-[580px] sm:-right-24 sm:-top-28 rounded-full blur-3xl opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(200,111,45,0.45) 0%, rgba(200,111,45,0.08) 45%, transparent 72%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 tx-container grid grid-cols-1 lg:grid-cols-[1.16fr_0.84fr] gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Watermark anchored directly to the content grid */}
          <span
            className="hidden sm:block tx-watermark tx-watermark--light left-2 lg:left-6 -bottom-16 lg:-bottom-20"
            aria-hidden="true"
          >
            {slide.watermark}
          </span>

          {/* Copy column */}
          <div className="relative z-10" aria-live={isPaused ? 'polite' : 'off'}>
            <span className="tx-mask tx-d1 mb-4 sm:mb-5">
              <span className="tx-kicker tx-kicker--light">{slide.eyebrow}</span>
            </span>

            <h1 className="tx-display tx-hero-title mb-4 sm:mb-5">
              <span className="tx-mask tx-d2">
                <span>{slide.line1}</span>
              </span>
              <span className="tx-mask tx-d3">
                <span>
                  {slide.line2Before}
                  <em className="tx-italic-copper">{slide.line2Em}</em>
                  <span className={afterStartsWithDash ? '-ml-[0.06em]' : ''}>
                    {slide.line2After}
                  </span>
                </span>
              </span>
            </h1>

            <p className="text-[0.98em] sm:text-[1em] leading-[1.68] sm:leading-[1.72] text-[#c4d1de] max-w-[60ch]">
              {slide.description}
            </p>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-6">
              <Link to={slide.ctaLink} className="tx-btn-copper w-full sm:w-auto">
                {slide.cta} <ArrowRight size={15} />
              </Link>
              <Link
                to={slide.secondaryLink}
                className="tx-link-hair tx-link-hair--light self-center sm:self-auto py-1"
              >
                {slide.secondaryCta}
              </Link>
            </div>

            {/* Slide controls */}
            <div className="mt-7 sm:mt-10 pt-4 sm:pt-5 border-t border-white/10 flex items-center flex-wrap gap-1.5 min-[360px]:gap-2 sm:gap-3 max-w-[620px]">
              <button
                type="button"
                onClick={() => goTo(current - 1)}
                aria-label="Previous slide"
                className="w-10 h-10 min-[360px]:w-11 min-[360px]:h-11 sm:w-10 sm:h-10 rounded-full border border-[#e6ad78]/40 inline-flex items-center justify-center text-[var(--paper)] hover:bg-[var(--copper-soft)] hover:text-[var(--navy)] transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => goTo(current + 1)}
                aria-label="Next slide"
                className="w-10 h-10 min-[360px]:w-11 min-[360px]:h-11 sm:w-10 sm:h-10 rounded-full border border-[#e6ad78]/40 inline-flex items-center justify-center text-[var(--paper)] hover:bg-[var(--copper-soft)] hover:text-[var(--navy)] transition-colors cursor-pointer shrink-0"
              >
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? 'Resume slideshow' : 'Pause slideshow'}
                aria-pressed={userPaused}
                className="w-10 h-10 min-[360px]:w-11 min-[360px]:h-11 sm:w-10 sm:h-10 rounded-full border border-white/20 inline-flex items-center justify-center text-[#d6e1ec] hover:border-[var(--copper-soft)] hover:text-[var(--copper-soft)] transition-colors cursor-pointer shrink-0"
              >
                {userPaused ? <Play size={14} /> : <Pause size={14} />}
              </button>

              <div className="flex items-center gap-0.5 min-[360px]:gap-1 sm:ml-1" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={idx === current}
                    aria-label={`Show slide ${idx + 1}`}
                    onClick={() => goTo(idx)}
                    className="min-h-[44px] px-1 inline-flex items-center cursor-pointer group"
                  >
                    <span
                      className={`block h-[3px] rounded-full transition-all duration-300 ${
                        idx === current
                          ? 'w-6 min-[360px]:w-9 sm:w-11 bg-[var(--copper-soft)]'
                          : 'w-3 min-[360px]:w-4 sm:w-5 bg-white/25 group-hover:bg-white/45'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <span className="tx-mono text-[10.5px] min-[360px]:text-[11px] tracking-[0.12em] min-[360px]:tracking-[0.14em] text-[var(--copper-soft)] ml-auto whitespace-nowrap">
                0{current + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>
          </div>

          {/* Vaulted Arch Visual Stage */}
          <div className="relative z-10 flex justify-center lg:justify-end">
            <div className="tx-hero-arch-wrap relative w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[510px] xl:max-w-[595px]">
              {/* Official Taxperts Medallion with Symmetric 360° Rotating Brass Ring */}
              <div className="absolute left-0 sm:-left-7 lg:-left-10 bottom-2 sm:bottom-6 z-20 w-[94px] h-[94px] sm:w-[144px] sm:h-[144px] flex items-center justify-center drop-shadow-2xl">
                <svg
                  className="tx-seal-spin absolute inset-0 w-full h-full"
                  viewBox="0 0 144 144"
                  overflow="visible"
                  textRendering="geometricPrecision"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="txSealCircle"
                      d="M 72,72 m -56,0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
                    />
                  </defs>
                  <circle
                    cx="72"
                    cy="72"
                    r="68"
                    fill="#0a1b2e"
                    fillOpacity="0.94"
                    stroke="#e6ad78"
                    strokeWidth="1.1"
                    strokeOpacity="0.82"
                  />
                  <text
                    fill="#e6ad78"
                    fontSize="8.4"
                    fontFamily="Fraunces Variable, Fraunces, Georgia, serif"
                    letterSpacing="2.4"
                  >
                    <textPath href="#txSealCircle" startOffset="25%" textAnchor="middle">
                      TAXPERTS · PUNE
                    </textPath>
                    <textPath href="#txSealCircle" startOffset="75%" textAnchor="middle">
                      SINCE 2010 · ADVISORY
                    </textPath>
                  </text>
                  <circle cx="16" cy="72" r="2" fill="#e6ad78" />
                  <circle cx="128" cy="72" r="2" fill="#e6ad78" />
                </svg>
                <ResponsivePicture
                  asset={BRAND_ASSETS.badge}
                  alt="TAXPERTS official circular emblem"
                  sizes="(max-width: 639px) 58px, 92px"
                  loading="eager"
                  pictureClassName="relative z-10 w-[58px] h-[58px] sm:w-[92px] sm:h-[92px] rounded-full overflow-hidden ring-1 ring-[#e6ad78]/65 block"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Double-bordered vaulted arch */}
              <div className="tx-ratio-hero w-full p-2.5 sm:p-3 border border-[#e6ad78]/45 rounded-t-[290px] rounded-b-[14px]">
                <div className="tx-arch-clip relative w-full h-full overflow-hidden rounded-t-[278px] rounded-b-[8px] bg-[#142a43]">
                  <ResponsivePicture
                    key={slide.asset.fallback}
                    asset={slide.asset}
                    alt={slide.alt}
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 460px, 565px"
                    loading="eager"
                    fetchPriority={current === 0 ? 'high' : 'auto'}
                    className={`w-full h-full object-cover transition-all duration-700 ease-[var(--ease-editorial)] ${
                      swapping ? 'opacity-20 scale-[1.04]' : 'opacity-100 scale-100'
                    }`}
                    style={{ filter: 'contrast(1.04) saturate(0.92)' }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(10,27,46,0.06) 0%, rgba(10,27,46,0.44) 100%)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Copper Ticker Ribbon */}
      <div className="tx-ribbon" aria-label="Practice highlights">
        <div className="tx-ribbon-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="opacity-70">✳</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default Hero;
