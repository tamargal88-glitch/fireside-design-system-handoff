function StudyCard({ study, onOpen }) {
  return (
    <button className="ap-study" onClick={onOpen}>
      <div className="ap-study__head">
        <span className={"ap-status ap-status--" + study.statusKind}>
          <span className="ap-status__dot"></span>
          {study.status}
        </span>
        <span className="ap-study__when">{study.when}</span>
      </div>
      <div className="ap-study__title">{study.title}</div>
      <div className="ap-study__sub">{study.audience}</div>
      <div className="ap-study__meta">
        <div>
          <div className="ap-study__num">{study.convos}</div>
          <div className="ap-study__lbl">conversations</div>
        </div>
        <div>
          <div className="ap-study__num">{study.minutes}</div>
          <div className="ap-study__lbl">avg minutes</div>
        </div>
        <div>
          <div className="ap-study__num">{study.themes}</div>
          <div className="ap-study__lbl">themes</div>
        </div>
      </div>
    </button>
  );
}
window.StudyCard = StudyCard;
