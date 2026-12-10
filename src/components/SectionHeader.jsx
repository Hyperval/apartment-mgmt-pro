function SectionHeader({ number, title, subtitle }) {
  return (
    <div className="section-header">
      <span className="section-number">{number}</span>
      <div>
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">{subtitle}</p>
      </div>
    </div>
  );
}

export default SectionHeader;
