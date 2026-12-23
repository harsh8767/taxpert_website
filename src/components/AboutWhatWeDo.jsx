import { ArrowRight, Briefcase, Building, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from './MotionPrimitives';

const CARDS = [
  {
    icon: FileText,
    label: 'DIRECT TAX',
    title: 'Direct Tax & ITR',
    description:
      'Comprehensive income tax planning, ITR filing, TDS compliance, assessments and representation for individuals, firms and corporates.',
    link: '/services/direct-tax-itr',
    tone: 'bg-[var(--navy)] text-[var(--paper)] border-[var(--navy-2)]',
    muted: 'text-[#c2cfdc]',
    accent: 'text-[var(--copper-soft)]',
  },
  {
    icon: Briefcase,
    label: 'INDIRECT TAX',
    title: 'GST & Indirect Tax',
    description:
      'End-to-end GST registration, return filing, reconciliation, refund claims, audit and advisory for businesses of all sizes.',
    link: '/services/gst-indirect-tax',
    tone: 'bg-[var(--ivory)] text-[var(--navy)] border-[var(--rule)]',
    muted: 'text-[var(--slate)]',
    accent: 'text-[var(--copper-text)]',
  },
  {
    icon: Building,
    label: 'REAL ESTATE',
    title: 'MahaRERA Services',
    description:
      'Project registration, ongoing RERA compliance, audit certifications and agent registrations for real estate developers.',
    link: '/services/maharera-services',
    tone: 'bg-gradient-to-br from-[#cf742e] to-[#a64f16] text-white border-transparent',
    muted: 'text-white/88',
    accent: 'text-[#fde7d3]',
  },
];

const AboutWhatWeDo = () => (
  <section className="bg-[var(--paper)] border-b border-[var(--rule)] py-12 sm:py-22">
    <div className="tx-container">
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
        <div>
          <p className="tx-kicker mb-3">Core Focus</p>
          <h2 className="tx-display tx-section-title text-[var(--navy)]">
            What We <em className="italic text-[var(--copper-text)]">Do.</em>
          </h2>
        </div>
        <Link to="/contact" className="tx-link-hair self-start sm:self-auto">
          Talk to an Expert <ArrowRight size={14} />
        </Link>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {CARDS.map((card, i) => {
          const Icon = card.icon;
          return (
            <Reveal
              key={card.title}
              delay={i * 80}
              className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between min-h-[210px] sm:min-h-[240px] transition-transform duration-300 lg:hover:-translate-y-1 ${card.tone}`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className={`tx-mono text-[11px] tracking-[0.16em] font-semibold ${card.accent}`}>
                    {card.label}
                  </span>
                  <Icon size={20} className={card.accent} />
                </div>
                <h3 className="tx-serif text-2xl font-normal mb-2.5">{card.title}</h3>
                <p className={`text-[13.5px] leading-relaxed ${card.muted}`}>
                  {card.description}
                </p>
              </div>
              <Link
                to={card.link}
                className={`mt-6 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.12em] ${card.accent} hover:underline`}
              >
                Learn More <ArrowRight size={14} />
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default AboutWhatWeDo;
