import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from './MotionPrimitives';
import ResponsivePicture from './ResponsivePicture';
import { EDITORIAL_IMAGES } from '../data/siteData';

const About = () => (
  <section
    id="aboutUs"
    className="tx-section-pad relative overflow-hidden bg-[var(--paper)] border-b border-[var(--rule)]"
  >
    <div className="relative z-10 tx-container grid grid-cols-1 lg:grid-cols-[0.96fr_1.04fr] gap-9 sm:gap-12 lg:gap-16 xl:gap-20 items-center">
      <span className="tx-watermark right-2 lg:right-8 -top-7 sm:-top-12" aria-hidden="true">
        2010
      </span>
      {/* Staggered Nano Banana 3 Editorial Diptych (native 4:3 — zero cropping of advisors or ledger) */}
      <Reveal className="relative z-10 pb-1 sm:pb-4">
        <div className="w-[90%] sm:w-[86%] p-1.5 sm:p-2 border border-[var(--rule)] bg-[var(--paper)] rounded-t-[240px] rounded-b-[6px]">
          <div className="tx-ratio-about-primary tx-arch-clip w-full overflow-hidden rounded-t-[232px] rounded-b-[2px]">
            <ResponsivePicture
              asset={EDITORIAL_IMAGES.advisoryTeam}
              sizes="(max-width: 1023px) 84vw, 40vw"
              alt="TAXPERTS financial advisors reviewing bound reports beside arched windows"
              className="w-full h-full object-cover object-center"
              style={{ filter: 'sepia(0.1) contrast(1.04)' }}
            />
          </div>
        </div>
        <div className="relative z-10 w-[56%] sm:w-[52%] ml-auto -mt-11 sm:-mt-20 p-1.5 sm:p-2 border border-[var(--rule)] bg-[var(--paper)] rounded-[6px] shadow-xl">
          <div className="tx-ratio-about-secondary w-full overflow-hidden rounded-[2px]">
            <ResponsivePicture
              asset={EDITORIAL_IMAGES.auditStillLife}
              sizes="(max-width: 1023px) 52vw, 24vw"
              alt="Cream cotton-paper ledger, Oxford navy folio, and brushed copper fountain pen"
              className="w-full h-full object-cover object-center"
              style={{ filter: 'sepia(0.1) contrast(1.04)' }}
            />
          </div>
        </div>
      </Reveal>

      {/* Editorial Narrative */}
      <Reveal delay={100} className="relative z-10">
        <p className="tx-kicker mb-4">Since 2010 · About TAXPERTS</p>
        <h2 className="tx-display tx-section-title text-[var(--navy)] mb-6">
          We Are a Full-Service <em className="italic text-[var(--copper-text)]">Tax &amp; Advisory</em> Firm.
        </h2>

        <p className="tx-dropcap text-[15.5px] leading-[1.8] text-[var(--slate)] mb-4">
          TAXPERTS is a Pune-based professional firm offering a comprehensive range of
          services in taxation, audit, compliance and business advisory. We combine domain
          expertise with a practical, client-first approach to deliver solutions that are
          compliant, efficient and growth-oriented.
        </p>

        <p className="text-[15px] leading-[1.75] text-[var(--slate)]">
          Our team of qualified professionals brings decades of combined experience across
          direct tax, indirect tax, MahaRERA, audit, banking and corporate secretarial matters
          — ensuring that every client receives accurate, timely and strategic guidance.
        </p>

        <blockquote className="border-l-2 border-[var(--copper)] pl-5 py-1.5 my-6 tx-serif italic text-[19px] sm:text-[21px] leading-[1.45] text-[var(--navy)]">
          “As licensed tax &amp; compliance professionals, we understand the value of
          financial clarity and regulatory confidence.”
        </blockquote>

        <p className="text-[14.5px] leading-[1.72] text-[var(--slate)] mb-7">
          From startups to established enterprises, from individuals to real estate developers
          — TAXPERTS is your trusted partner at every stage of financial and business growth.
        </p>

        <Link to="/contact" className="tx-link-hair">
          Talk to an Expert <ArrowRight size={14} />
        </Link>
      </Reveal>
    </div>
  </section>
);

export default About;
