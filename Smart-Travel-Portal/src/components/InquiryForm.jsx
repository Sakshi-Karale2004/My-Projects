
import { useState } from "react";
import "./InquiryForm.css";

function InquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    destination: "",
    travelDate: "",
    travelers: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.destination) {
      newErrors.destination = "Please select a destination";
    }

    if (!formData.travelDate) {
      newErrors.travelDate = "Travel date is required";
    }

    if (!formData.travelers || Number(formData.travelers) < 1) {
      newErrors.travelers = "Enter at least 1 traveler";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess("Your travel inquiry has been submitted successfully!");

      setFormData({
        name: "",
        email: "",
        destination: "",
        travelDate: "",
        travelers: "",
        message: "",
      });
    } else {
      setSuccess("");
    }
  };

  return (
    <div className="inquiry-container">
      <h2>Travel Inquiry Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <select
          name="destination"
          value={formData.destination}
          onChange={handleChange}
        >
          <option value="">Select Destination</option>
          <option value="Goa">Goa</option>
          <option value="Manali">Manali</option>
          <option value="Kerala">Kerala</option>
          <option value="Jaipur">Jaipur</option>
          <option value="Dubai">Dubai</option>
          <option value="Bali">Bali</option>
          <option value="Switzerland">Switzerland</option>
        </select>
        {errors.destination && <p className="error">{errors.destination}</p>}

        <input
          type="date"
          name="travelDate"
          value={formData.travelDate}
          onChange={handleChange}
          min={new Date().toISOString().split("T")[0]}
        />
        {errors.travelDate && <p className="error">{errors.travelDate}</p>}

        <input
          type="number"
          name="travelers"
          placeholder="Number of travelers"
          min="1"
          value={formData.travelers}
          onChange={handleChange}
        />
        {errors.travelers && <p className="error">{errors.travelers}</p>}

        <textarea
          name="message"
          placeholder="Enter your message"
          value={formData.message}
          onChange={handleChange}
        />
        {errors.message && <p className="error">{errors.message}</p>}

        <button type="submit">Submit Inquiry</button>

        {success && <p className="success">{success}</p>}
      </form>
    </div>
  );
}

export default InquiryForm;
