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
      <section className="tx-container py-20 sm:py-24">
        <div className="rounded-[22px] bg-[var(--ivory)] border border-[var(--rule)] p-10 sm:p-14 text-center max-w-2xl mx-auto">
          <span className="tx-mono text-[11px] uppercase tracking-[0.2em] text-[var(--copper-text)] font-bold">
            Coming Soon
          </span>
          <h2 className="tx-display text-3xl sm:text-4xl text-[var(--navy)] mt-3 mb-4">
            Fresh regulatory commentary is on the way.
          </h2>
          <p className="text-[15px] text-[var(--slate)] leading-relaxed mb-8">
            Have an urgent question on a GST notice, ITR filing, or MahaRERA compliance
            update? Connect with our Pune desk directly.
          </p>
          <Link to="/contact" className="tx-btn-copper">
            Ask an Advisor
          </Link>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Insights;
