
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import destinations from "../data/destinations.json";
import packages from "../data/packages.json";
import DestinationList from "../components/DestinationList";

function Home({ favoriteIds = [], toggleFavorite }) {
  const location = useLocation();
  const navigate = useNavigate();

  const showLogin = new URLSearchParams(location.search).get("showLogin") === "true";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const featuredDestinations = destinations.filter((destination) =>
    ["Goa", "Manali", "Taj Mahal"].includes(destination.name)
  );

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user") || "null");

    if (!savedUser) {
      alert("Please create an account first!");
      return;
    }

    if (email === savedUser.email && password === savedUser.password) {
      localStorage.setItem("isLoggedIn", "true");

      navigate("/", {
        state: { message: "Login Successful! Welcome Back." }
      });
    } else {
      alert("Invalid Email or Password!");
    }
  };

  return (
    <>
      {/* Login Section */}
      {showLogin && (
        <section className="home-login-section">
          <div className="auth-container">
            <div className="auth-image">
              <div className="auth-image-content">
                <h1>Explore The World</h1>
                <p>
                  Discover beautiful destinations and
                  make unforgettable memories.
                </p>
              </div>
            </div>

            <div className="auth-form-section">
              <form className="auth-form" onSubmit={handleLogin}>
                <h2>Welcome Back!</h2>
                <p>Login to continue your journey.</p>

                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <label>Password</label>
                <div className="password-field">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <button type="submit" className="auth-button">
                  Login
                </button>

                <p className="auth-link">
                  Don't have an account?
                  <Link to="/signup"> Sign Up</Link>
                </p>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* Hero Section */}
      <section className="home-section">
        <div className="home-content">
          <h1>
            Explore The World,
            <br />
            Discover New Adventures!
          </h1>

          <p>
            Explore beautiful destinations and plan your next memorable trip.
          </p>

          <Link to="/destinations" className="explore-btn">
            Explore Destinations
          </Link>

          <Link to="/inquiry" className="inquiry-btn">
            Make an Inquiry
          </Link>
        </div>
      </section>

      {/* Dashboard Summary */}
      <section className="dashboard-summary">
        <h2>Our Travel Overview</h2>
        <p className="dashboard-subtitle">
          Discover our destinations and exciting travel packages.
        </p>

        <div className="summary-container">
          <div className="summary-card">
            <div className="summary-icon">🌍</div>
            <h3>Total Destinations</h3>
            <h1>{destinations.length}</h1>
            <p>Explore amazing places around the world.</p>
          </div>

          <div className="summary-card">
            <div className="summary-icon">🎒</div>
            <h3>Available Packages</h3>
            <h1>{packages.length}</h1>
            <p>Choose your perfect travel package.</p>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="category-section">
        <h2>Explore By Category</h2>
        <p>Choose your favourite type of destination.</p>

        <div className="category-container">
          <div className="category-card">
            <span>🏖️</span>
            <h3>Beach</h3>
            <p>Enjoy beautiful beaches and relaxing views.</p>
            <Link to="/destinations?category=Beach">Explore</Link>
          </div>

          <div className="category-card">
            <span>⛰️</span>
            <h3>Mountain</h3>
            <p>Discover mountains and amazing adventures.</p>
            <Link to="/destinations?category=Mountain">Explore</Link>
          </div>

          <div className="category-card">
            <span>🏛️</span>
            <h3>Historical</h3>
            <p>Explore historical places and monuments.</p>
            <Link to="/destinations?category=Historical">Explore</Link>
          </div>

          <div className="category-card">
            <span>🌿</span>
            <h3>Nature</h3>
            <p>Experience beautiful natural destinations.</p>
            <Link to="/destinations?category=Nature">Explore</Link>
          </div>
        </div>
      </section>

      {/* Popular Tour Packages */}
      <section className="popular-packages-section">
        <h2>Popular Tour Packages</h2>
        <p className="packages-subtitle">
          Choose your dream holiday package and start your journey.
        </p>

        <div className="popular-packages-container">
          {packages.map((pkg) => (
            <div className="popular-package-card" key={pkg.id}>
              <img src={pkg.image} alt={pkg.name} />

              <div className="popular-package-content">
                <h3>{pkg.name}</h3>
                <p>{pkg.description}</p>
                <h4>Price: ₹{pkg.price.toLocaleString("en-IN")}</h4>
                <p>Duration: {pkg.duration}</p>
                <Link to="/packages">View Package</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promotional Section */}
      <section className="promotion-section">
        <div className="promotion-content">
          <h2>Special Travel Offers!</h2>
          <p>
            Discover amazing destinations and make your next trip unforgettable.
          </p>
          <Link to="/packages">Explore Packages</Link>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="featured-section">
        <DestinationList
          destinations={featuredDestinations}
          favoriteIds={favoriteIds}
          toggleFavorite={toggleFavorite}
        />

        <div className="view-all-container">
          <Link to="/destinations" className="view-all-btn">
            View All Destinations
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <h2>What Our Travelers Say</h2>
        <p className="testimonials-subtitle">
          Read experiences shared by our happy travelers.
        </p>

        <div className="testimonials-container">
          <div className="testimonial-card">
            <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
            <p>
              "My Goa trip was amazing! Everything was well planned and
              the experience was unforgettable."
            </p>
            <h3>Priya Sharma</h3>
            <span>Goa Traveler</span>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
            <p>
              "Manali was beautiful. The travel arrangements were
              comfortable and the service was excellent."
            </p>
            <h3>Rahul Patil</h3>
            <span>Manali Traveler</span>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
            <p>
              "I had a wonderful experience. I would definitely plan
              my next trip with this website."
            </p>
            <h3>Neha Deshmukh</h3>
            <span>Happy Traveler</span>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h2>Subscribe to Our Newsletter</h2>
          <p>
            Get the latest travel updates, special offers and exciting
            destination ideas directly in your inbox.
          </p>

          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}

export default Home;
