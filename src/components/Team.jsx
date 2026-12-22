import { Reveal } from './MotionPrimitives';
import ResponsivePicture from './ResponsivePicture';
import { TEAM_MEMBERS } from '../data/siteData';

const Team = () => (
  <section
    id="team"
    className="tx-section-pad relative overflow-hidden bg-[var(--paper)] border-b border-[var(--rule)]"
  >
    <div className="relative z-10 tx-container tx-cq">
      <span className="tx-watermark left-2 lg:left-8 -top-12" aria-hidden="true">
        People
      </span>
      <Reveal className="relative z-10 max-w-2xl mb-11">
        <p className="tx-kicker mb-4">Board of Directors &amp; Experts</p>
        <h2 className="tx-display tx-section-title text-[var(--navy)]">
          Meet the minds behind{' '}
          <em className="italic text-[var(--copper-text)]">TAXPERTS.</em>
        </h2>
        <p className="text-[15px] text-[var(--slate)] mt-3 leading-relaxed">
          Led by qualified professionals with decades of combined experience in taxation,
          audit, compliance and business advisory.
        </p>
      </Reveal>

      <div className="tx-cq-team tx-portrait-grid-2 relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
        {TEAM_MEMBERS.map((member, idx) => (
          <Reveal
            key={member.name}
            delay={idx * 80}
            className="group transition-transform duration-300 hover:-translate-y-1"
          >
            {/* Vaulted arch studio frame (native 3:4 matches studio portraits — zero cropping) */}
            <div className="tx-ratio-portrait p-2 border border-[var(--rule)] bg-[var(--paper)] rounded-t-[170px] rounded-b-[10px] mb-4 transition-colors duration-300 group-hover:border-[var(--copper)]">
              {member.photo ? (
                <div className="tx-arch-clip relative w-full h-full rounded-t-[162px] rounded-b-[6px] overflow-hidden bg-[#0b1c30]">
                  <ResponsivePicture
                    asset={member.photo}
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 350px"
                    alt={`${member.name} — ${member.role}`}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(10, 27, 46, 0.42), transparent)',
                    }}
                    aria-hidden="true"
                  />
                </div>
              ) : (
                <div
                  className="w-full h-full rounded-t-[162px] rounded-b-[6px] flex flex-col items-center justify-center gap-3 p-5 text-center"
                  style={{
                    background: 'radial-gradient(circle at 50% 42%, #132c48 0%, #071423 100%)',
                  }}
                >
                  <div className="w-[70px] h-[70px] rounded-full border border-[#e6ad78]/60 flex items-center justify-center tx-serif text-[25px] text-[var(--copper-soft)]">
                    {member.initials}
                  </div>
                  <div className="tx-mono text-[10px] uppercase tracking-[0.18em] text-[#b9c9da]">
                    {member.credentials}
                  </div>
                </div>
              )}
            </div>

            <h3 className="tx-serif text-[19px] text-[var(--navy)] leading-snug">
              {member.name}
            </h3>
            <p className="text-[10.5px] uppercase tracking-[0.16em] font-bold text-[var(--copper-text)] mt-1">
              {member.role}
            </p>
            <p className="tx-mono text-[10.5px] text-[var(--slate)]/85 mt-0.5 mb-2">
              {member.credentials}
            </p>
            <p className="text-[13px] leading-relaxed text-[var(--slate)]">
              {member.bio}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Team;
