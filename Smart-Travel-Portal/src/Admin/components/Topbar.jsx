
function Topbar() {
  return (
    <header className="admin-topbar">

      <div className="topbar-search">
        <input
          type="text"
          placeholder="Search dashboard..."
        />
      </div>

      <div className="topbar-profile">

        <button className="notification-btn" title="Notifications">
          🔔
        </button>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>

          <div>
            <h4>Admin</h4>
            <p>Administrator</p>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Topbar;
