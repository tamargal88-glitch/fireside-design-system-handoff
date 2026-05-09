function Composer({ onLaunch }) {
  const [q, setQ] = React.useState("Why did you stop reordering?");
  return (
    <div className="ap-composer">
      <div className="ap-composer__head">
        <div className="ap-composer__eyebrow">New conversation</div>
        <div className="ap-composer__hint">Sentence case. One question. Real and specific.</div>
      </div>
      <textarea
        className="ap-composer__field"
        rows={2}
        value={q}
        onChange={e => setQ(e.target.value)}
      />
      <div className="ap-composer__row">
        <div className="ap-composer__chips">
          <span className="ap-chip"><span className="ap-status__dot"></span> Lapsed customers · 90d</span>
          <span className="ap-chip">≈ 25 conversations</span>
          <span className="ap-chip">By Friday</span>
        </div>
        <button className="ap-btn ap-btn--primary" onClick={() => onLaunch?.(q)}>
          Send to Fireside
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  );
}
window.Composer = Composer;
