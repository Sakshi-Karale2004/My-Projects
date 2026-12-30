
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../api";
import "./Events.css";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await API.get(`events/${id}/`);
        setEvent(response.data);
      } catch (err) {
        console.error("Event Details API Error:", err);
        setError("Event not found!");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "Date not available";

    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric"
      }
    );
  };

  if (loading) {
    return (
      <div className="event-details">
        <h2>Loading Event Details...</h2>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="event-details">
        <h2>{error || "Event Not Found!"}</h2>
        <button onClick={() => navigate("/events")}>
          Back to Events
        </button>
      </div>
    );
  }

  return (
    <div className="event-details">
      <button
        className="back-btn"
        onClick={() => navigate("/events")}
      >
        ← Back to Events
      </button>

      <div className="event-details-card">
        <img
          src={event.image || "https://placehold.co/800x500?text=Event"}
          alt={event.title}
        />

        <div className="event-details-info">
          <span className="event-category">
            {event.category}
          </span>

          <h1>{event.title}</h1>

          <p className="event-description">
            {event.description}
          </p>

          <h3>Event Information</h3>

          <div className="event-meta">
            <div className="event-meta-item">
              <span className="meta-icon">📅</span>
              <div>
                <small>Event Date</small>
                <strong>{formatDate(event.date)}</strong>
              </div>
            </div>

            <div className="event-meta-item">
              <span className="meta-icon">📍</span>
              <div>
                <small>Event Location</small>
                <strong>{event.location}</strong>
              </div>
            </div>
          </div>

          <h2 className="ticket-price">
            Ticket Price: ₹{event.price}
          </h2>

          <div className="book-btn-wrapper">
            <button
              className="details-book-btn"
              onClick={() => navigate(`/booking/${event.id}`)}
            >
              Book Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
