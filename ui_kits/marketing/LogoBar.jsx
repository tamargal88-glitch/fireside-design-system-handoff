function LogoBar() {
  const logos = ["NORTHWIND", "Ember Hill", "Studio Forty", "Maker & Co.", "Lighthouse", "Folksong"];
  return (
    <section className="fs-logobar">
      <div className="fs-logobar__label">Used by teams who actually ship</div>
      <div className="fs-logobar__row">
        {logos.map(l => <div key={l} className="fs-logobar__item">{l}</div>)}
      </div>
    </section>
  );
}
window.LogoBar = LogoBar;
