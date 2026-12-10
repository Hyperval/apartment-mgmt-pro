function Hero({ totalResidents, totalPending, totalFacilities, latestNotice }) {
  return (
    <header id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <span className="eyebrow">Apartment Management System</span>
          <h1>
            Your whole community, <em>in one calm place.</em>
          </h1>
          <p>
            Keep track of residents, follow up on maintenance requests, read
            notices and check facility timings without the paperwork.
          </p>
          <div className="hero-buttons">
            <a href="#maintenance" className="btn btn-light">View Requests</a>
            <a href="#residents" className="btn btn-outline">Browse Residents</a>
          </div>
        </div>

        <div className="glance">
          <p className="glance-label">Today at a glance</p>

          <div className="glance-row">
            <span>Open requests</span>
            <strong>{totalPending}</strong>
          </div>
          <div className="glance-row">
            <span>Residents</span>
            <strong>{totalResidents}</strong>
          </div>
          <div className="glance-row">
            <span>Facilities</span>
            <strong>{totalFacilities}</strong>
          </div>

          <div className="glance-notice">
            <span className="glance-notice-label">Latest notice</span>
            <p>{latestNotice ? latestNotice.title : "Loading..."}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
