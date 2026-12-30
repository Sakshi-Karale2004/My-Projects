
import "./Home.css";

function Home() {
  const events = [
    {
      id: 1,
      title: "Music Concert 2026",
      category: "Music",
      date: "20 December 2026",
      location: "Pune, Maharashtra",
      price: "₹999",
      image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800"
    },
    {
      id: 2,
      title: "Tech Innovation Summit",
      category: "Technology",
      date: "25 December 2026",
      location: "Mumbai, Maharashtra",
      price: "₹1499",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800"
    },
    {
      id: 3,
      title: "Food Festival",
      category: "Food",
      date: "28 December 2026",
      location: "Nagpur, Maharashtra",
      price: "₹499",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800"
    }
  ];

  const categories = [
    ["🎵", "Music"],
    ["💻", "Technology"],
    ["🎨", "Art"],
    ["🍕", "Food"],
    ["⚽", "Sports"],
    ["🎭", "Entertainment"]
  ];

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-tag">
            ✨ YOUR WORLD OF EXPERIENCES
          </span>

          <h1>
            Discover Events.
            <br />
            <span>Create Memories.</span>
          </h1>

          <p>
            From unforgettable concerts to inspiring conferences,
            find your next experience and book your tickets
            effortlessly with EventHub.
          </p>

          <div className="hero-search">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search events or locations..."
            />
            <button onClick={() => window.location.href = "/events"}>
              Explore Events →
            </button>
          </div>

          <div className="hero-info">
            <span>✓ Easy Booking</span>
            <span>✓ Secure Tickets</span>
            <span>✓ Amazing Experiences</span>
          </div>
        </div>

        <div className="hero-bottom-text">
          <span>MAKE EVERY MOMENT COUNT</span>
          <span>EVENTHUB • 2026</span>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">

        <div className="section-heading">
          <span>EXPLORE YOUR INTERESTS</span>
          <h2>Browse Categories</h2>
          <p>
            Whatever you love, there is an event waiting for you.
          </p>
        </div>

        <div className="category-grid">
          {categories.map(([icon, name]) => (
            <div className="category-card" key={name}>
              <span className="category-icon">{icon}</span>
              <h3>{name}</h3>
              <span className="category-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="events-section">

        <div className="events-heading">
          <div className="section-heading">
            <span>EXPERIENCES YOU'LL LOVE</span>
            <h2>Upcoming Events</h2>
            <p>Explore exciting events and make unforgettable memories.</p>
          </div>

          <button
            className="view-all-btn"
            onClick={() => window.location.href = "/events"}
          >
            View All Events →
          </button>
        </div>

        <div className="events-grid">
          {events.map((event) => (
            <div className="event-card" key={event.id}>

              <div className="event-image">
                <img src={event.image} alt={event.title} />
                <span className="event-category">
                  {event.category}
                </span>
              </div>

              <div className="event-details">
                <h3>{event.title}</h3>

                <p>📅 {event.date}</p>
                <p>📍 {event.location}</p>

                <div className="event-footer">
                  <div>
                    <small>Starting from</small>
                    <strong>{event.price}</strong>
                  </div>

                  <button
                    onClick={() => window.location.href = "/events"}
                  >
                    Book Now →
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <span>YOUR NEXT ADVENTURE STARTS HERE</span>
          <h2>
            Ready to Make
            <br />
            <span>Memories?</span>
          </h2>
          <p>
            Don't just watch life happen. Be part of amazing
            experiences. Discover and book your next event today!
          </p>

          <button
            onClick={() => window.location.href = "/events"}
          >
            Explore All Events →
          </button>
        </div>
      </section>

    </div>
  );
}

export default Home;
