import Header from '../components/Header';
import PageHero from '../components/PageHero';
import ServicesTabs from '../components/ServicesTabs';
import Services from '../components/Services';
import Secretarial from '../components/Secretarial';
import CTABanner from '../components/CTABanner';
import Footer from '../components/Footer';

const ServicesPage = () => (
  <div className="min-h-screen bg-[var(--paper)] text-[var(--navy)]">
    <Header />
    <main id="main-content">
      <PageHero
        eyebrow="What We Offer"
        title="Our"
        italicTitle="Services."
        subtitle="Complete Financial & Business Support — end-to-end professional services to keep your business compliant, efficient and growth-ready."
        watermark="Practice"
      />
      <ServicesTabs showStats={false} />
      <Services showExhibitions />
      <Secretarial />
      <CTABanner />
    </main>
    <Footer />
  </div>
);

export default ServicesPage;
