import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from './MotionPrimitives';
import ResponsivePicture from './ResponsivePicture';
import { FEATURE_EXHIBITIONS } from '../data/siteData';
import { SERVICE_PAGES, SERVICE_SLUGS } from '../data/servicePages';

const Services = ({ showExhibitions = true }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [switching, setSwitching] = useState(false);
  const [pillStyle, setPillStyle] = useState({ width: 0, left: 0 });
  const btnRefs = useRef([]);
  const scrollerRef = useRef(null);
  const explorerRef = useRef(null);

  const measurePill = useCallback((idx) => {
    const btn = btnRefs.current[idx];
    if (!btn) return;
    setPillStyle({ width: btn.offsetWidth, left: btn.offsetLeft });
  }, []);

  const scrollTabIntoStrip = useCallback((idx) => {
    const scroller = scrollerRef.current;
    const btn = btnRefs.current[idx];
    if (!scroller || !btn) return;
    const targetLeft = btn.offsetLeft - scroller.clientWidth / 2 + btn.offsetWidth / 2;
    scroller.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => measurePill(activeIdx));
    const onResize = () => measurePill(activeIdx);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('resize', onResize);
    };
  }, [activeIdx, measurePill]);

  const selectTab = (idx) => {
    scrollTabIntoStrip(idx);
    if (idx === activeIdx) return;
    setSwitching(true);
    setTimeout(() => {
      setActiveIdx(idx);
      setSwitching(false);
    }, 130);
  };

  const jumpToPractice = (idx) => {
    selectTab(idx);
    explorerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeSlug = SERVICE_SLUGS[activeIdx];
  const activeService = SERVICE_PAGES[activeSlug];

  return (
    <section
      id="services"
      className="tx-section-pad bg-[var(--paper)] border-b border-[var(--rule)]"
    >
      <div className="tx-container tx-cq">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <p className="tx-kicker mb-4">What We Offer · All 6 Practices</p>
            <h2 className="tx-display tx-section-title text-[var(--navy)]">
              Complete Financial &amp;{' '}
              <em className="italic text-[var(--copper-text)]">Business</em> Support.
            </h2>
          </div>
          <p className="text-[14px] text-[var(--slate)] max-w-xs leading-relaxed">
            Click any practice card or glide across the index below to inspect every service
            deliverable.
          </p>
        </Reveal>

        {/* Staggered Exhibition Gallery (container-query responsive) */}
        {showExhibitions && (
          <div className="tx-exhibit-grid tx-cq-exhibit grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 mb-10 sm:mb-16">
            {FEATURE_EXHIBITIONS.map((card, i) => (
              <Reveal key={card.slug} delay={i * 90} className="tx-exhibit-card">
                <button
                  type="button"
                  onClick={() => jumpToPractice(card.tabIndex)}
                  className={`group w-full text-left cursor-pointer ${
                    card.stagger ? 'tx-cq-exhibit-stagger md:mt-10' : ''
                  }`}
                >
                  <div
                    className={`tx-exhibit-frame tx-ratio-service p-2 border border-[var(--rule)] bg-[var(--paper)] ${
                      card.arched ? 'rounded-t-[150px] rounded-b-[6px]' : 'rounded-[6px]'
                    }`}
                  >
                    <div
                      className={`tx-arch-clip w-full h-full overflow-hidden ${
                        card.arched ? 'rounded-t-[142px] rounded-b-[2px]' : 'rounded-[2px]'
                      }`}
                    >
                      <ResponsivePicture
                        asset={card.asset}
                        sizes="(max-width: 767px) 92vw, (max-width: 1200px) 32vw, 480px"
                        alt={card.alt}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className="pt-4 px-0.5">
                    <div className="flex items-baseline justify-between border-b border-[var(--rule)] pb-2 mb-2.5">
                      <h3 className="tx-serif text-[21px] text-[var(--navy)] group-hover:text-[var(--copper-text)] transition-colors">
                        {card.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 tx-serif italic text-[19px] text-[var(--copper-text)]">
                        {card.num}
                        <span className="tx-exhibit-arrow text-[15px] not-italic" aria-hidden="true">→</span>
                      </span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[var(--slate)]">
                      {card.description}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        )}

        {/* Scroll-safe Sliding Pill Directory (All 6 Services & 29+ Deliverables) */}
        <div
          ref={explorerRef}
          className={showExhibitions ? 'pt-8 sm:pt-11 border-t border-[var(--rule)] scroll-mt-24' : ''}
        >
          <p className="tx-kicker tx-kicker--static mb-4 sm:mb-5">Full Service Directory · 29+ Deliverables</p>

          <div className="relative mb-5 sm:mb-6 -mx-4 sm:mx-0">
            <div ref={scrollerRef} className="overflow-x-auto tx-no-scrollbar pb-1 px-4 pr-10 sm:px-0 sm:pr-0">
              <div
                className="relative inline-flex p-1.5 rounded-full bg-[var(--paper-2)] border border-[var(--rule)] whitespace-nowrap"
                role="tablist"
                aria-label="Practice areas"
              >
                <div
                  className="absolute top-1.5 bottom-1.5 left-0 rounded-full bg-[var(--navy)] transition-all duration-300 ease-[var(--ease-editorial)] pointer-events-none"
                  style={{
                    width: `${pillStyle.width}px`,
                    transform: `translateX(${pillStyle.left}px)`,
                  }}
                  aria-hidden="true"
                />
                {SERVICE_SLUGS.map((slug, idx) => (
                  <button
                    key={slug}
                    ref={(el) => {
                      btnRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIdx}
                    onClick={() => selectTab(idx)}
                    className={`relative z-10 px-4 sm:px-5 py-2.5 min-h-[44px] sm:min-h-[40px] rounded-full text-[12.5px] font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                      idx === activeIdx
                        ? 'text-[var(--paper)]'
                        : 'text-[var(--slate)] hover:text-[var(--navy)]'
                    }`}
                  >
                    {SERVICE_PAGES[slug].shortLabel}
                  </button>
                ))}
              </div>
            </div>
            {/* Mobile scroll affordance fade */}
            <div
              className="md:hidden pointer-events-none absolute top-0 right-0 bottom-1 w-10"
              style={{ background: 'linear-gradient(to left, var(--paper), transparent)' }}
              aria-hidden="true"
            />
          </div>

          <div
            className={`rounded-[20px] bg-[var(--ivory)] border border-[var(--rule)] p-5 sm:p-9 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6 sm:gap-8 lg:gap-10 items-start transition-all duration-200 ${
              switching ? 'opacity-0 translate-y-1.5' : 'opacity-100 translate-y-0'
            }`}
          >
            <div>
              <div className="tx-serif italic text-[17px] sm:text-[18px] text-[var(--copper-text)]">
                Practice {activeService.num}
              </div>
              <h3 className="tx-serif text-[1.65rem] sm:text-[2rem] text-[var(--navy)] leading-[1.12] mt-1.5 mb-2.5 sm:mb-3">
                {activeService.title}
              </h3>
              <p className="text-[14px] sm:text-[14.5px] leading-[1.68] sm:leading-[1.7] text-[var(--slate)] mb-5 sm:mb-6">
                {activeService.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link to={`/services/${activeSlug}`} className="tx-link-hair min-h-[40px] inline-flex items-center">
                  View Full Page <ArrowRight size={14} />
                </Link>
                <Link
                  to="/contact"
                  className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[var(--slate)] hover:text-[var(--navy)] transition-colors min-h-[40px] inline-flex items-center"
                >
                  Book Consultation
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeService.items.map((item) => (
                <div
                  key={item}
                  className="tx-chip-hover rounded-xl bg-[var(--paper)] border border-[var(--rule)] px-4 py-3.5 text-[13px] text-[var(--navy)] flex items-start gap-2.5 leading-snug"
                >
                  <Check size={15} className="text-[var(--copper-text)] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
