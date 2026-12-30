
import { useState, useEffect } from "react";
import destinationsData from "../../data/destinations.json";
import "../AdminDashboard.css";

function ManageDestinations() {
  const [destinations, setDestinations] = useState(() => {
    try {
      const saved = localStorage.getItem("destinations");
      return saved ? JSON.parse(saved) : destinationsData;
    } catch {
      return destinationsData;
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [newDestination, setNewDestination] = useState({
    name: "",
    location: "",
    category: "",
    price: ""
  });

  // Save Data in LocalStorage

  useEffect(() => {
    localStorage.setItem("destinations", JSON.stringify(destinations));
    window.dispatchEvent(new Event("destinationsUpdated"));
  }, [destinations]);

  const handleChange = (e) => {
    setNewDestination({
      ...newDestination,
      [e.target.name]: e.target.value
    });
  };

  // Add Destination

  const handleAdd = (e) => {
    e.preventDefault();

    const newItem = {
      id: Date.now(),
      name: newDestination.name,
      location: newDestination.location,
      category: newDestination.category,
      price: newDestination.price
    };

    setDestinations((previous) => [...previous, newItem]);

    resetForm();
    alert("Destination Added Successfully!");
  };

  // Edit Destination

  const handleEdit = (item) => {
    setNewDestination({
      name: item.name || "",
      location: item.location || "",
      category: item.category || "",
      price: item.price ?? ""
    });

    setEditingId(item.id);
    setShowForm(true);
  };

  // Update Destination

  const handleUpdate = (e) => {
    e.preventDefault();

    setDestinations((previous) =>
      previous.map((item) =>
        item.id === editingId
          ? {
              ...item,
              name: newDestination.name,
              location: newDestination.location,
              category: newDestination.category,
              price: newDestination.price
            }
          : item
      )
    );

    resetForm();
    alert("Destination Updated Successfully!");
  };

  // Reset Form

  const resetForm = () => {
    setNewDestination({
      name: "",
      location: "",
      category: "",
      price: ""
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Delete Destination

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this destination?")) {
      setDestinations((previous) =>
        previous.filter((item) => item.id !== id)
      );

      alert("Destination Deleted Successfully!");
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "#f4f6fb",
        width: "100%"
      }}
    >
      <div style={{ marginBottom: "25px" }}>
        <h1 style={{ color: "#172554", marginBottom: "8px" }}>
          Manage Destinations
        </h1>

        <p style={{ color: "#64748b" }}>
          View and manage all travel destinations.
        </p>
      </div>

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.06)"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
            marginBottom: "25px"
          }}
        >
          <h2 style={{ color: "#172554", margin: 0 }}>
            All Destinations
          </h2>

          <button
            type="button"
            onClick={() => {
              if (showForm) {
                resetForm();
              } else {
                setShowForm(true);
              }
            }}
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            {showForm ? "Close Form" : "+ Add Destination"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={editingId !== null ? handleUpdate : handleAdd}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              padding: "20px",
              background: "#f8fafc",
              borderRadius: "10px",
              marginBottom: "25px"
            }}
          >
            <input
              type="text"
              name="name"
              placeholder="Destination Name"
              value={newDestination.name}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={newDestination.location}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={newDestination.category}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={newDestination.price}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              style={{
                background: "#16a34a",
                color: "white",
                border: "none",
                padding: "11px 20px",
                borderRadius: "7px",
                cursor: "pointer"
              }}
            >
              {editingId !== null ? "Update Destination" : "Save Destination"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                style={{
                  background: "#64748b",
                  color: "white",
                  border: "none",
                  padding: "11px 20px",
                  borderRadius: "7px",
                  cursor: "pointer"
                }}
              >
                Cancel
              </button>
            )}
          </form>
        )}

        <p style={{ color: "#475569", marginBottom: "15px" }}>
          Total Destinations: <strong>{destinations.length}</strong>
        </p>

        <div style={{ width: "100%", overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#172554", color: "white" }}>
                {["Name", "Location", "Category", "Price", "Action"].map(
                  (heading) => (
                    <th
                      key={heading}
                      style={{ padding: "13px", textAlign: "left" }}
                    >
                      {heading}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody>
              {destinations.map((item, index) => (
                <tr key={item.id ?? index}>
                  <td style={{ padding: "13px", borderBottom: "1px solid #e2e8f0" }}>
                    {item.name}
                  </td>

                  <td style={{ padding: "13px", borderBottom: "1px solid #e2e8f0" }}>
                    {item.location}
                  </td>

                  <td style={{ padding: "13px", borderBottom: "1px solid #e2e8f0" }}>
                    {item.category}
                  </td>

                  <td style={{ padding: "13px", borderBottom: "1px solid #e2e8f0" }}>
                    {item.price}
                  </td>

                  <td
                    style={{
                      padding: "13px",
                      borderBottom: "1px solid #e2e8f0",
                      whiteSpace: "nowrap"
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      style={{
                        background: "#2563eb",
                        color: "white",
                        border: "none",
                        padding: "8px 13px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        marginRight: "8px"
                      }}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      style={{
                        background: "#dc2626",
                        color: "white",
                        border: "none",
                        padding: "8px 13px",
                        borderRadius: "6px",
                        cursor: "pointer"
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {destinations.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: "20px", textAlign: "center" }}>
                    No destinations found.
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

export default ManageDestinations;
