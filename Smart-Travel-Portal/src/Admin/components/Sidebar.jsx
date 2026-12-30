
import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/admin", icon: "🏠" },
    { name: "Manage Destinations", path: "/admin/destinations", icon: "🌍" },
    { name: "Manage Travel Packages", path: "/admin/packages", icon: "🧳" },
    { name: "Manage Categories", path: "/admin/categories", icon: "📂" },
    { name: "Manage Users", path: "/admin/users", icon: "👥" },
    { name: "Offers & Promotions", path: "/admin/offers", icon: "🎁" },
    { name: "Settings", path: "/admin/settings", icon: "⚙️" }
  ];

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      localStorage.removeItem("isLoggedIn");
      alert("Logout Successfully!");
      navigate("/?showLogin=true");
    }
  };

  return (
    <aside className="admin-sidebar">

      <div className="sidebar-logo">
        <h2>Travel Admin</h2>
        <p>Management Panel</p>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/admin"}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <span>{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-logout">
        <button
          type="button"
          className="sidebar-link"
          onClick={handleLogout}
        >
          <span>🚪</span>
          Logout
        </button>
      </div>

      <div className="sidebar-footer">
        <span>✈️ Smart Travel Portal</span>
      </div>

    </aside>
  );
}

export default Sidebar;
