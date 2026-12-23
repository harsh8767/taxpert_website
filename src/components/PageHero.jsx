const PageHero = ({ eyebrow, title, italicTitle, subtitle, watermark }) => (
  <section className="relative overflow-hidden bg-[var(--navy)] text-[var(--paper)] border-b border-white/10 pt-11 pb-11 sm:pt-24 sm:pb-22">
    <div className="relative z-10 tx-container">
      {watermark && (
        <span
          className="tx-watermark tx-watermark--light -bottom-10 sm:-bottom-24 right-2 lg:right-8"
          aria-hidden="true"
        >
          {watermark}
        </span>
      )}
      {eyebrow && <p className="relative z-10 tx-kicker tx-kicker--light tx-kicker--static mb-4 sm:mb-5">{eyebrow}</p>}
      <h1 className="relative z-10 tx-display text-[2.15rem] sm:text-5xl lg:text-[3.75rem] max-w-3xl">
        {title}
        {italicTitle && (
          <>
            {' '}
            <em className="tx-italic-copper">{italicTitle}</em>
          </>
        )}
      </h1>
      {subtitle && (
        <p className="relative z-10 mt-5 text-[15.5px] leading-relaxed text-[#c4d1de] max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  </section>
);

export default PageHero;
