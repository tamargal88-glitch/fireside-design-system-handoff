function FeatureRow({ flip, eyebrow, title, body, accent }) {
  return (
    <section className={"fs-feature " + (flip ? "fs-feature--flip" : "")}>
      <div className="fs-feature__copy">
        <div className="fs-eyebrow">{eyebrow}</div>
        <h2 className="fs-h2">{title}</h2>
        <p className="fs-body">{body}</p>
        <a className="fs-arrow-link" href="#">{accent} <span>→</span></a>
      </div>
      <div className="fs-feature__art">
        <div className="fs-feature__panel">
          <div className="fs-conv">
            <div className="fs-conv__msg fs-conv__msg--them">
              "I almost reordered, but the box took a week. By then I'd grabbed something at the store."
              <div className="fs-conv__meta">Maya · 04:12</div>
            </div>
            <div className="fs-conv__msg fs-conv__msg--us">
              And what would have changed it for you?
            </div>
            <div className="fs-conv__msg fs-conv__msg--them">
              "Honestly? Two-day shipping. That's the whole thing."
              <div className="fs-conv__meta">Maya · 04:31</div>
            </div>
          </div>
          <div className="fs-conv__pill"><span className="fs-dot"></span> Live · 23 talking now</div>
        </div>
      </div>
    </section>
  );
}
window.FeatureRow = FeatureRow;
