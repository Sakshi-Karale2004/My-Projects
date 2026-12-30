
import DestinationList from "../components/DestinationList";

function Favorites({
  destinations,
  favoriteIds,
  toggleFavorite
}) {
  return (
    <section className="favorites-page">
      <h1>My Favorite Destinations ❤️</h1>

      {destinations.length > 0 ? (
        <>
          <p>
            You have saved {destinations.length} favorite destinations.
          </p>

          <DestinationList
            destinations={destinations}
            favoriteIds={favoriteIds}
            toggleFavorite={toggleFavorite}
          />
        </>
      ) : (
        <div className="empty-favorites">
          <h2>No Favorites Added Yet!</h2>

          <p>
            You have not added any destinations to your favorites.
          </p>

          <p>
            Explore destinations and add your favorite places.
          </p>
        </div>
      )}
    </section>
  );
}

export default Favorites;
