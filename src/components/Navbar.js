import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logged Out Successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <nav className="navbar">

      <div className="logo">
        🏥 DocCare
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/patient-dashboard">Dashboard</Link>
        <Link to="/doctors-list">Doctors</Link>
        <Link to="/my-appointments">Appointments</Link>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

    </nav>
  );
}

export default Navbar;