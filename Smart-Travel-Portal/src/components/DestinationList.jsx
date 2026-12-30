
import DestinationCard from "./DestinationCard";

function DestinationList({
  destinations,
  favoriteIds = [],
  toggleFavorite
}) {
  return (
    <div className="destination-list">
      {destinations && destinations.length > 0 ? (
        destinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            isFavorite={favoriteIds.includes(destination.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))
      ) : (
        <p>No destinations available.</p>
      )}
    </div>
  );
}

export default DestinationList;
