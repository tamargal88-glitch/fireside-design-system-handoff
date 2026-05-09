function Nav() {
  return (
    <nav className="fs-nav">
      <a className="fs-nav__brand" href="#">
        <img src="../../assets/fireside-logo-for-light.png" alt="Fireside"/>
      </a>
      <div className="fs-nav__links">
        <a href="#">Product</a>
        <a href="#">How it works</a>
        <a href="#">Customers</a>
        <a href="#">Pricing</a>
      </div>
      <div className="fs-nav__cta">
        <a className="fs-link-quiet" href="#">Sign in</a>
        <button className="fs-btn fs-btn--primary">Get a demo
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
      </div>
    </nav>
  );
}
window.Nav = Nav;
