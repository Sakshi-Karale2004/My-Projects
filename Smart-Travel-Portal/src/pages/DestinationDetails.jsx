
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import destinations from "../data/destinations.json";

function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) =>
      String(item.id) === id ||
      item.name.toLowerCase() === decodeURIComponent(id).toLowerCase()
  );

  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites")) || [];
    } catch {
      return [];
    }
  });

  const [rating, setRating] = useState(5);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  if (!destination) {
    return (
      <section className="destination-details not-found">
        <h2>Destination Not Found!</h2>
        <Link to="/destinations" className="back-btn">
          Back to Destinations
        </Link>
      </section>
    );
  }

  const isFavorite = favoriteIds.includes(destination.id);

  const toggleFavorite = () => {
    const updated = isFavorite
      ? favoriteIds.filter((item) => item !== destination.id)
      : [...favoriteIds, destination.id];

    setFavoriteIds(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
    window.dispatchEvent(new Event("favoritesUpdated"));
  };

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${destination.name}, ${destination.location}`
  )}`;

  const submitReview = (event) => {
    event.preventDefault();

    if (!reviewName.trim() || !reviewText.trim()) {
      return;
    }

    setReviews((previous) => [
      ...previous,
      {
        name: reviewName.trim(),
        text: reviewText.trim(),
        rating,
      },
    ]);

    setReviewName("");
    setReviewText("");
    setRating(5);
  };

  return (
    <section className="destination-details">

      {/* Hero Section */}
      <div className="details-hero">
        <img src={destination.image} alt={destination.name} />
        <Link to="/destinations" className="hero-back-btn">
          ← Back
        </Link>

        <div className="hero-overlay">
          <span className="hero-tag">EXPLORE DESTINATION</span>
          <h1>{destination.name}</h1>
          <p>📍 {destination.location}</p>

          <button className="hero-favorite" onClick={toggleFavorite}>
            {isFavorite ? "❤️ Added to Favorites" : "🤍 Add to Favorites"}
          </button>
        </div>
      </div>

      <div className="details-content">

        {/* Introduction */}
        <div className="details-intro">
          <h2>Discover {destination.name}</h2>
          <p>
            {destination.description ||
              `Explore the beautiful destination of ${destination.name} and enjoy an unforgettable travel experience.`}
          </p>
        </div>

        {/* Basic Information */}
        <div className="details-info-grid">
          <div className="info-card">
            <span className="info-icon">📍</span>
            <h3>Location</h3>
            <p>{destination.location}</p>
          </div>

          <div className="info-card">
            <span className="info-icon">🏞️</span>
            <h3>Category</h3>
            <p>{destination.category}</p>
          </div>

          <div className="info-card">
            <span className="info-icon">🌍</span>
            <h3>Region</h3>
            <p>{destination.region}</p>
          </div>
        </div>

        {/* Popular Attractions */}
        <div className="details-section">
          <h2>Popular Attractions</h2>
          <p className="section-subtitle">
            Places you should not miss during your visit.
          </p>

          <div className="attractions-grid">
            {destination.attractions?.length > 0 ? (
              destination.attractions.map((place, index) => (
                <div className="attraction-card" key={index}>
                  <span>✦</span>
                  <h3>{place}</h3>
                </div>
              ))
            ) : (
              <p>Attractions information coming soon.</p>
            )}
          </div>
        </div>

        {/* Travel Details */}
        <div className="travel-details-grid">
          <div className="travel-card">
            <span>📅</span>
            <h3>Best Time to Visit</h3>
            <p>{destination.bestTime || "Information coming soon"}</p>
          </div>

          <div className="travel-card budget-card">
            <span>💰</span>
            <h3>Estimated Budget</h3>
            <p>
              {destination.budget != null
                ? `₹${Number(destination.budget).toLocaleString("en-IN")}`
                : "Contact us for budget details"}
            </p>
          </div>

          <div className="travel-card duration-card">
            <span>🗓️</span>
            <h3>Suggested Trip Duration</h3>
            <p>
              {destination.duration ||
                destination.bestDuration ||
                "Plan according to your itinerary"}
            </p>
          </div>
        </div>

        {/* Accommodation */}
        <div className="extra-info-card">
          <div className="extra-info-icon">🏨</div>
          <div>
            <h2>Accommodation</h2>
            <p>
              Choose accommodation according to your budget and travel
              preferences. Check hotel facilities, location and reviews
              before booking your stay.
            </p>
          </div>
        </div>

        {/* Things to Carry */}
        <div className="details-section">
          <h2>Things to Carry</h2>
          <p className="section-subtitle">
            Keep these essentials ready for your trip.
          </p>

          <div className="tips-grid">
            {[
              "Comfortable Clothes",
              "Travel Documents",
              "Water Bottle",
              "First Aid Kit",
              "Camera / Phone",
              "Personal Essentials",
            ].map((item, index) => (
              <div className="tip-item" key={index}>
                <span>✓</span>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Travel Tips */}
        <div className="travel-info">
          <h2>💡 Travel Tips</h2>
          <ul>
            <li>Check the weather before starting your journey.</li>
            <li>Carry all necessary travel documents.</li>
            <li>Keep your belongings safe during the trip.</li>
            <li>Respect local culture and follow travel guidelines.</li>
            <li>Plan your itinerary in advance.</li>
          </ul>
        </div>

        {/* Travel Information */}
        <div className="travel-info">
          <h2>Travel Information</h2>
          <p>
            {destination.travelInfo || "Travel information coming soon."}
          </p>
        </div>

        {/* Google Maps */}
        <div className="map-section">
          <div>
            <h2>Explore Location on Map</h2>
            <p>Find the destination and plan your journey.</p>
          </div>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="map-btn"
          >
            📍 View on Google Maps
          </a>
        </div>

        {/* Reviews */}
        <div className="review-section">
          <h2>Share Your Experience ⭐</h2>
          <p className="section-subtitle">
            Visited this destination? Share your experience with us.
          </p>

          <form className="review-form" onSubmit={submitReview}>
            <label>Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={reviewName}
              onChange={(event) => setReviewName(event.target.value)}
              required
            />

            <label>Your Rating</label>
            <div className="rating-input">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className={star <= rating ? "star active" : "star"}
                >
                  ★
                </button>
              ))}
            </div>

            <label>Your Review</label>
            <textarea
              placeholder="Write your experience..."
              value={reviewText}
              onChange={(event) => setReviewText(event.target.value)}
              rows="4"
              required
            />

            <button type="submit" className="review-submit">
              Submit Review
            </button>
          </form>

          {reviews.length > 0 && (
            <div className="submitted-reviews">
              <h3>Visitor Reviews</h3>

              {reviews.map((review, index) => (
                <div className="single-review" key={index}>
                  <h4>{review.name}</h4>
                  <p className="review-stars">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </p>
                  <p>{review.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="details-footer">
          <h2>Ready to Explore?</h2>
          <p>Plan your next memorable journey with us.</p>

          <div className="details-actions">
            <Link to="/inquiry" className="book-btn">
              📩 Book This Trip
            </Link>

            <Link to="/destinations" className="back-btn">
              ← Back to Destinations
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

export default DestinationDetails;
