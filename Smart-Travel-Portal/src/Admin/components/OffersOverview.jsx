
import { Link } from "react-router-dom";

function OffersOverview() {
  const offers = JSON.parse(
    localStorage.getItem("offers") || "[]"
  );

  const activeOffers = offers.filter(
    (offer) => offer.status === "active"
  );

  const recentOffers = [...activeOffers].reverse().slice(0, 5);

  return (
    <div className="overview-box">

      <div className="overview-header">
        <h3>Active Offers</h3>

        <Link to="/admin/offers">
          View All
        </Link>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Offer Name</th>
              <th>Discount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentOffers.length > 0 ? (
              recentOffers.map((offer, index) => (
                <tr key={offer.id || index}>
                  <td>{offer.name}</td>
                  <td>{offer.discount}%</td>
                  <td>
                    <span className="status-active">
                      Active
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3">
                  No active offers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default OffersOverview;
