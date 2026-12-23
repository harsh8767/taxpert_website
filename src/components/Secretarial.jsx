import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { SECRETARIAL_GROUPS } from '../data/siteData';

const Secretarial = () => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="compliances"
      className="tx-section-pad bg-[var(--paper-2)] border-b border-[var(--rule)]"
    >
      <div className="tx-container grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] gap-10 lg:gap-14 xl:gap-20 items-start">
        <Reveal className="lg:sticky lg:top-28">
          <p className="tx-kicker mb-4">Corporate Compliance</p>
          <h2 className="tx-display tx-section-title text-[var(--navy)]">
            Compliance &amp;{' '}
            <em className="italic text-[var(--copper-text)]">Secretarial.</em>
          </h2>
          <p className="text-[15px] leading-[1.72] text-[var(--slate)] mt-4 max-w-md">
            Complete MCA filings, statutory records and governance support for your company —
            expand any section to view every service covered.
          </p>
        </Reveal>

        <Reveal
          delay={90}
          className="rounded-[18px] bg-[var(--ivory)] border border-[var(--rule)] divide-y divide-[var(--rule)] overflow-hidden"
        >
          {SECRETARIAL_GROUPS.map((group, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={group.title}
                className="tx-acc-item"
                data-open={isOpen ? 'true' : 'false'}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="tx-acc-trigger w-full px-4 sm:px-6 py-4 min-h-[58px] sm:min-h-[60px] flex items-center justify-between gap-3 sm:gap-4 text-left hover:bg-[var(--paper-2)]/70 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                    <span className="tx-acc-num tx-serif italic text-[18px] sm:text-[19px] text-[var(--copper-text)] shrink-0">
                      {group.num}
                    </span>
                    <span className="tx-serif text-[16px] sm:text-[18px] text-[var(--navy)] leading-snug">
                      {group.title}
                    </span>
                  </span>
                  <Plus
                    size={20}
                    className="tx-acc-plus text-[var(--copper-text)] shrink-0"
                    aria-hidden="true"
                  />
                </button>
                <div className="tx-acc-body">
                  <div className="overflow-hidden">
                    <ul className="px-4 sm:pl-14 sm:pr-6 pb-5 pt-0.5 space-y-2.5 text-[13.5px] leading-relaxed text-[var(--slate)]">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-balance">
                          <span className="text-[var(--copper)] font-bold shrink-0">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};

export default Secretarial;
