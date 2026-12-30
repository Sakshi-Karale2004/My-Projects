import "./DestinationFilters.css";
function DestinationFilters({
  category,
  setCategory,
  region,
  setRegion,
  budget,
  setBudget
}) {
  return (
    <div className="filters-container">

      {/* Category Filter */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Historical">Historical</option>
        <option value="Beach">Beach</option>
        <option value="Mountain">Mountain</option>
        <option value="Adventure">Adventure</option>
        <option value="Nature">Nature</option>
        <option value="Religious">Religious</option>
        <option value="Wildlife">Wildlife</option>
        <option value="Cultural">Cultural</option>
        <option value="City">City</option>
        <option value="Romantic">Romantic</option>
        <option value="Waterfall">Waterfall</option>
        <option value="Desert">Desert</option>
        <option value="Camping">Camping</option>
        <option value="Trekking">Trekking</option>
        <option value="Shopping">Shopping</option>
        <option value="Snow">Snow</option>
        <option value="Heritage">Heritage</option>
        <option value="Island">Island</option>
        <option value="Forest">Forest</option>
        <option value="Luxury">Luxury</option>
        <option value="Food">Food</option>
        <option value="Cruise">Cruise</option>
        <option value="Photography">Photography</option>
      </select>

      {/* Region Filter */}
      <select
        value={region}
        onChange={(e) => setRegion(e.target.value)}
      >
        <option value="All">All Regions</option>
        <option value="North India">North India</option>
        <option value="South India">South India</option>
        <option value="East India">East India</option>
        <option value="West India">West India</option>
        <option value="Central India">Central India</option>
        <option value="Northeast India">Northeast India</option>
        <option value="International">International</option>
        <option value="Europe">Europe</option>
        <option value="Western Europe">Western Europe</option>
        <option value="Eastern Europe">Eastern Europe</option>
        <option value="Northern Europe">Northern Europe</option>
        <option value="Southern Europe">Southern Europe</option>
        <option value="Asia">Asia</option>
        <option value="Southeast Asia">Southeast Asia</option>
        <option value="East Asia">East Asia</option>
        <option value="Central Asia">Central Asia</option>
        <option value="Middle East">Middle East</option>
        <option value="North America">North America</option>
        <option value="South America">South America</option>
        <option value="Africa">Africa</option>
        <option value="Oceania">Oceania</option>
        <option value="Caribbean">Caribbean</option>
      </select>

      {/* Budget Filter */}
      <select
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
      >
        <option value="All">All Budgets</option>
        <option value="Low">Below ₹10,000</option>
        <option value="10000">₹10,000 - ₹15,000</option>
        <option value="15000">₹15,000 - ₹20,000</option>
        <option value="20000">₹20,000 - ₹25,000</option>
        <option value="25000">₹25,000 - ₹30,000</option>
        <option value="30000">₹30,000 - ₹40,000</option>
        <option value="40000">₹40,000 - ₹50,000</option>
        <option value="50000">₹50,000 - ₹60,000</option>
        <option value="60000">₹60,000 - ₹70,000</option>
        <option value="70000">₹70,000 - ₹80,000</option>
        <option value="80000">₹80,000 - ₹90,000</option>
        <option value="90000">₹90,000 - ₹1,00,000</option>
        <option value="100000">Above ₹1,00,000</option>
      </select>

    </div>
  );
}

export default DestinationFilters;
