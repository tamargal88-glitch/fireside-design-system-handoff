function Insight({ insight }) {
  return (
    <div className="ap-insight">
      <div className="ap-insight__eyebrow">Insight · cited {insight.cited} times</div>
      <h3 className="ap-insight__title">{insight.title}</h3>
      <p className="ap-insight__body">{insight.body}</p>
      <div className="ap-insight__quotes">
        {insight.quotes.map((q, i) => (
          <div key={i} className="ap-quote">
            <div className="ap-quote__text">"{q.text}"</div>
            <div className="ap-quote__by">{q.by} · {q.context}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
window.Insight = Insight;
