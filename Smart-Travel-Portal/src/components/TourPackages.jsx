
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import packagesData from "../data/packages.json";
import TourPackageCard from "./TourPackageCard";
import "./TourPackages.css";

function TourPackages() {
  const navigate = useNavigate();

  const [maxPrice, setMaxPrice] = useState("all");
  const [duration, setDuration] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");

  const filteredPackages = packagesData.filter((pkg) => {
    const priceMatch =
      maxPrice === "all" || pkg.price <= Number(maxPrice);

    const durationMatch =
      duration === "all" ||
      parseInt(pkg.duration) <= Number(duration);

    return priceMatch && durationMatch;
  });

  const sortedPackages = [...filteredPackages].sort((a, b) => {
    if (sortOrder === "low") {
      return a.price - b.price;
    }

    if (sortOrder === "high") {
      return b.price - a.price;
    }

    return 0;
  });

  return (
    <div className="packages-container">

      <button
        className="packages-back-btn"
       onClick={() => navigate("/destinations")}
      >
        ← Back
      </button>

      <h1>Explore Tour Packages</h1>

      <div className="filters">

        <select
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        >
          <option value="all">All Prices</option>
          <option value="10000">Under ₹10,000</option>
          <option value="15000">Under ₹15,000</option>
          <option value="30000">Under ₹30,000</option>
        </select>

        <select
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        >
          <option value="all">All Durations</option>
          <option value="3">Up to 3 Days</option>
          <option value="4">Up to 4 Days</option>
          <option value="5">Up to 5 Days</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

      </div>

      <div className="packages-grid">
        {sortedPackages.length > 0 ? (
          sortedPackages.map((pkg) => (
            <TourPackageCard
              key={pkg.id}
              name={pkg.name}
              duration={pkg.duration}
              price={pkg.price}
              image={pkg.image}
              description={pkg.description}
              destination={pkg.destination}
              highlights={pkg.highlights}
            />
          ))
        ) : (
          <p>No tour packages found!</p>
        )}
      </div>

    </div>
  );
}

export default TourPackages;
