import { Briefcase, Building, ClipboardCheck, FileText, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { KpiCounter, Reveal } from './MotionPrimitives';
import { STATS } from '../data/siteData';

const PILLARS = [
  { icon: FileText, label: 'Direct Tax & ITR', to: '/services/direct-tax-itr' },
  { icon: Layers, label: 'GST & Indirect Tax', to: '/services/gst-indirect-tax' },
  { icon: Building, label: 'MahaRERA', to: '/services/maharera-services' },
  { icon: ClipboardCheck, label: 'Audit & Assurance', to: '/services/audit-assurance' },
  { icon: Briefcase, label: 'Corporate Compliance', to: '/services/corporate-secretarial' },
];

const ServicesTabs = ({ showStats = true }) => (
  <div className="bg-[var(--ivory)] border-b border-[var(--rule)]">
    {showStats && (
      <section className="tx-container py-7 sm:py-11 border-b border-[var(--rule)]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-0 lg:gap-y-7">
          {STATS.map((s, idx) => (
            <Reveal
              key={s.label}
              delay={idx * 70}
              className={`px-3 sm:px-6 ${
                idx < 2 ? 'pb-5 lg:pb-0' : 'pt-5 border-t border-[var(--rule)] lg:border-t-0 lg:pt-0'
              } ${
                idx % 2 === 0 ? 'border-l-0 pl-1 pr-3 sm:pl-6' : 'border-l border-[var(--rule)] pl-4 pr-1 sm:px-6'
              } ${idx > 0 ? 'lg:border-l lg:border-[var(--rule)]' : 'lg:border-l-0 lg:pl-0'}`}
            >
              <div className="tx-serif tx-kpi-num leading-none text-[var(--navy)]">
                <KpiCounter target={s.value} format={s.format} />
                {s.suffix}
                <sup
                  className="text-[var(--copper)]/85 text-[0.34em] ml-1.5 relative -top-[0.85em]"
                  aria-hidden="true"
                >
                  ✳
                </sup>
              </div>
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[var(--slate)] mt-2.5 text-balance">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    )}

    <section className="tx-container py-4 sm:py-6">
      <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 sm:gap-6">
        {PILLARS.map((tab) => {
          const Icon = tab.icon;
          return (
            <Link
              key={tab.label}
              to={tab.to}
              className="group inline-flex items-center gap-2 sm:gap-2.5 text-[12px] sm:text-[14px] font-semibold text-[var(--navy)] hover:text-[var(--copper-text)] transition-colors min-h-[40px] sm:min-h-0 px-3.5 py-2 sm:p-0 sm:py-1 rounded-full sm:rounded-none bg-[var(--paper)] sm:bg-transparent border border-[var(--rule)] sm:border-0"
            >
              <Icon
                size={16}
                className="text-[var(--copper)] group-hover:scale-110 transition-transform shrink-0 sm:w-[18px] sm:h-[18px]"
              />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </section>
  </div>
);

export default ServicesTabs;
