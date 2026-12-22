import Header from '../components/Header';
import PageHero from '../components/PageHero';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const ContactPage = () => (
  <div className="min-h-screen bg-[var(--paper)] text-[var(--navy)]">
    <Header />
    <main id="main-content">
      <PageHero
        eyebrow="Pune Advisory Desk"
        title="Contact"
        italicTitle="Us."
        subtitle="Reach our Wadgaon Bk, Pune office directly by phone, email, or WhatsApp consultation inquiry."
        watermark="Hello"
      />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default ContactPage;
