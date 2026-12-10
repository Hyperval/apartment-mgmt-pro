function NoticeCard({ notice, index }) {
  var dateParts = notice.date.split(" ");

  return (
    <div className="card notice-card" style={{ animationDelay: index * 0.07 + "s" }}>
      <div className="date-box">
        <strong>{dateParts[0]}</strong>
        <span>{dateParts[1]}</span>
      </div>
      <div>
        <h3>{notice.title}</h3>
        <p className="notice-meta">Posted by {notice.posted_by}</p>
        <p className="notice-message">{notice.message}</p>
      </div>
    </div>
  );
}

export default NoticeCard;
