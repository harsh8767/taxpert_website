import { Link } from 'react-router-dom';
import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';

const Insights = () => (
  <div className="min-h-screen bg-[var(--paper)] text-[var(--navy)]">
    <Header />
    <main id="main-content">
      <PageHero
        eyebrow="Journal"
        title="Insights &"
        italicTitle="Updates."
        subtitle="Latest GST, Direct Tax, MahaRERA updates, due-date calendars, and practical industry notes."
        watermark="Journal"
      />
      <section className="tx-container py-12 sm:py-24">
        <div className="rounded-[22px] bg-[var(--ivory)] border border-[var(--rule)] p-7 sm:p-14 text-center max-w-2xl mx-auto">
          <span className="tx-mono text-[11px] uppercase tracking-[0.2em] text-[var(--copper-text)] font-bold">
            Coming Soon
          </span>
          <h2 className="tx-display tx-section-title text-[var(--navy)] mt-3 mb-4">
            Fresh regulatory commentary is on the way.
          </h2>
          <p className="text-[14.5px] sm:text-[15px] text-[var(--slate)] leading-relaxed mb-7 sm:mb-8">
            Have an urgent question on a GST notice, ITR filing, or MahaRERA compliance
            update? Connect with our Pune desk directly.
          </p>
          <Link to="/contact" className="tx-btn-copper w-full sm:w-auto">
            Ask an Advisor
          </Link>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Insights;
