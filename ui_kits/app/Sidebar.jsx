function Sidebar({ active, onNav }) {
  const items = [
    { id: "studies",     icon: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", label: "Conversations" },
    { id: "library",     icon: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z", label: "Insights library" },
    { id: "audiences",   icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75", label: "Audiences" },
    { id: "templates",   icon: "M3 9h18M3 15h18M9 3v18M15 3v18", label: "Templates" },
    { id: "settings",    icon: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33", label: "Settings" },
  ];
  return (
    <aside className="ap-side">
      <div className="ap-side__brand">
        <img src="../../assets/fireside-icon.png" alt="" className="ap-side__mark"/>
        <div>
          <div className="ap-side__org">Northwind</div>
          <div className="ap-side__plan">Studio plan</div>
        </div>
        <button className="ap-side__chev" aria-label="Switch workspace">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
      </div>

      <button className="ap-side__new">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
        New conversation
      </button>

      <nav className="ap-side__nav">
        {items.map(it => (
          <button key={it.id} className={"ap-side__item " + (active === it.id ? "is-active" : "")} onClick={() => onNav?.(it.id)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d={it.icon}/>
            </svg>
            <span>{it.label}</span>
          </button>
        ))}
      </nav>

      <div className="ap-side__foot">
        <div className="ap-avatar ap-avatar--sm"></div>
        <div>
          <div className="ap-side__name">Priya Shah</div>
          <div className="ap-side__role">VP Brand</div>
        </div>
      </div>
    </aside>
  );
}
window.Sidebar = Sidebar;
