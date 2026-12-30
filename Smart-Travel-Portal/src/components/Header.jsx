
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    alert("Logout Successfully!");
    navigate("/?showLogin=true");
  };

  return (
    <header className="header">
      <Link to="/" className="logo">
        Travel Explorer
      </Link>

      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/destinations">Destinations</Link>
        <Link to="/packages">Packages</Link>
        <Link to="/favorites">Favorites</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="user-section">
        {isLoggedIn ? (
          <>
            <span className="user-name">
              <i className="fa-solid fa-user"></i>
              {" "}{user?.name}
            </span>

            <button
              className="logout-button"
              onClick={handleLogout}
            >
              <i className="fa-solid fa-right-from-bracket"></i>
              {" "}Logout
            </button>
          </>
        ) : (
          <Link to="/?showLogin=true" className="login-nav-button">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;
