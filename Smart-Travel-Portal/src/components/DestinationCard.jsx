
import { Link } from "react-router-dom";

function DestinationCard({
  destination,
  isFavorite,
  onToggleFavorite
}) {
  return (
    <div className="destination-card">

      <button
        type="button"
        className="favorite-icon"
        onClick={() => onToggleFavorite(destination.id)}
        title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        aria-label={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>

      <img
        src={destination.image}
        alt={destination.name}
        loading="lazy"
      />

      <h2>{destination.name}</h2>

      <p>{destination.location}</p>

      <p>{destination.description}</p>

      <h3>
        Estimated Price: ₹{destination.budget.toLocaleString("en-IN")}
      </h3>

      <Link
        to={`/destinations/${destination.id}`}
        className="details-link"
      >
        View Details
      </Link>

    </div>
  );
}

export default DestinationCard;
