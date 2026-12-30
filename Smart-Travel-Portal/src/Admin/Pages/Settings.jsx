
import { useState, useEffect } from "react";
import "../AdminDashboard.css";

function Settings() {
  const [settings, setSettings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("adminSettings")) || {
        adminName: "Admin",
        websiteName: "Smart Travel Portal",
        email: "",
        phone: ""
      };
    } catch {
      return {
        adminName: "Admin",
        websiteName: "Smart Travel Portal",
        email: "",
        phone: ""
      };
    }
  });

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("adminSettings", JSON.stringify(settings));
    alert("Settings saved successfully!");
  };

  return (
    <div className="manage-page">
      <div className="manage-header">
        <div>
          <h2>Admin Settings</h2>
          <p>Manage your profile and website information.</p>
        </div>
      </div>

      <div className="manage-card">
        <h3>Admin Profile</h3>

        <form className="manage-form" onSubmit={handleSave}>
          <input
            type="text"
            name="adminName"
            placeholder="Admin Name"
            value={settings.adminName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="websiteName"
            placeholder="Website Name"
            value={settings.websiteName}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={settings.email}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Contact Number"
            value={settings.phone}
            onChange={handleChange}
          />

          <button type="submit" className="manage-btn">
            Save Settings
          </button>
        </form>
      </div>
    </div>
  );
}

export default Settings;
