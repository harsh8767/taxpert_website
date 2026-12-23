import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ServicesTabs from '../components/ServicesTabs';
import About from '../components/About';
import AboutMission from '../components/AboutMission';
import Services from '../components/Services';
import CTABanner from '../components/CTABanner';
import Secretarial from '../components/Secretarial';
import Team from '../components/Team';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { Reveal } from '../components/MotionPrimitives';

const Home = () => (
  <div className="min-h-screen bg-[var(--paper)] text-[var(--navy)]">
    <Header />
    <main id="main-content">
      <Hero />
      <ServicesTabs showStats />
      <About />
      <AboutMission />
      <Services showExhibitions />
      <CTABanner />
      <Secretarial />
      <Team />

      {/* Industries & Insights Editorial Doorways */}
      <section className="bg-[var(--paper-2)] border-b border-[var(--rule)] py-11 sm:py-16">
        <div className="tx-container grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <Reveal>
            <Link
              to="/industries"
              className="group block rounded-2xl bg-[var(--ivory)] border border-[var(--rule)] p-6 sm:p-8 hover:border-[var(--copper)] transition-colors"
            >
              <span className="tx-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--copper-text)] font-bold">
                Industries · Coming Soon
              </span>
              <h3 className="tx-serif text-2xl text-[var(--navy)] mt-2 mb-2 group-hover:text-[var(--copper-text)] transition-colors">
                Industries We Serve
              </h3>
              <p className="text-[13.5px] text-[var(--slate)] leading-relaxed mb-4">
                Dedicated sector advisory guides for real estate, startups, MSMEs &amp;
                established enterprises.
              </p>
              <span className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] font-semibold text-[var(--navy)] group-hover:text-[var(--copper-text)]">
                Explore <ArrowRight size={14} />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={90}>
            <Link
              to="/insights"
              className="group block rounded-2xl bg-[var(--ivory)] border border-[var(--rule)] p-6 sm:p-8 hover:border-[var(--copper)] transition-colors"
            >
              <span className="tx-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--copper-text)] font-bold">
                Insights · Coming Soon
              </span>
              <h3 className="tx-serif text-2xl text-[var(--navy)] mt-2 mb-2 group-hover:text-[var(--copper-text)] transition-colors">
                Insights &amp; Updates
              </h3>
              <p className="text-[13.5px] text-[var(--slate)] leading-relaxed mb-4">
                Timely GST, Direct Tax, MahaRERA updates, due-date calendars and industry
                commentary.
              </p>
              <span className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.14em] font-semibold text-[var(--navy)] group-hover:text-[var(--copper-text)]">
                Read More <ArrowRight size={14} />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <Contact />
    </main>
    <Footer />
  </div>
);

export default Home;
