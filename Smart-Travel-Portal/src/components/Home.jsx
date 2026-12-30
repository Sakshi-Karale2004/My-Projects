
import { Link } from "react-router-dom";

function Home() {
  return (
    <section id="home" className="home-section">
      <h1>Explore The World With Us</h1>

      <p>
        Discover beautiful destinations and plan your
        next unforgettable journey with us.
      </p>

      <div className="home-buttons">
        <a href="#destinations" className="explore-btn">
          Explore Destinations
        </a>

        <Link to="/inquiry" className="inquiry-home-btn">
          Make an Inquiry
        </Link>
      </div>
    </section>
  );
}

export default Home;
