import { Reveal } from './MotionPrimitives';

const PRINCIPLES = [
  {
    num: '01',
    title: 'Precision First',
    body: 'Clean reconciliations, thorough statutory checks, and notice-ready documentation on every engagement.',
  },
  {
    num: '02',
    title: 'Direct Partner Access',
    body: 'Work directly with qualified Directors, Chartered Accountants, and Cost Accountants — never layers of handoffs.',
  },
  {
    num: '03',
    title: 'End-to-End Scope',
    body: 'From incorporation and MahaRERA approvals to GST, Direct Tax, statutory audits and project finance.',
  },
];

const AboutStory = () => (
  <section className="bg-[var(--paper-2)] border-b border-[var(--rule)] py-12 sm:py-20">
    <div className="tx-container">
      <Reveal className="max-w-2xl mb-8 sm:mb-10">
        <p className="tx-kicker mb-4">How We Work</p>
        <h2 className="tx-display tx-section-title text-[var(--navy)]">
          Built on <em className="italic text-[var(--copper-text)]">integrity</em>, clarity &amp; accountability.
        </h2>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {PRINCIPLES.map((p, idx) => (
          <Reveal
            key={p.num}
            delay={idx * 80}
            className="rounded-2xl bg-[var(--ivory)] border border-[var(--rule)] p-5 sm:p-7 hover:border-[var(--copper)] transition-colors"
          >
            <div className="tx-serif italic text-2xl text-[var(--copper-text)]">{p.num}</div>
            <h3 className="tx-serif text-xl text-[var(--navy)] mt-3 mb-2">{p.title}</h3>
            <p className="text-[14px] leading-relaxed text-[var(--slate)]">{p.body}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default AboutStory;
