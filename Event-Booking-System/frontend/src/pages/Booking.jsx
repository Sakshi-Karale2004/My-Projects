
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";
import "./Booking.css";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    tickets: 1
  });

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await API.get(`events/${id}/`);
        setEvent(response.data);
      } catch (err) {
        console.error(err);
        setError("Unable to load event details.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const ticketPrice = Number(event?.price || 0);
  const totalAmount = ticketPrice * Number(formData.tickets);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser") || "null"
    );

    if (!currentUser) {
      alert("Please Login First!");
      navigate("/login");
      return;
    }

    if (formData.mobile.length !== 10) {
      alert("Please enter a valid 10 digit mobile number.");
      return;
    }

    if (Number(formData.tickets) < 1 || Number(formData.tickets) > 10) {
      alert("Please select 1 to 10 tickets.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await API.post("bookings/", {
        event: Number(id),
        customer_name: formData.name,
        email: formData.email,
        mobile: formData.mobile,
        tickets: Number(formData.tickets),
        total_price: totalAmount
      });

      console.log("Booking Created:", response.data);
      setSuccess(true);
    } catch (err) {
      console.error("Booking API Error:", err);

      const errorMessage =
        err.response?.data
          ? JSON.stringify(err.response.data)
          : "Booking failed. Please try again.";

      setError(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="booking-page">
        <h2>Loading Event...</h2>
      </div>
    );
  }

  if (!event || error && !event) {
    return (
      <div className="booking-page">
        <h2>{error || "Event Not Found!"}</h2>
        <button onClick={() => navigate("/events")}>
          Back to Events
        </button>
      </div>
    );
  }

  if (success) {
    return (
      <div className="booking-page">
        <div className="success-card">
          <div className="success-icon">✓</div>

          <h1>Booking Successful!</h1>
          <p>Your event tickets have been booked successfully.</p>

          <div className="success-booking-details">
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>Event:</strong> {event.title}</p>
            <p><strong>Tickets:</strong> {formData.tickets}</p>
            <p><strong>Total Amount:</strong> ₹{totalAmount}</p>
          </div>

          <button
            className="booking-submit-btn"
            onClick={() => navigate("/my-bookings")}
          >
            View My Bookings
          </button>

          <button
            className="booking-back-btn"
            onClick={() => navigate("/events")}
          >
            Explore More Events
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-container">

        <div className="booking-heading">
          <span>EVENTHUB</span>
          <h1>Book Your Tickets</h1>
          <p>Complete your details and confirm your booking.</p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>

          <h2>{event.title}</h2>

          <div className="booking-price">
            Ticket Price: ₹{ticketPrice}
          </div>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobile"
            placeholder="Enter 10 digit mobile number"
            value={formData.mobile}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "");
              setFormData({ ...formData, mobile: value });
            }}
            maxLength="10"
            required
          />

          <label>Number of Tickets</label>
          <input
            type="number"
            name="tickets"
            min="1"
            max="10"
            value={formData.tickets}
            onChange={handleChange}
            required
          />

          <div className="booking-total">
            <span>Total Amount</span>
            <strong>₹{totalAmount}</strong>
          </div>

          {error && (
            <p style={{ color: "red", overflowWrap: "anywhere" }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="booking-submit-btn"
            disabled={submitting}
          >
            {submitting ? "Booking..." : "Confirm Booking"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default Booking;
