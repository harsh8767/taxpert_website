import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import ResponsivePicture from './ResponsivePicture';
import { BRAND_ASSETS, CONTACT_INFO } from '../data/siteData';

const Contact = () => {
  const [submittedMsg, setSubmittedMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const message = String(data.get('message') || '').trim();

    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      '',
      message,
    ]
      .filter((line) => line !== null)
      .join('\n');

    setSubmittedMsg(`Opening WhatsApp for ${name || 'your inquiry'}...`);
    window.open(
      `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setTimeout(() => setSubmittedMsg(''), 5000);
  };

  return (
    <section
      id="contact"
      className="tx-section-pad bg-[var(--paper)]"
    >
      <div className="tx-container grid grid-cols-1 lg:grid-cols-[0.86fr_1.14fr] gap-10 lg:gap-14 xl:gap-20 items-stretch">
        {/* Left info cards */}
        <Reveal className="space-y-4">
          <div className="mb-2">
            <p className="tx-kicker mb-3.5">Contact Us</p>
            <h2 className="tx-display tx-section-title text-[var(--navy)]">
              Get in <em className="italic text-[var(--copper-text)]">touch.</em>
            </h2>
            <p className="text-[15px] text-[var(--slate)] mt-3 leading-relaxed">
              Have questions? We&apos;d love to hear from you. Send us a message and connect
              directly with our Pune advisory desk.
            </p>
          </div>

          <div className="rounded-2xl bg-[var(--paper-2)] border border-[var(--rule)] p-4 flex items-center gap-3.5">
            <ResponsivePicture
              asset={BRAND_ASSETS.badge}
              sizes="48px"
              alt="TAXPERTS Pune emblem"
              pictureClassName="w-12 h-12 rounded-full overflow-hidden shrink-0 ring-2 ring-[#c86f2d]/35 block"
              className="w-full h-full object-cover"
            />
            <div className="min-w-0">
              <div className="tx-serif text-[16px] text-[var(--navy)] leading-tight">
                {CONTACT_INFO.firmName} {CONTACT_INFO.city}
              </div>
              <div className="text-[11.5px] text-[#047857] font-semibold flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
                Since {CONTACT_INFO.since} · Direct WhatsApp Desk
              </div>
            </div>
          </div>

          <div className="tx-card-hover rounded-2xl bg-[var(--ivory)] border border-[var(--rule)] p-5 flex items-start gap-3.5">
            <MapPin size={19} className="text-[var(--copper-text)] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[10.5px] uppercase tracking-[0.16em] font-bold text-[var(--copper-text)] mb-1">
                Office Address
              </h3>
              <a
                href={CONTACT_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13.5px] text-[var(--navy)] leading-relaxed hover:text-[var(--copper-text)] hover:underline underline-offset-4 transition-colors block"
              >
                {CONTACT_INFO.address}
              </a>
            </div>
          </div>

          <div className="tx-card-hover rounded-2xl bg-[var(--ivory)] border border-[var(--rule)] p-5 flex items-start gap-3.5">
            <Phone size={19} className="text-[var(--copper-text)] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[10.5px] uppercase tracking-[0.16em] font-bold text-[var(--copper-text)] mb-1">
                Direct Phone
              </h3>
              <div className="flex flex-col">
                {CONTACT_INFO.phones.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    className="tx-mono inline-flex items-center min-h-[40px] text-[14px] font-semibold text-[var(--navy)] hover:text-[var(--copper-text)] transition-colors"
                  >
                    {p.display}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="tx-card-hover rounded-2xl bg-[var(--ivory)] border border-[var(--rule)] p-5 flex items-start gap-3.5">
            <Mail size={19} className="text-[var(--copper-text)] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <h3 className="text-[10.5px] uppercase tracking-[0.16em] font-bold text-[var(--copper-text)] mb-1">
                Email &amp; Connect
              </h3>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-[13.5px] text-[var(--navy)] break-all hover:text-[var(--copper-text)] transition-colors inline-flex items-center min-h-[36px] mb-2"
              >
                {CONTACT_INFO.email}
              </a>
              <div className="flex items-center gap-2.5">
                {CONTACT_INFO.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-[var(--rule)] bg-[var(--paper)] inline-flex items-center justify-center text-[12px] font-bold text-[var(--navy)] hover:bg-[var(--navy)] hover:text-white hover:border-[var(--navy)] lg:hover:-translate-y-0.5 transition-all"
                  >
                    {s.short}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Oxford Navy WhatsApp form */}
        <Reveal delay={90} className="h-full">
          <form
            onSubmit={handleSubmit}
            className="h-full rounded-[22px] bg-[var(--navy)] text-[var(--paper)] border border-[#e6ad78]/20 p-5 sm:p-9 lg:p-10 flex flex-col justify-center gap-4 sm:gap-5 shadow-2xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-[11px] uppercase tracking-[0.14em] text-[#c7d4e2] mb-2"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  placeholder="Your Name"
                  className="w-full min-h-[48px] sm:min-h-[46px] rounded-xl bg-white/[0.06] border border-white/20 px-4 py-3 text-[16px] sm:text-[15px] text-white placeholder:text-[#8499b0] focus:outline-none focus:border-[var(--copper-soft)] transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-[11px] uppercase tracking-[0.14em] text-[#c7d4e2] mb-2"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  enterKeyHint="next"
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full min-h-[48px] sm:min-h-[46px] rounded-xl bg-white/[0.06] border border-white/20 px-4 py-3 text-[16px] sm:text-[15px] text-white placeholder:text-[#8499b0] focus:outline-none focus:border-[var(--copper-soft)] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-[11px] uppercase tracking-[0.14em] text-[#c7d4e2] mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                enterKeyHint="next"
                required
                placeholder="your@email.com"
                className="w-full min-h-[48px] sm:min-h-[46px] rounded-xl bg-white/[0.06] border border-white/20 px-4 py-3 text-[16px] sm:text-[15px] text-white placeholder:text-[#8499b0] focus:outline-none focus:border-[var(--copper-soft)] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-[11px] uppercase tracking-[0.14em] text-[#c7d4e2] mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                enterKeyHint="send"
                required
                placeholder="How can we help you? (GST, Direct Tax, MahaRERA, Audit, Finance...)"
                className="w-full rounded-xl bg-white/[0.06] border border-white/20 px-4 py-3 text-[16px] sm:text-[15px] text-white placeholder:text-[#8499b0] focus:outline-none focus:border-[var(--copper-soft)] transition-colors resize-y"
              />
            </div>

            <button type="submit" className="tx-btn-copper w-full cursor-pointer">
              <Send size={15} />
              Send Message via WhatsApp
            </button>
            {submittedMsg && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-2 rounded-xl border border-[#e6ad78]/40 bg-white/[0.08] px-4 py-3 text-[13px] text-[#f3e3cf]"
              >
                <CheckCircle2 size={16} className="text-[#34d399] shrink-0" />
                <span>
                  {submittedMsg} If WhatsApp didn&apos;t open, call{' '}
                  <a
                    href={CONTACT_INFO.phones[0].href}
                    className="tx-mono underline text-[var(--copper-soft)]"
                  >
                    {CONTACT_INFO.phones[0].display}
                  </a>
                  .
                </span>
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
