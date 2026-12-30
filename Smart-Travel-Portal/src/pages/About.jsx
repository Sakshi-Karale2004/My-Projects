
import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <div className="about-hero">
        <h1>About Smart Travel Portal</h1>
        <p>Explore More. Travel More. Create Memories.</p>
      </div>

      <div className="about-content">
        <h2>Who We Are</h2>
        <p>
          Smart Travel Portal is a user-friendly travel web
          application that helps users explore beautiful
          destinations and discover exciting travel packages.
          Our platform makes travel discovery simple and convenient.
        </p>

        <div className="about-cards">
          <div className="about-card">
            <h3>Our Mission</h3>
            <p>
              To make travel planning easier by providing
              useful destination information and travel packages.
            </p>
          </div>

          <div className="about-card">
            <h3>Our Vision</h3>
            <p>
              To inspire people to explore new places and
              create unforgettable travel experiences.
            </p>
          </div>

          <div className="about-card">
            <h3>Our Services</h3>
            <p>
              Explore destinations, search travel packages,
              save favourites and send travel inquiries.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default About;
