
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2><span>Event</span>Hub.</h2>
          <p>
            Discover exciting events, book your tickets
            and create unforgettable memories with us.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/events">Events</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Account</h3>
          <a href="/login">Login</a>
          <a href="/register">Register</a>
          <a href="/bookings">My Bookings</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@eventhub.com</p>
          <p>Location: India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 EventHub. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
