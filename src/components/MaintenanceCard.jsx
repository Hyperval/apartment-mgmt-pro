function MaintenanceCard({ request, onResolve, isResolved, index }) {
  return (
    <div
      className={isResolved ? "card card-resolved" : "card"}
      style={{ animationDelay: index * 0.07 + "s" }}
    >
      <div className="card-top card-top-between">
        <span className="flat-tag">Flat {request.flat}</span>
        <span className={"pill priority-" + request.priority.toLowerCase()}>{request.priority}</span>
      </div>
      <h3 className="issue-title">{request.issue}</h3>
      <p className="issue-date">Raised on {request.date}</p>
      <button
        className="btn btn-resolve"
        onClick={function () { onResolve(request); }}
        disabled={isResolved}
      >
        {isResolved ? "Resolved" : "Mark Resolved"}
      </button>
    </div>
  );
}

export default MaintenanceCard;
