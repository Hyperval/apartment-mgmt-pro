function ResidentCard({ resident, index }) {
  return (
    <div className="card" style={{ animationDelay: index * 0.07 + "s" }}>
      <div className="card-top">
        <span className="avatar">{resident.name.charAt(0)}</span>
        <div>
          <h3>{resident.name}</h3>
          <span className={"pill type-" + resident.type.toLowerCase()}>{resident.type}</span>
        </div>
      </div>
      <div className="card-row">
        <span className="card-label">Flat</span>
        <span className="card-value">{resident.flat}</span>
      </div>
      <div className="card-row">
        <span className="card-label">Phone</span>
        <span className="card-value">{resident.phone}</span>
      </div>
    </div>
  );
}

export default ResidentCard;
