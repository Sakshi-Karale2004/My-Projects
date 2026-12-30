
function TourPackageCard({
  name,
  duration,
  price,
  image,
  description,
  destination,
  highlights
}) {
  return (
    <div className="package-card">

      <img
        src={image}
        alt={`${name} travel destination`}
        loading="lazy"
      />

      <h2>{name}</h2>

      <p>{description}</p>

      <p><strong>Destination:</strong> {destination}</p>

      <p><strong>Duration:</strong> {duration}</p>

      <h3>Price: ₹{price.toLocaleString("en-IN")}</h3>

      <h4>Highlights:</h4>

      <ul>
        {highlights.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <button className="package-btn">
        Book Now
      </button>

    </div>
  );
}

export default TourPackageCard;
