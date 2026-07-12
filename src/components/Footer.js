import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <h3>🏥 DocCare</h3>

      <p>
        Doctor Appointment System
      </p>

      <p>
        Book appointments with trusted doctors easily.
      </p>

      <div className="footer-links">
        <span>Home</span>
        <span>Doctors</span>
        <span>Appointments</span>
      </div>

      <p className="copyright">
        © 2026 DocCare. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;