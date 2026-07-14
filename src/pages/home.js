import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

import HeroDoctor from "../assets/Doctor1.png";
import Doctor4 from "../assets/Doctor4.png";
function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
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

      {/* Statistics Section */}
      <section className="stats">

        <div className="stat-card">
          <h2>100+</h2>
          <p>Expert Doctors</p>
        </div>

        <div className="stat-card">
          <h2>25+</h2>
          <p>Specializations</p>
        </div>

        <div className="stat-card">
          <h2>5000+</h2>
          <p>Happy Patients</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Emergency Support</p>
        </div>

      </section>

      {/* Services Section */}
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

      {/* Why Choose Us Section */}
      <section className="doctors">

    <h2>Meet Our Specialists</h2>
    <p>Our experienced doctors are always ready to provide the best care.</p>

    <div className="doctor-container">

        <div className="doctor-card">
            <img src={HeroDoctor} alt="Doctor 1" />
            <h3>Dr. Arjun Sharma </h3>
            <h4>Cardiologist</h4>
            <p>⭐ 4.9 | 10+ Years Experience</p>

            <button>Book Appointment</button>
        </div>

        <div className="doctor-card">
            <img src={Doctor4} alt="Doctor 2" />
            <h3>Dr. Nivetha Kumar </h3>
            <h4>Neurologist</h4>
            <p>⭐ 4.8 | 8+ Years Experience</p>

            <button>Book Appointment</button>
        </div>

    </div>

</section>
      <section className="why-choose">

        <div className="why-left">
          <h2>Why Choose Us?</h2>

          <div className="why-item">
            <span>✔</span>
            <div>
              <h3>Experienced Doctors</h3>
              <p>Consult highly qualified specialists with years of experience.</p>
            </div>
          </div>

          <div className="why-item">
            <span>✔</span>
            <div>
              <h3>Easy Online Booking</h3>
              <p>Book appointments anytime without waiting in long queues.</p>
            </div>
          </div>

          <div className="why-item">
            <span>✔</span>
            <div>
              <h3>Secure Medical Records</h3>
              <p>Your health information is protected with secure technology.</p>
            </div>
          </div>

          <div className="why-item">
            <span>✔</span>
            <div>
              <h3>24/7 Patient Support</h3>
              <p>Our support team is available whenever you need assistance.</p>
            </div>
          </div>

        </div>

        <div className="why-right">
          <img src={Doctor4} alt="Doctor4" />
        </div>

      </section>

    </div>
  );
}

export default Home;