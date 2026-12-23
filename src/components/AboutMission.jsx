import { Eye, Target } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

const AboutMission = () => (
  <section
    id="mission"
    className="tx-section-pad relative overflow-hidden bg-[var(--navy)] text-[var(--paper)] border-b border-white/10"
  >
    <div className="relative z-10 tx-container">
      <span
        className="tx-watermark tx-watermark--light left-2 lg:left-6 -bottom-10 sm:-bottom-24"
        aria-hidden="true"
      >
        Ethos
      </span>
      <Reveal className="relative z-10 max-w-2xl mb-8 sm:mb-10">
        <p className="tx-kicker tx-kicker--light mb-4">Our Mission &amp; Vision</p>
        <h2 className="tx-display tx-section-title">
          Discover the Core Principles That <em className="tx-italic-copper">Guide Us.</em>
        </h2>
      </Reveal>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <Reveal className="relative overflow-hidden rounded-2xl bg-white/[0.035] border border-[#e6ad78]/25 p-6 sm:p-9 flex flex-col hover:border-[var(--copper-soft)] transition-all duration-300 lg:hover:-translate-y-1">
          <span
            className="tx-serif italic text-[46px] leading-none text-[#e6ad78]/25 absolute right-6 top-4 pointer-events-none"
            aria-hidden="true"
          >
            01
          </span>
          <div className="inline-flex items-center gap-2 tx-mono text-[11px] uppercase tracking-[0.18em] text-[var(--copper-soft)] mb-3">
            <Eye size={15} />
            Looking Ahead
          </div>
          <h3 className="tx-serif text-[26px] font-normal text-[var(--paper)] mb-3">
            Our Vision
          </h3>
          <p className="text-[14.5px] leading-[1.72] text-[#c4d1de]">
            To be the most trusted financial and compliance partner for businesses and
            individuals across India — delivering clarity, confidence and growth at every
            stage of the journey.
          </p>
          <div className="mt-auto pt-6">
            <span className="block w-11 h-[1.5px] bg-[var(--copper-soft)]" />
          </div>
        </Reveal>

        <Reveal
          delay={100}
          className="relative overflow-hidden rounded-2xl bg-white/[0.035] border border-[#e6ad78]/25 p-6 sm:p-9 flex flex-col hover:border-[var(--copper-soft)] transition-all duration-300 lg:hover:-translate-y-1"
        >
          <span
            className="tx-serif italic text-[46px] leading-none text-[#e6ad78]/25 absolute right-6 top-4 pointer-events-none"
            aria-hidden="true"
          >
            02
          </span>
          <div className="inline-flex items-center gap-2 tx-mono text-[11px] uppercase tracking-[0.18em] text-[var(--copper-soft)] mb-3">
            <Target size={15} />
            Every Engagement
          </div>
          <h3 className="tx-serif text-[26px] font-normal text-[var(--paper)] mb-3">
            Our Mission
          </h3>
          <p className="text-[14.5px] leading-[1.72] text-[#c4d1de]">
            To provide accurate, timely and practical tax, audit and advisory solutions
            through a client-first approach — combining deep expertise with integrity and
            proactive compliance management.
          </p>
          <div className="mt-auto pt-6">
            <span className="block w-11 h-[1.5px] bg-[var(--copper-soft)]" />
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default AboutMission;
