
import { useState, useEffect } from "react";
import packagesData from "../../data/packages.json";
import "../AdminDashboard.css";

function ManagePackages() {
  const [packages, setPackages] = useState(() => {
    try {
      const saved = localStorage.getItem("packages");
      return saved ? JSON.parse(saved) : packagesData;
    } catch {
      return packagesData;
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [newPackage, setNewPackage] = useState({
    name: "",
    destination: "",
    duration: "",
    price: "",
    status: "Available"
  });

  // Save Packages in LocalStorage

  useEffect(() => {
    localStorage.setItem("packages", JSON.stringify(packages));
    window.dispatchEvent(new Event("packagesUpdated"));
  }, [packages]);

  const handleChange = (e) => {
    setNewPackage({
      ...newPackage,
      [e.target.name]: e.target.value
    });
  };

  // Reset Form

  const resetForm = () => {
    setNewPackage({
      name: "",
      destination: "",
      duration: "",
      price: "",
      status: "Available"
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Add Package

  const handleAdd = (e) => {
    e.preventDefault();

    const newItem = {
      ...newPackage,
      id: Date.now(),
      price: Number(newPackage.price)
    };

    setPackages((previous) => [...previous, newItem]);

    resetForm();
    alert("Travel Package Added Successfully!");
  };

  // Edit Package

  const handleEdit = (item) => {
    setNewPackage({
      name: item.name || "",
      destination: item.destination || item.location || "",
      duration: item.duration || "",
      price: item.price ?? "",
      status:
        item.status ||
        (item.availability === false ? "Unavailable" : "Available")
    });

    setEditingId(item.id);
    setShowForm(true);
  };

  // Update Package

  const handleUpdate = (e) => {
    e.preventDefault();

    setPackages((previous) =>
      previous.map((item) =>
        item.id === editingId
          ? {
              ...item,
              name: newPackage.name,
              destination: newPackage.destination,
              duration: newPackage.duration,
              price: Number(newPackage.price),
              status: newPackage.status
            }
          : item
      )
    );

    resetForm();
    alert("Travel Package Updated Successfully!");
  };

  // Delete Package

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this package?")) {
      setPackages((previous) =>
        previous.filter((item) => item.id !== id)
      );

      alert("Travel Package Deleted Successfully!");
    }
  };

  // Change Package Status

  const handleStatusChange = (id) => {
    setPackages((previous) =>
      previous.map((item) => {
        if (item.id === id) {
          const currentStatus =
            item.status ||
            (item.availability === false
              ? "Unavailable"
              : "Available");

          return {
            ...item,
            status:
              currentStatus === "Available"
                ? "Unavailable"
                : "Available"
          };
        }

        return item;
      })
    );
  };

  return (
    <div className="manage-page">

      <div className="manage-header">
        <div>
          <h2>Manage Travel Packages</h2>
          <p>View and manage all travel packages.</p>
        </div>

        <span className="status-active">
          Total Packages: {packages.length}
        </span>
      </div>

      <div className="manage-card">

        <div className="manage-header">
          <h3>All Travel Packages</h3>

          <button
            type="button"
            className="manage-btn"
            onClick={() => {
              if (showForm) {
                resetForm();
              } else {
                setShowForm(true);
              }
            }}
          >
            {showForm ? "Close Form" : "+ Add Package"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={editingId !== null ? handleUpdate : handleAdd}
            className="manage-form"
          >
            <input
              name="name"
              placeholder="Package Name"
              value={newPackage.name}
              onChange={handleChange}
              required
            />

            <input
              name="destination"
              placeholder="Destination"
              value={newPackage.destination}
              onChange={handleChange}
              required
            />

            <input
              name="duration"
              placeholder="Duration (e.g. 5 Days)"
              value={newPackage.duration}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              min="1"
              value={newPackage.price}
              onChange={handleChange}
              required
            />

            <select
              name="status"
              value={newPackage.status}
              onChange={handleChange}
            >
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
            </select>

            <button type="submit" className="manage-btn">
              {editingId !== null ? "Update Package" : "Save Package"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="delete-btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </form>
        )}

        <div className="manage-table-wrapper">
          <table className="manage-table">

            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Name</th>
                <th>Destination</th>
                <th>Duration</th>
                <th>Price</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {packages.length > 0 ? (
                packages.map((item, index) => {
                  const status =
                    item.status ||
                    (item.availability === false
                      ? "Unavailable"
                      : "Available");

                  return (
                    <tr key={item.id ?? index}>
                      <td>{index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.destination || item.location || "N/A"}</td>
                      <td>{item.duration || "N/A"}</td>
                      <td>₹{item.price}</td>

                      <td>
                        <button
                          type="button"
                          onClick={() => handleStatusChange(item.id)}
                          style={{
                            background:
                              status === "Available"
                                ? "#15803d"
                                : "#dc2626",
                            color: "white",
                            border: "none",
                            padding: "8px 14px",
                            borderRadius: "20px",
                            cursor: "pointer",
                            fontWeight: "bold"
                          }}
                        >
                          {status}
                        </button>
                      </td>

                      <td style={{ whiteSpace: "nowrap" }}>
                        <button
                          type="button"
                          className="manage-btn"
                          style={{ marginRight: "8px" }}
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="empty-message">
                    No packages found.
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

export default ManagePackages;
