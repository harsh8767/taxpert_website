import Header from '../components/Header';
import PageHero from '../components/PageHero';
import About from '../components/About';
import AboutStory from '../components/AboutStory';
import AboutWhatWeDo from '../components/AboutWhatWeDo';
import AboutMission from '../components/AboutMission';
import ServicesTabs from '../components/ServicesTabs';
import CTABanner from '../components/CTABanner';
import Footer from '../components/Footer';

const AboutPage = () => (
  <div className="min-h-screen bg-[var(--paper)] text-[var(--navy)]">
    <Header />
    <main id="main-content">
      <PageHero
        eyebrow="Since 2010 · Pune"
        title="About"
        italicTitle="TAXPERTS."
        subtitle="A full-service taxation, audit, MahaRERA compliance, and business advisory firm built around calm precision and partner-led trust."
        watermark="Story"
      />
      <ServicesTabs showStats />
      <About />
      <AboutStory />
      <AboutWhatWeDo />
      <AboutMission />
      <CTABanner />
    </main>
    <Footer />
  </div>
);

export default AboutPage;
