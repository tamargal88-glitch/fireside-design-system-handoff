function QuoteCard() {
  return (
    <section className="fs-quote">
      <div className="fs-quote__mark">"</div>
      <blockquote className="fs-quote__text">
        We replaced six weeks of survey work with a Friday afternoon of real conversation.
        I knew what to ship by Monday.
      </blockquote>
      <div className="fs-quote__by">
        <div className="fs-avatar"></div>
        <div>
          <div className="fs-quote__name">Priya Shah</div>
          <div className="fs-quote__role">VP Brand, Northwind</div>
        </div>
      </div>
    </section>
  );
}
window.QuoteCard = QuoteCard;
