import React from "react";
import "./PatientDashboard.css";

function PatientDashboard() {
  return (
    <div className="dashboard">

      <div className="welcome-card">
        <h1>👋 Welcome Back!</h1>
        <p>Book appointments with India's best doctors.</p>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search doctor or specialization..."
        />
      </div>

      <div className="stats">

        <div className="stat-card">
          <h2>100+</h2>
          <p>Doctors</p>
        </div>

        <div className="stat-card">
          <h2>5000+</h2>
          <p>Patients</p>
        </div>

        <div className="stat-card">
          <h2>25+</h2>
          <p>Departments</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Support</p>
        </div>

      </div>

      <div className="appointment-card">
        <h2>📅 Upcoming Appointment</h2>

        <p><b>Doctor:</b> Dr. Arjun Sharma</p>

        <p><b>Date:</b> 15 July 2026</p>

        <p><b>Time:</b> 10:30 AM</p>

        <button>View Details</button>

      </div>

      <div className="health-tip">
        💙 Drink at least 8 glasses of water every day and sleep for 7-8 hours.
      </div>

    </div>
  );
}

export default PatientDashboard;