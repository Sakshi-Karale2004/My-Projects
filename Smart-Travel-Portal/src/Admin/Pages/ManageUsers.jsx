
import { useState, useEffect } from "react";
import "../AdminDashboard.css";

function ManageUsers() {
  const [users, setUsers] = useState(() => {
    try {
      const savedUsers = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      return Array.isArray(savedUsers) ? savedUsers : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleDelete = (email) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (confirmDelete) {
      setUsers((prev) =>
        prev.filter((user) => user.email !== email)
      );

      alert("User deleted successfully!");
    }
  };

  return (
    <div className="manage-page">

      <div className="manage-header">
        <div>
          <h2>Manage Users</h2>
          <p>View and manage registered users.</p>
        </div>

        <span className="status-active">
          Total Users: {users.length}
        </span>
      </div>

      <div className="manage-card">

        <h3>Registered Users</h3>

        <div className="manage-table-wrapper">
          <table className="manage-table">

            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>User Name</th>
                <th>Email</th>
                <th>Registration Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user, index) => (
                  <tr key={user.email || index}>
                    <td>{index + 1}</td>
                    <td>{user.name || "N/A"}</td>
                    <td>{user.email || "N/A"}</td>

                    <td>
                      {user.registrationDate ||
                        user.createdAt ||
                        "Not Available"}
                    </td>

                    <td>
                      <span className="status-active">
                        Active
                      </span>
                    </td>

                    <td>
                      <button
                        className="delete-btn"
                        type="button"
                        onClick={() => handleDelete(user.email)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty-message">
                    No registered users found.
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

export default ManageUsers;
