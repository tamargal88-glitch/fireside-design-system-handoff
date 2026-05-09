function Footer() {
  const cols = [
    { title: "Product", items: ["How it works", "Pricing", "Security", "Changelog"] },
    { title: "Use cases", items: ["Brand decisions", "Pricing studies", "Concept tests", "Win/loss"] },
    { title: "Company", items: ["About", "Customers", "Careers", "Contact"] },
  ];
  return (
    <footer className="fs-footer">
      <div className="fs-footer__top">
        <div className="fs-footer__brand">
          <img src="../../assets/fireside-logo-for-dark.png" alt="Fireside"/>
          <p>Real conversations, with the people who matter.</p>
        </div>
        <div className="fs-footer__cols">
          {cols.map(c => (
            <div key={c.title}>
              <div className="fs-footer__h">{c.title}</div>
              {c.items.map(i => <a key={i} href="#">{i}</a>)}
            </div>
          ))}
        </div>
      </div>
      <div className="fs-footer__bot">
        <span>© 2026 Fireside Labs, Inc.</span>
        <span>Made with warmth in Brooklyn and Lisbon.</span>
      </div>
    </footer>
  );
}
window.Footer = Footer;
