
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* About */}
        <div className="footer-about">
          <h2>🌍 Travel Explorer</h2>
          <p>
            Explore beautiful destinations and make
            your travel memories unforgettable.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/favorites">Favorites</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>📧 travelexplorer@gmail.com</p>
          <p>📞 +91 9876543210</p>
          <p>📍 India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Travel Explorer. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
