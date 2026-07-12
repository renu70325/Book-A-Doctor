import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

import HeroDoctor from "../assets/Doctor1.png";

function Home() {
  return (
    <div className="home">

      <section className="hero">

        <div className="hero-left">
          <h4>👨‍⚕️ Trusted Healthcare Platform</h4>

          <h1>
            Book Your <span>Doctor Appointment</span>
            <br />
            Easily & Securely
          </h1>

          <p>
            Find experienced doctors, book appointments instantly,
            and receive quality healthcare from trusted specialists.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="btn-primary">
              Login
            </Link>

            <Link to="/register" className="btn-secondary">
              Register
            </Link>
          </div>
        </div>

        <div className="hero-right">
          <img src={HeroDoctor} alt="Doctor" />
        </div>

      </section>
      <section className="services">

  <h2>Our Services</h2>
  <p>We provide the best healthcare services for you and your family.</p>

  <div className="service-container">

    <div className="service-card">
      <div className="icon">👨‍⚕️</div>
      <h3>Expert Doctors</h3>
      <p>Consult experienced and trusted doctors from different specializations.</p>
    </div>

    <div className="service-card">
      <div className="icon">📅</div>
      <h3>Easy Appointment</h3>
      <p>Book appointments online in just a few clicks without waiting.</p>
    </div>

    <div className="service-card">
      <div className="icon">❤️</div>
      <h3>24/7 Support</h3>
      <p>Our healthcare support team is available anytime to help you.</p>
    </div>

  </div>

</section>
    </div>
  );
}

export default Home;