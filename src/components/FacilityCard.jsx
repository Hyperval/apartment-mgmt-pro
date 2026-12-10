function FacilityCard({ facility, index }) {
  var statusClass = "status-" + facility.status.toLowerCase().replace(/ /g, "-");

  return (
    <div className="card" style={{ animationDelay: index * 0.07 + "s" }}>
      <div className="card-top card-top-between">
        <h3>{facility.name}</h3>
        <span className={"pill " + statusClass}>{facility.status}</span>
      </div>
      <div className="card-row">
        <span className="card-label">Location</span>
        <span className="card-value">{facility.location}</span>
      </div>
      <div className="card-row">
        <span className="card-label">Timings</span>
        <span className="card-value">{facility.timings}</span>
      </div>
    </div>
  );
}

export default FacilityCard;
