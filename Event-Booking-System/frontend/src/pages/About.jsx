
import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <h1>About EventHub</h1>
        <p>Your Gateway to Amazing Events and Unforgettable Experiences!</p>
      </section>

      <section className="about-content">
        <h2>Who We Are</h2>
        <p>
          EventHub is an online event booking platform that helps people
          discover and book different events easily. From music concerts
          to technology events, festivals and workshops, we bring exciting
          experiences together in one place.
        </p>
      </section>

      <section className="about-cards">
        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            Our mission is to make event discovery and booking simple,
            fast and convenient for everyone.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Vision</h2>
          <p>
            We aim to connect people with exciting events and create
            memorable experiences through technology.
          </p>
        </div>

        <div className="about-card">
          <h2>Why Choose Us?</h2>
          <p>
            Easy event search, simple booking process, multiple event
            categories and a user-friendly platform.
          </p>
        </div>
      </section>

      <section className="about-bottom">
        <h2>Discover. Book. Enjoy!</h2>
        <p>Make every moment special with EventHub.</p>
      </section>

    </div>
  );
}

export default About;
