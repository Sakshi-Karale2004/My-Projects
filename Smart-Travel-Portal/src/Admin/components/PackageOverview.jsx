
import { Link } from "react-router-dom";
import packages from "../../data/packages.json";

function PackageOverview() {

  const recentPackages = [...packages].slice(-5).reverse();

  return (
    <div className="overview-box">

      <div className="overview-header">
        <h3>Recent Travel Packages</h3>

        <Link to="/admin/packages">
          View All
        </Link>
      </div>

      <div className="table-container">

        <table>
          <thead>
            <tr>
              <th>Package Name</th>
              <th>Destination</th>
              <th>Duration</th>
              <th>Price</th>
              <th>Availability</th>
            </tr>
          </thead>

          <tbody>
            {recentPackages.map((item) => (

              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.destination}</td>
                <td>{item.duration}</td>
                <td>₹{item.price.toLocaleString("en-IN")}</td>

                <td>
                  <span className="status-active">
                    Available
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

export default PackageOverview;
