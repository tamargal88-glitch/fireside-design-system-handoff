function TopBar({ crumbs }) {
  return (
    <header className="ap-top">
      <div className="ap-top__crumbs">
        {crumbs.map((c, i) => (
          <React.Fragment key={c}>
            <span className={i === crumbs.length - 1 ? "ap-top__crumb is-current" : "ap-top__crumb"}>{c}</span>
            {i < crumbs.length - 1 && <span className="ap-top__sep">/</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="ap-top__search">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input placeholder="Search conversations, quotes, themes"/>
        <span className="ap-kbd">⌘K</span>
      </div>
      <div className="ap-top__actions">
        <button className="ap-iconbtn" title="Notifications">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
        </button>
        <button className="ap-iconbtn" title="Help">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        </button>
        <button className="ap-btn ap-btn--primary">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
          Start a conversation
        </button>
      </div>
    </header>
  );
}
window.TopBar = TopBar;
