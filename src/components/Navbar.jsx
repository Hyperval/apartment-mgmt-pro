function Navbar({ totalResolved }) {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-mark">A</span>
          <span className="brand-name">ApartmentPro</span>
        </a>
        <ul className="nav-links">
          <li><a href="#residents">Residents</a></li>
          <li><a href="#maintenance">Maintenance</a></li>
          <li>
            <a href="#resolved">
              Resolved <span className="badge">{totalResolved}</span>
            </a>
          </li>
          <li><a href="#notices">Notices</a></li>
          <li><a href="#facilities">Facilities</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
