import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Team from '../components/Team';
import CTABanner from '../components/CTABanner';
import Footer from '../components/Footer';

const TeamPage = () => (
  <div className="min-h-screen bg-[var(--paper)] text-[var(--navy)]">
    <Header />
    <main id="main-content">
      <PageHero
        eyebrow="Leadership"
        title="Our"
        italicTitle="Team."
        subtitle="Meet the Directors, Chartered Accountants, and Cost Accountants guiding TAXPERTS clients across India."
        watermark="Team"
      />
      <Team />
      <CTABanner />
    </main>
    <Footer />
  </div>
);

export default TeamPage;
