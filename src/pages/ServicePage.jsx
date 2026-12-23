import { ArrowRight, Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import CTABanner from '../components/CTABanner';
import Footer from '../components/Footer';
import { Reveal } from '../components/MotionPrimitives';
import { SERVICE_PAGES, SERVICE_SLUGS } from '../data/servicePages';

const ServicePage = () => {
  const { slug } = useParams();
  const service = SERVICE_PAGES[slug];

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--navy)]">
      <Header />
      <main id="main-content">
        {service ? (
          <>
            <PageHero
              eyebrow={`Practice ${service.num} · Our Services`}
              title={service.title}
              subtitle={service.subtitle}
              watermark={service.num}
            />

            <section className="bg-[var(--paper)] border-b border-[var(--rule)] py-12 sm:py-22">
              <div className="tx-container">
                <Reveal className="mb-8 sm:mb-10">
                  <p className="tx-kicker mb-3">Scope of Engagement</p>
                  <h2 className="tx-display tx-section-title text-[var(--navy)]">
                    What we <em className="italic text-[var(--copper-text)]">offer.</em>
                  </h2>
                  <p className="text-[14.5px] sm:text-[15px] text-[var(--slate)] mt-2.5">
                    Professional support tailored to your business requirements.
                  </p>
                </Reveal>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {service.items.map((item, idx) => (
                    <Reveal
                      key={item}
                      delay={idx * 45}
                      className="rounded-2xl bg-[var(--ivory)] border border-[var(--rule)] p-4 sm:p-6 flex items-start gap-3 sm:gap-3.5 hover:border-[var(--copper)] transition-colors"
                    >
                      <span className="w-7 h-7 rounded-full bg-[var(--paper-2)] border border-[var(--rule)] inline-flex items-center justify-center shrink-0">
                        <Check size={14} className="text-[var(--copper-text)]" />
                      </span>
                      <span className="text-[14px] sm:text-[14.5px] font-medium text-[var(--navy)] leading-snug">
                        {item}
                      </span>
                    </Reveal>
                  ))}
                </div>

                {/* Explore other services */}
                <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-[var(--rule)]">
                  <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-[var(--copper-text)] mb-4">
                    Explore Other Services
                  </p>
                  <div className="flex flex-wrap gap-2 sm:gap-2.5">
                    {SERVICE_SLUGS.filter((s) => s !== slug).map((s) => (
                      <Link
                        key={s}
                        to={`/services/${s}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--ivory)] border border-[var(--rule)] px-4 py-2.5 min-h-[42px] text-[12.5px] font-semibold text-[var(--navy)] hover:border-[var(--copper)] hover:text-[var(--copper-text)] transition-colors"
                      >
                        {SERVICE_PAGES[s].title}
                        <ArrowRight size={13} />
                      </Link>
                    ))}
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--navy)] text-[var(--paper)] px-4 py-2.5 min-h-[42px] text-[12.5px] font-semibold hover:bg-[var(--navy-2)] transition-colors"
                    >
                      All Services
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <section className="tx-container py-28 text-center">
            <h1 className="tx-display text-4xl text-[var(--navy)] mb-4">Service not found</h1>
            <p className="text-[var(--slate)] mb-8">
              The practice area you&apos;re looking for doesn&apos;t exist or has moved.
            </p>
            <Link to="/services" className="tx-btn-copper">
              Back to All Services
            </Link>
          </section>
        )}
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
};

export default ServicePage;
