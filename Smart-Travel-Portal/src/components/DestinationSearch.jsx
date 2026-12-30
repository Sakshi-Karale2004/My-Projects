
import { useState } from "react";

function DestinationSearch({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search destination by name or location..."
        value={searchTerm}
        onChange={handleSearch}
      />
    </div>
  );
}

export default DestinationSearch;
