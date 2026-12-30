
import { Link } from "react-router-dom";
import destinations from "../../data/destinations.json";

function DestinationsOverview() {

  const recentDestinations = [...destinations].slice(-5).reverse();

  return (
    <div className="overview-box">

      <div className="overview-header">
        <h3>Recent Destinations</h3>

        <Link to="/admin/destinations">
          View All
        </Link>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Destination</th>
              <th>Country</th>
              <th>Category</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentDestinations.map((destination) => (

              <tr key={destination.id}>
                <td>{destination.name}</td>

                <td>
                  {destination.location.split(",").pop().trim()}
                </td>

                <td>{destination.category}</td>

                <td>
                  <span className="status-active">
                    Active
                  </span>
                </td>
              </tr>

            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default DestinationsOverview;
