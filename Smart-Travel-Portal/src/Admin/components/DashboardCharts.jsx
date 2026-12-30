
import { useEffect, useState } from "react";

import destinationsData from "../../data/destinations.json";
import packagesData from "../../data/packages.json";

function DashboardCharts() {
  const getData = (key, defaultData) => {
    try {
      const savedData = localStorage.getItem(key);
      const parsedData = savedData ? JSON.parse(savedData) : defaultData;
      return Array.isArray(parsedData) ? parsedData : defaultData;
    } catch {
      return defaultData;
    }
  };

  const [destinations, setDestinations] = useState(() =>
    getData("destinations", destinationsData)
  );

  const [packages, setPackages] = useState(() =>
    getData("packages", packagesData)
  );

  useEffect(() => {
    const updateData = () => {
      setDestinations(getData("destinations", destinationsData));
      setPackages(getData("packages", packagesData));
    };

    window.addEventListener("storage", updateData);
    window.addEventListener("destinationsUpdated", updateData);
    window.addEventListener("packagesUpdated", updateData);

    return () => {
      window.removeEventListener("storage", updateData);
      window.removeEventListener("destinationsUpdated", updateData);
      window.removeEventListener("packagesUpdated", updateData);
    };
  }, []);

  // Destinations by Category

  const categoryData = destinations.reduce((result, item) => {
    const category = item.category || "Other";
    result[category] = (result[category] || 0) + 1;
    return result;
  }, {});

  const categoryList = Object.entries(categoryData);

  const maxCategory = Math.max(
    ...categoryList.map((item) => item[1]),
    1
  );

  const categoryIcons = {
    historical: "🏛️",
    beach: "🏝️",
    mountain: "⛰️",
    nature: "🌿",
    city: "🏙️",
    adventure: "🥾",
    cultural: "🎭",
    religious: "🛕",
    wildlife: "🦁",
    other: "📍"
  };

  const barColors = [
    "#3b82f6",
    "#f59e0b",
    "#22c55e",
    "#a855f7",
    "#06b6d4",
    "#f43f5e",
    "#eab308"
  ];

  // Travel Packages by Availability

  const availabilityData = packages.reduce((result, item) => {
    const statusValue =
      item.status ??
      item.availabilityStatus ??
      item.availability ??
      item.available;

    const unavailable =
      statusValue === false ||
      ["unavailable", "inactive", "false"].includes(
        String(statusValue).toLowerCase()
      );

    const status = unavailable ? "Unavailable" : "Available";

    result[status] = (result[status] || 0) + 1;
    return result;
  }, {});

  const available = availabilityData.Available || 0;
  const unavailable = availabilityData.Unavailable || 0;
  const totalPackages = packages.length;

  const availablePercent =
    totalPackages > 0 ? (available / totalPackages) * 100 : 0;

  const unavailablePercent =
    totalPackages > 0 ? (unavailable / totalPackages) * 100 : 0;

  return (
    <div className="dashboard-charts">

      {/* Destinations by Category */}

      <div className="chart-box category-chart">
        <div className="chart-heading">
          <div>
            <h3>📊 Destinations by Category</h3>
            <p>Category wise destination statistics</p>
          </div>
        </div>

        <div className="horizontal-chart">
          {categoryList.length === 0 ? (
            <p>No destination data available.</p>
          ) : (
            categoryList.map(([category, count], index) => (
              <div className="horizontal-chart-row" key={category}>
                <div className="horizontal-category">
                  <span className="category-icon">
                    {categoryIcons[category.toLowerCase()] || "📍"}
                  </span>
                  <span>{category}</span>
                </div>

                <div className="horizontal-bar-area">
                  <div className="horizontal-bar-track">
                    <div
                      className="horizontal-bar-fill"
                      style={{
                        width: `${(count / maxCategory) * 100}%`,
                        backgroundColor:
                          barColors[index % barColors.length]
                      }}
                    />
                  </div>
                  <strong>{count}</strong>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Travel Packages by Availability */}

      <div className="chart-box availability-chart">
        <div className="chart-heading">
          <div>
            <h3>✈️ Travel Packages by Availability</h3>
            <p>Package status overview</p>
          </div>
        </div>

        <div className="pie-layout">

          <div
            className="pie-chart"
            style={{
              background:
                totalPackages > 0
                  ? `conic-gradient(
                      #16c47f 0% ${availablePercent}%,
                      #ef4444 ${availablePercent}% 100%
                    )`
                  : "#e8edf7"
            }}
          />

          <div className="pie-legend">

            <div className="legend-item">
              <span className="legend-dot green-dot"></span>
              <div>
                <strong>Available</strong>
                <p>{available} Packages</p>
                <b>{Math.round(availablePercent)}%</b>
              </div>
            </div>

            <div className="legend-item">
              <span className="legend-dot red-dot"></span>
              <div>
                <strong>Unavailable</strong>
                <p>{unavailable} Packages</p>
                <b>{Math.round(unavailablePercent)}%</b>
              </div>
            </div>

            <div className="pie-total">
              Total Packages: <strong>{totalPackages}</strong>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default DashboardCharts;
