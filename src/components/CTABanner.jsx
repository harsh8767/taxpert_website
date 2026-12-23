import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from './MotionPrimitives';

const CTABanner = () => (
  <section className="relative overflow-hidden bg-[var(--navy)] text-[var(--paper)] py-12 sm:py-20">
    <div
      className="pointer-events-none absolute -right-16 -top-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl opacity-30"
      style={{
        background: 'radial-gradient(circle, rgba(200,111,45,0.5) 0%, transparent 70%)',
      }}
      aria-hidden="true"
    />
    <div className="relative z-10 tx-container">
      <Reveal className="flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-7">
        <div className="max-w-2xl">
          <p className="tx-kicker tx-kicker--light mb-3.5">Advisory Consultation</p>
          <h2 className="tx-display text-[1.8rem] sm:text-4xl lg:text-[2.65rem]">
            Let&apos;s make your next business decision a{' '}
            <em className="tx-italic-copper">confident one.</em>
          </h2>
        </div>
        <Link to="/contact" className="tx-btn-copper w-full sm:w-auto shrink-0">
          <Calendar size={16} />
          Book a Consultation
          <ArrowRight size={15} />
        </Link>
      </Reveal>
    </div>
  </section>
);

export default CTABanner;
