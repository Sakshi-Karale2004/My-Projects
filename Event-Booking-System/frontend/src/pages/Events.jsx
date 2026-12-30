
import React, { useState, useEffect } from "react";
import "./Events.css";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Events() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    "All",
    "Music",
    "Technology",
    "Food",
    "Dance",
    "Sports",
    "Business",
    "Education",
    "Comedy",
    "Art",
    "Festival"
  ];

  // Fetch Events from Django Backend
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await API.get("events/");

        const eventData = Array.isArray(response.data)
          ? response.data
          : response.data.results || [];

        setEvents(eventData);
        setError("");
      } catch (err) {
        console.error("Events API Error:", err);
        setError("Unable to load events. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Search and Category Filter
  const filteredEvents = events.filter((event) => {
    const eventName = event.title || "";

    return (
      eventName.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || event.category === category)
    );
  });

  // Format Date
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

  return (
    <div className="events-page">

      <div className="events-heading">
        <h1>Explore Events</h1>
        <p>Discover and book amazing events near you.</p>
      </div>

      <div className="events-filters">

        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "All" ? "All Categories" : cat}
            </option>
          ))}
        </select>

      </div>

      {loading ? (
        <p className="no-events">Loading events...</p>
      ) : error ? (
        <p className="no-events">{error}</p>
      ) : (
        <>
          <div className="events-count">
            Showing {filteredEvents.length} Events
          </div>

          <div className="events-grid">

            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => (
                <div className="event-card" key={event.id}>

                  <img
                    src={
                      event.image ||
                      "https://placehold.co/600x400?text=Event"
                    }
                    alt={event.title}
                  />

                  <div className="event-info">

                    <span className="event-category">
                      {event.category}
                    </span>

                    <h2>{event.title}</h2>

                    <p>📅 {formatDate(event.date)}</p>
                    <p>📍 {event.location}</p>

                    <div className="event-bottom">
                      <h3>₹{event.price}</h3>

                      <button
                        onClick={() =>
                          navigate(`/event/${event.id}`)
                        }
                      >
                        View Details
                      </button>
                    </div>

                  </div>
                </div>
              ))
            ) : (
              <p className="no-events">No events found!</p>
            )}

          </div>
        </>
      )}

    </div>
  );
}

export default Events;
