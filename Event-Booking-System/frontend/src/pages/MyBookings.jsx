
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import API from "../api";
import "./MyBookings.css";

function MyBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      const user = JSON.parse(
        localStorage.getItem("currentUser") || "null"
      );

      if (!user) {
        alert("Please Login First!");
        navigate("/login");
        return;
      }

      setCurrentUser(user);

      try {
        const [bookingResponse, eventResponse] = await Promise.all([
          API.get("bookings/"),
          API.get("events/")
        ]);

        const bookingData = Array.isArray(bookingResponse.data)
          ? bookingResponse.data
          : bookingResponse.data.results || [];

        const eventData = Array.isArray(eventResponse.data)
          ? eventResponse.data
          : eventResponse.data.results || [];

        const updatedBookings = bookingData.map((booking) => {
          const eventId =
            typeof booking.event === "object"
              ? booking.event?.id
              : booking.event;

          const event = eventData.find(
            (item) => item.id === Number(eventId)
          );

          const tickets = Number(booking.tickets || 1);
          const totalAmount = Number(booking.total_price || 0);

          return {
            id: booking.id,
            eventId,
            eventName:
              booking.event?.title ||
              event?.title ||
              "Event",
            name: booking.customer_name,
            email: booking.email,
            mobile: booking.mobile,
            tickets,
            ticketPrice: tickets
              ? totalAmount / tickets
              : 0,
            totalAmount,
            status: booking.status || "Confirmed",
            bookingDate: booking.booking_date
              ? new Date(booking.booking_date).toLocaleDateString("en-IN")
              : "Not available"
          };
        });

        setBookings(updatedBookings);
        setError("");
      } catch (err) {
        console.error("My Bookings API Error:", err);
        setError("Unable to load bookings. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [navigate]);

  // Show only current user's bookings
  const userBookings = bookings.filter((booking) => {
    return (
      currentUser &&
      (booking.email || "").toLowerCase() ===
        (currentUser.email || "").toLowerCase()
    );
  });

  // Booking Summary
  const totalBookings = userBookings.length;

  const confirmedBookings = userBookings.filter(
    (booking) => booking.status === "Confirmed"
  ).length;

  const cancelledBookings = userBookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  // Cancel Booking using Django API
  const cancelBooking = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      await API.patch(`bookings/${id}/`, {
        status: "Cancelled"
      });

      const updatedBookings = bookings.map((booking) =>
        booking.id === id
          ? { ...booking, status: "Cancelled" }
          : booking
      );

      setBookings(updatedBookings);

      if (selectedBooking?.id === id) {
        setSelectedBooking({
          ...selectedBooking,
          status: "Cancelled"
        });
      }

      alert("Booking Cancelled Successfully!");
    } catch (err) {
      console.error("Cancel Booking Error:", err);
      alert("Unable to cancel booking. Please try again.");
    }
  };

  // Download E-Ticket PDF
  const downloadTicket = (booking) => {
    const doc = new jsPDF();

    doc.setFillColor(23, 37, 84);
    doc.rect(0, 0, 210, 40, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.text("EventHub", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.text("EVENT BOOKING TICKET", 105, 30, {
      align: "center"
    });

    doc.setTextColor(23, 37, 84);
    doc.setFontSize(18);
    doc.text("Booking Confirmation", 20, 55);

    doc.setDrawColor(37, 99, 235);
    doc.line(20, 60, 190, 60);

    doc.setFontSize(12);
    doc.setTextColor(50, 50, 50);

    const details = [
      ["Booking ID", "#" + booking.id],
      ["Event Name", booking.eventName],
      ["Customer Name", booking.name],
      ["Email", booking.email],
      ["Mobile", booking.mobile],
      ["Booking Date", booking.bookingDate],
      ["Number of Tickets", String(booking.tickets)],
      ["Ticket Price", "INR " + booking.ticketPrice],
      ["Total Amount", "INR " + booking.totalAmount],
      ["Booking Status", booking.status]
    ];

    let y = 75;

    details.forEach(([label, value]) => {
      doc.setFont("helvetica", "bold");
      doc.text(label + ":", 20, y);

      doc.setFont("helvetica", "normal");

      const lines = doc.splitTextToSize(String(value), 100);
      doc.text(lines, 85, y);

      y += Math.max(12, lines.length * 7);
    });

    doc.setDrawColor(37, 99, 235);
    doc.line(20, y + 5, 190, y + 5);

    doc.setFontSize(11);
    doc.text("Thank you for choosing EventHub!", 105, y + 18, {
      align: "center"
    });

    doc.save("EventHub-Ticket-" + booking.id + ".pdf");
  };

  // Search and Filter
  const filteredBookings = userBookings.filter((booking) => {
    const matchesSearch = (booking.eventName || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || booking.status === filter;

    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="my-bookings-page">
        <h2>Loading Your Bookings...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-bookings-page">
        <h2>{error}</h2>
        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="my-bookings-page">

      <div className="my-bookings-heading">
        <span>EVENTHUB</span>
        <h1>My Bookings</h1>
        <p>
          {currentUser
            ? `Welcome ${currentUser.name}! View your event bookings here.`
            : "View all your event ticket bookings here."}
        </p>
      </div>

      {/* Booking Summary */}
      <div className="booking-summary">

        <div className="summary-card total-summary">
          <div className="summary-icon">🎟️</div>
          <h3>Total Bookings</h3>
          <h2>{totalBookings}</h2>
        </div>

        <div className="summary-card confirmed-summary">
          <div className="summary-icon">✓</div>
          <h3>Confirmed Bookings</h3>
          <h2>{confirmedBookings}</h2>
        </div>

        <div className="summary-card cancelled-summary">
          <div className="summary-icon">✕</div>
          <h3>Cancelled Bookings</h3>
          <h2>{cancelledBookings}</h2>
        </div>

      </div>

      {/* Search and Filter */}
      <div className="booking-search-filter">

        <input
          type="text"
          placeholder="Search event name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Bookings</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

      </div>

      {/* Booking Cards */}
      {filteredBookings.length === 0 ? (

        <div className="no-bookings">
          <h2>No Bookings Found!</h2>
          <p>No matching bookings available.</p>
        </div>

      ) : (

        <div className="bookings-container">

          {filteredBookings.map((booking) => (

            <div className="my-booking-card" key={booking.id}>

              <div className="booking-card-top">
                <h2>{booking.eventName}</h2>

                <span className={
                  booking.status === "Cancelled"
                    ? "cancelled-status"
                    : ""
                }>
                  {booking.status}
                </span>
              </div>

              <div className="my-booking-info">
                <p><strong>Name:</strong> {booking.name}</p>
                <p><strong>Email:</strong> {booking.email}</p>
                <p><strong>Booking Date:</strong> {booking.bookingDate}</p>
                <p><strong>Tickets:</strong> {booking.tickets}</p>
                <p><strong>Ticket Price:</strong> ₹{booking.ticketPrice}</p>
              </div>

              <div className="my-booking-total">
                Total Amount: ₹{booking.totalAmount}
              </div>

              <button
                className="view-details-btn"
                onClick={() => setSelectedBooking(booking)}
              >
                View Details
              </button>

              <button
                className="download-ticket-btn"
                onClick={() => downloadTicket(booking)}
              >
                ↓ Download E-Ticket
              </button>

              {booking.status === "Confirmed" && (
                <button
                  className="cancel-booking-btn"
                  onClick={() => cancelBooking(booking.id)}
                >
                  Cancel Booking
                </button>
              )}

            </div>

          ))}

        </div>

      )}

      {/* Booking Details Popup */}
      {selectedBooking && (

        <div
          className="booking-modal-overlay"
          onClick={() => setSelectedBooking(null)}
        >

          <div
            className="booking-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close-btn"
              onClick={() => setSelectedBooking(null)}
            >
              ✕
            </button>

            <div className="modal-heading">
              <div className="modal-icon">🎟️</div>
              <h2>Booking Details</h2>
              <p>EventHub Booking Information</p>
            </div>

            <div className="modal-booking-id">
              Booking ID: #{selectedBooking.id}
            </div>

            <div className="modal-details">

              <p>
                <strong>Event Name:</strong>
                <span>{selectedBooking.eventName}</span>
              </p>

              <p>
                <strong>Customer Name:</strong>
                <span>{selectedBooking.name}</span>
              </p>

              <p>
                <strong>Email:</strong>
                <span>{selectedBooking.email}</span>
              </p>

              <p>
                <strong>Mobile:</strong>
                <span>{selectedBooking.mobile}</span>
              </p>

              <p>
                <strong>Booking Date:</strong>
                <span>{selectedBooking.bookingDate}</span>
              </p>

              <p>
                <strong>Number of Tickets:</strong>
                <span>{selectedBooking.tickets}</span>
              </p>

              <p>
                <strong>Ticket Price:</strong>
                <span>₹{selectedBooking.ticketPrice}</span>
              </p>

            </div>

            <div className="modal-total">
              <span>Total Amount</span>
              <strong>₹{selectedBooking.totalAmount}</strong>
            </div>

            <div className="modal-status">
              Status:
              <span className={
                selectedBooking.status === "Cancelled"
                  ? "modal-cancelled"
                  : "modal-confirmed"
              }>
                {selectedBooking.status}
              </span>
            </div>

            <button
              className="modal-download-btn"
              onClick={() => downloadTicket(selectedBooking)}
            >
              ↓ Download E-Ticket
            </button>

            <button
              className="modal-done-btn"
              onClick={() => setSelectedBooking(null)}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default MyBookings;
