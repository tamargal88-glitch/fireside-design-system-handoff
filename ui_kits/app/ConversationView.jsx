function ConversationView({ conversation }) {
  return (
    <div className="ap-conv">
      <div className="ap-conv__head">
        <div className="ap-avatar"></div>
        <div>
          <div className="ap-conv__name">{conversation.name}</div>
          <div className="ap-conv__meta">{conversation.meta}</div>
        </div>
        <div className="ap-conv__live"><span className="ap-status__dot"></span> Live · 04:31 elapsed</div>
      </div>
      <div className="ap-conv__body">
        {conversation.turns.map((t, i) => (
          <div key={i} className={"ap-turn ap-turn--" + t.who}>
            <div className="ap-turn__bubble">
              {t.text}
              {t.tags && (
                <div className="ap-turn__tags">
                  {t.tags.map(tag => <span key={tag} className="ap-tag">{tag}</span>)}
                </div>
              )}
            </div>
            <div className="ap-turn__meta">{t.who === "us" ? "Fireside" : conversation.name.split(" ")[0]} · {t.t}</div>
          </div>
        ))}
        <div className="ap-typing"><span></span><span></span><span></span> Maya is talking…</div>
      </div>
    </div>
  );
}
window.ConversationView = ConversationView;
