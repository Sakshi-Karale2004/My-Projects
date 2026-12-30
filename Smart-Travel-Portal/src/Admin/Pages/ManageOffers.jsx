import { useState, useEffect } from "react";
import "../AdminDashboard.css";

function ManageOffers() {
  const [offers, setOffers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("offers") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [newOffer, setNewOffer] = useState({
    title: "",
    discount: "",
    description: ""
  });

  useEffect(() => {
    localStorage.setItem("offers", JSON.stringify(offers));
  }, [offers]);

  const handleAddOffer = (e) => {
    e.preventDefault();

    if (!newOffer.title.trim() || !newOffer.discount || !newOffer.description.trim()) {
      alert("Please fill all fields");
      return;
    }

    const offer = {
      id: Date.now(),
      ...newOffer,
      status: "Active"
    };

    setOffers((prev) => [...prev, offer]);

    setNewOffer({
      title: "",
      discount: "",
      description: ""
    });

    alert("Offer added successfully!");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this offer?")) {
      setOffers((prev) => prev.filter((offer) => offer.id !== id));
      alert("Offer deleted successfully!");
    }
  };

  const handleStatus = (id) => {
    setOffers((prev) =>
      prev.map((offer) =>
        offer.id === id
          ? {
              ...offer,
              status: offer.status === "Active" ? "Inactive" : "Active"
            }
          : offer
      )
    );
  };

  return (
    <div className="manage-page">
      <div className="manage-header">
        <div>
          <h2>Offers & Promotions</h2>
          <p>Add and manage travel offers and discounts.</p>
        </div>
        <span className="status-active">
          Total Offers: {offers.length}
        </span>
      </div>

      <div className="manage-card">
        <h3>Add New Offer</h3>

        <form className="manage-form" onSubmit={handleAddOffer}>
          <input
            type="text"
            placeholder="Offer Title"
            value={newOffer.title}
            onChange={(e) =>
              setNewOffer({ ...newOffer, title: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Discount Percentage"
            min="1"
            max="100"
            value={newOffer.discount}
            onChange={(e) =>
              setNewOffer({ ...newOffer, discount: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Offer Description"
            value={newOffer.description}
            onChange={(e) =>
              setNewOffer({ ...newOffer, description: e.target.value })
            }
          />

          <button type="submit" className="manage-btn">
            + Add Offer
          </button>
        </form>
      </div>

      <div className="manage-card">
        <h3>Offer List</h3>

        <div className="manage-table-wrapper">
          <table className="manage-table">
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Offer Title</th>
                <th>Discount</th>
                <th>Description</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {offers.length > 0 ? (
                offers.map((offer, index) => (
                  <tr key={offer.id}>
                    <td>{index + 1}</td>
                    <td>{offer.title}</td>
                    <td>{offer.discount}%</td>
                    <td>{offer.description}</td>
                    <td>
                      <button
                        type="button"
                        className="manage-btn"
                        onClick={() => handleStatus(offer.id)}
                      >
                        {offer.status}
                      </button>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => handleDelete(offer.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty-message">
                    No offers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ManageOffers;