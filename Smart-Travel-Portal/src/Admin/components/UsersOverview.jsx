
import { Link } from "react-router-dom";

function UsersOverview() {
  const users = JSON.parse(
    localStorage.getItem("users") || "[]"
  );

  const recentUsers = [...users].reverse().slice(0, 5);

  return (
    <div className="overview-box">

      <div className="overview-header">
        <h3>Recent Registered Users</h3>

        <Link to="/admin/users">
          View All
        </Link>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email Address</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentUsers.length > 0 ? (
              recentUsers.map((user, index) => (
                <tr key={index}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className="status-active">
                      Registered
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3">
                  No registered users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default UsersOverview;
