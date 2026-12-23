import { Reveal } from './MotionPrimitives';
import ResponsivePicture from './ResponsivePicture';
import { TEAM_MEMBERS } from '../data/siteData';

const Team = () => (
  <section
    id="team"
    className="tx-section-pad relative overflow-hidden bg-[var(--paper)] border-b border-[var(--rule)]"
  >
    <div className="relative z-10 tx-container tx-cq">
      <span className="tx-watermark left-2 lg:left-8 -top-7 sm:-top-12" aria-hidden="true">
        People
      </span>
      <Reveal className="relative z-10 max-w-2xl mb-8 sm:mb-11">
        <p className="tx-kicker mb-4">Board of Directors &amp; Experts</p>
        <h2 className="tx-display tx-section-title text-[var(--navy)]">
          Meet the minds behind{' '}
          <em className="italic text-[var(--copper-text)]">TAXPERTS.</em>
        </h2>
        <p className="text-[14.5px] sm:text-[15px] text-[var(--slate)] mt-3 leading-relaxed">
          Led by qualified professionals with decades of combined experience in taxation,
          audit, compliance and business advisory.
        </p>
      </Reveal>

      <div className="tx-team-grid tx-cq-team tx-portrait-grid-2 relative z-10 grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-7 sm:gap-6 lg:gap-7">
        {TEAM_MEMBERS.map((member, idx) => (
          <Reveal
            key={member.name}
            delay={idx * 80}
            className="tx-team-card group lg:hover:-translate-y-1"
          >
            {/* Vaulted arch studio frame (native 3:4 matches studio portraits — zero cropping) */}
            <div className="tx-ratio-portrait p-1.5 sm:p-2 border border-[var(--rule)] bg-[var(--paper)] rounded-t-[170px] rounded-b-[10px] mb-3 sm:mb-4 transition-colors duration-300 group-hover:border-[var(--copper)]">
              {member.photo ? (
                <div className="tx-arch-clip relative w-full h-full rounded-t-[162px] rounded-b-[6px] overflow-hidden bg-[#0b1c30]">
                  <ResponsivePicture
                    asset={member.photo}
                    sizes="(max-width: 359px) 92vw, (max-width: 1023px) 46vw, 350px"
                    alt={`${member.name} — ${member.role}`}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-16"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(10, 27, 46, 0.42), transparent)',
                    }}
                    aria-hidden="true"
                  />
                </div>
              ) : (
                <div
                  className="w-full h-full rounded-t-[162px] rounded-b-[6px] flex flex-col items-center justify-center gap-2 sm:gap-3 p-3 sm:p-5 pt-6 sm:pt-8 text-center"
                  style={{
                    background: 'radial-gradient(circle at 50% 42%, #132c48 0%, #071423 100%)',
                  }}
                >
                  <div className="tx-monogram-ring w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-full border border-[#e6ad78]/60 flex items-center justify-center tx-serif text-[20px] sm:text-[25px] text-[var(--copper-soft)] shrink-0">
                    {member.initials}
                  </div>
                  <div className="tx-mono text-[8.5px] min-[380px]:text-[9px] sm:text-[10px] uppercase tracking-[0.1em] min-[380px]:tracking-[0.14em] sm:tracking-[0.18em] text-[#b9c9da] leading-snug min-h-[2.6em] flex items-start justify-center">
                    {member.credentials}
                  </div>
                </div>
              )}
            </div>

            <h3 className="tx-serif text-[16px] sm:text-[19px] text-[var(--navy)] leading-snug min-[360px]:min-h-[2.65em] sm:min-h-0">
              {member.name}
            </h3>
            <p className="text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.12em] sm:tracking-[0.16em] font-bold text-[var(--copper-text)] mt-1">
              {member.role}
            </p>
            <p className="tx-mono text-[10px] sm:text-[10.5px] text-[var(--slate)]/85 mt-0.5 mb-1.5 sm:mb-2">
              {member.credentials}
            </p>
            <p className="text-[12px] sm:text-[13px] leading-snug sm:leading-relaxed text-[var(--slate)]">
              {member.bio}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Team;
