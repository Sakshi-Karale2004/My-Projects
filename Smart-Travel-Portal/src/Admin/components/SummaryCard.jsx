
function SummaryCard({ title, count, icon, color }) {
  return (
    <div className="summary-card">

      <div
        className="summary-icon"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>

      <div className="summary-info">
        <p>{title}</p>
        <h2>{count}</h2>
      </div>

    </div>
  );
}

export default SummaryCard;
