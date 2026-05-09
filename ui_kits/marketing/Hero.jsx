function Hero() {
  return (
    <section className="fs-hero">
      <div className="fs-hero__blob fs-hero__blob--a"></div>
      <div className="fs-hero__blob fs-hero__blob--b"></div>
      <div className="fs-hero__blob fs-hero__blob--c"></div>
      <div className="fs-hero__inner">
        <div className="fs-eyebrow">Conversational research</div>
        <h1 className="fs-display">
          Warm conversations at <span className="fs-ember">scale</span>.
        </h1>
        <p className="fs-lead">
          You bring the question. We deliver the answer - in days, not quarters.
          Real dialogue with the people who matter, summarized into the decision you can ship on.
        </p>
        <div className="fs-hero__ctas">
          <button className="fs-btn fs-btn--primary fs-btn--lg">Start a conversation</button>
          <button className="fs-btn fs-btn--ghost fs-btn--lg">See how it works</button>
        </div>
        <div className="fs-hero__trust">
          <span className="fs-dot"></span>
          <span>Trusted with brand decisions at 40+ studios and consumer brands</span>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
