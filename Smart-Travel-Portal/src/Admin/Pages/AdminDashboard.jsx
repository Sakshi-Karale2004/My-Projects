
import DestinationsOverview from "../components/DestinationsOverview";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import SummaryCard from "../components/SummaryCard";

import PackageOverview from "../components/PackageOverview";
import UsersOverview from "../components/UsersOverview";
import OffersOverview from "../components/OffersOverview";
import DashboardCharts from "../components/DashboardCharts";

import destinations from "../../data/destinations.json";
import packages from "../../data/packages.json";

import "../AdminDashboard.css";
import RecentActivities from "../components/RecentActivities";

function getLocalData(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function AdminDashboard() {

  // Dynamic Categories
  const categories = [
    ...new Set(destinations.map((item) => item.category))
  ];

  // LocalStorage Data
  const users = getLocalData("users");
  const offers = getLocalData("offers");

  // Active Offers
  const activeOffers = offers.filter(
    (offer) => offer.status === "active"
  );

  return (
    <div className="admin-layout">

      <Sidebar />

      <div className="admin-main">

        <Topbar />

        <div className="admin-content">

          <div className="dashboard-heading">
            <h1>Admin Dashboard</h1>
            <p>
              Welcome back, Admin! Manage your travel portal here.
            </p>
          </div>

          <div className="dashboard-welcome">
            <h2>Dashboard Overview</h2>
            <p>
              Monitor destinations, travel packages, users
              and promotional offers from one place.
            </p>
          </div>

          {/* Summary Cards */}

          <div className="summary-grid">

            <SummaryCard
              title="Total Destinations"
              count={destinations.length}
              icon="🌍"
              color="#dbeafe"
            />

            <SummaryCard
              title="Total Travel Packages"
              count={packages.length}
              icon="🧳"
              color="#dcfce7"
            />

            <SummaryCard
              title="Total Categories"
              count={categories.length}
              icon="📂"
              color="#fef3c7"
            />

            <SummaryCard
              title="Registered Users"
              count={users.length}
              icon="👥"
              color="#f3e8ff"
            />

            <SummaryCard
              title="Active Packages"
              count={packages.length}
              icon="✈️"
              color="#cffafe"
            />

            <SummaryCard
              title="Active Offers"
              count={activeOffers.length}
              icon="🎁"
              color="#fee2e2"
            />

          </div>

          {/* Overview Sections */}

          <div className="overview-grid">

            <DestinationsOverview />

            <PackageOverview />

            <UsersOverview />

            <OffersOverview />

          </div>

          {/* Dashboard Charts */}

          <DashboardCharts />
          <RecentActivities />

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;
